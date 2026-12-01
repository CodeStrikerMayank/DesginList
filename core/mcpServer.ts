import {
  McpServer,
  ProtocolError,
  ProtocolErrorCode,
  ResourceNotFoundError,
  ResourceTemplate,
} from '@modelcontextprotocol/server';
import { z } from 'zod';
import {
  buildStudioUrl,
  composeBentoBoard,
  composeDesignSystem,
  DEFAULT_STUDIO_BASE_URL,
  exploreCombinations,
  resolveStyleEntry,
  sanitizeSafeText,
  validateSafeBaseUrl,
} from './compose.js';
import {
  FontOverridesSchema,
  isSafeKey,
  PaletteOverridesSchema,
  RubricIdSchema,
  SafeIdSchema,
} from './schemas.js';
import { searchStyles, suggestFontPairings } from './search.js';
import type { DesignIndex } from './types.js';

const MAX_RESPONSE_BYTES = 48 * 1024;
const MAX_MOTIONS_RESOURCE_BYTES = 128 * 1024;
const MAX_TOOL_INPUT_ELEMENTS = 256;
const READ_ONLY_ANNOTATIONS = {
  readOnlyHint: true,
  destructiveHint: false,
  idempotentHint: true,
  openWorldHint: false,
} as const;

const SafeTextQuerySchema = z
  .string()
  .trim()
  .min(1)
  .max(200)
  .refine(isSafeKey, 'Reserved query keyword is not allowed');

const SafeOptionalFamilySchema = z
  .string()
  .trim()
  .min(1)
  .max(60)
  .refine(isSafeKey, 'Reserved family value is not allowed')
  .optional();

const SafeMoodOrIdSchema = z
  .string()
  .trim()
  .min(1)
  .max(80)
  .regex(/^[a-zA-Z0-9\s-]+$/, 'Only letters, numbers, spaces, and hyphens are allowed')
  .refine(isSafeKey, 'Reserved identifier is not allowed');

const SafeSingleLineText = (maxLen: number) =>
  z
    .string()
    .trim()
    .min(1)
    .max(maxLen)
    .refine((v) => !/[\r\n\u0000-\u001F\u007F]/.test(v), 'Control characters and newlines are not allowed');

const utf8Encoder = new TextEncoder();

function utf8ByteLength(text: string): number {
  return utf8Encoder.encode(text).length;
}

function truncateUtf8Safe(text: string, maxBytes: number): string {
  if (utf8ByteLength(text) <= maxBytes) return text;
  let low = 0;
  let high = text.length;
  while (low < high) {
    const mid = (low + high + 1) >> 1;
    if (utf8ByteLength(text.slice(0, mid)) <= maxBytes) {
      low = mid;
    } else {
      high = mid - 1;
    }
  }
  // Avoid splitting a UTF-16 surrogate pair
  if (low > 0) {
    const code = text.charCodeAt(low - 1);
    if (code >= 0xd800 && code <= 0xdbff) {
      low -= 1;
    }
  }
  return text.slice(0, low);
}

function sanitizeErrorMessage(message: string): string {
  const noStack = message.split(/\r?\n\s+at\s+/)[0] ?? message;
  return noStack
    .replace(/file:\/\/[^\s]+/gi, '[path]')
    .replace(/node:[^\s]+/gi, '[internal]')
    .replace(/\\\\[^\s]+/g, '[path]')
    .replace(/[A-Za-z]:[\\/][^\s]+/g, '[path]')
    .replace(/\/[^\s]+/g, '[path]')
    .replace(/[\u0000-\u001F\u007F]/g, ' ')
    .trim()
    .slice(0, 240) || 'Request could not be processed';
}

function errorResult(message: string) {
  return {
    isError: true as const,
    content: [{ type: 'text' as const, text: sanitizeErrorMessage(message) }],
  };
}

function formatResponse(payload: unknown) {
  if (typeof payload === 'string') {
    if (utf8ByteLength(payload) <= MAX_RESPONSE_BYTES) {
      return { content: [{ type: 'text' as const, text: payload }] };
    }
    const notice = '\n\n[Truncated: response exceeded ~48 KB limit.]';
    const slice = truncateUtf8Safe(payload, MAX_RESPONSE_BYTES - utf8ByteLength(notice));
    return { content: [{ type: 'text' as const, text: slice + notice }] };
  }

  const raw = JSON.stringify(payload, null, 2);
  if (utf8ByteLength(raw) <= MAX_RESPONSE_BYTES) {
    return { content: [{ type: 'text' as const, text: raw }] };
  }
  return {
    isError: true as const,
    content: [
      {
        type: 'text' as const,
        text: JSON.stringify(
          {
            error: 'Response exceeded ~48 KB limit',
            truncated: true,
            hint: 'Narrow your query or request fewer items.',
          },
          null,
          2
        ),
      },
    ],
  };
}

function safeTool<Args>(
  fn: (args: Args) => Promise<ReturnType<typeof formatResponse> | ReturnType<typeof errorResult>>
) {
  return async (args: Args) => {
    try {
      return await fn(args);
    } catch (err) {
      return errorResult(err instanceof Error ? err.message : 'Tool execution failed');
    }
  };
}

export type CreateMcpServerOptions = {
  studioBaseUrl?: string;
  version?: string;
};

export function createDesignListMcpServer(
  index: DesignIndex,
  options: CreateMcpServerOptions = {}
): McpServer {
  const studioBaseUrl = validateSafeBaseUrl(options.studioBaseUrl ?? DEFAULT_STUDIO_BASE_URL);

  const server = new McpServer(
    {
      name: 'ui-design-engine',
      version: options.version ?? '2.0.0',
    },
    {
      capabilities: {
        tools: {},
        resources: {},
        prompts: {},
      },
      maxToolInputElements: MAX_TOOL_INPUT_ELEMENTS,
    }
  );

  // 1. open_in_studio (deep link only; never spawns browser or shell processes)
  server.registerTool(
    'open_in_studio',
    {
      title: 'Open in DesignList Studio',
      description:
        'Build a validated deep-link URL to open the interactive DesignList Studio pre-loaded with a style, palette, font pair, radius, motion, and optional blueprint.',
      inputSchema: z.strictObject({
        s: SafeIdSchema.optional().describe('Style ID or slug (e.g. "bento-grid")'),
        p: SafeIdSchema.optional().describe('Palette ID (e.g. "bento-midnight")'),
        f: SafeIdSchema.optional().describe('Font pair ID (e.g. "plus-jakarta")'),
        r: z.number().int().min(0).max(64).optional().describe('Corner radius in px (0-64)'),
        m: z.enum(['none', 'subtle', 'expressive']).optional().describe('Motion preset'),
        b: SafeIdSchema.optional().describe('Blueprint ID (e.g. "workspace-dashboard")'),
      }),
      annotations: READ_ONLY_ANNOTATIONS,
    },
    safeTool(async ({ s, p, f, r, m, b }) => {
      const style = s ? resolveStyleEntry(index, s) : index.dataset.styles[0];
      if (s && !style) {
        return errorResult(`Unknown style "${s}". Call list_styles to see valid style IDs.`);
      }
      const resolvedStyle = style ?? index.dataset.styles[0];

      const paletteId = p ?? resolvedStyle.defaults.paletteId;
      if (!index.palettesById.has(paletteId)) {
        return errorResult(`Unknown palette "${paletteId}". Call list_palettes to see valid IDs.`);
      }

      const fontId = f ?? resolvedStyle.defaults.fontId;
      if (!index.fontsById.has(fontId)) {
        return errorResult(`Unknown font pair "${fontId}". Call list_font_pairs to see valid IDs.`);
      }

      if (b && !index.blueprintsById.has(b)) {
        return errorResult(`Unknown blueprint "${b}". Call list_blueprints to see valid IDs.`);
      }

      const radius = r !== undefined ? r : Math.min(Math.max(resolvedStyle.defaults.geometry.radius, 0), 64);
      const motion = m ?? 'subtle';

      const url = buildStudioUrl(
        {
          styleId: resolvedStyle.id,
          paletteId,
          fontId,
          radius,
          motion,
          blueprintId: b,
        },
        studioBaseUrl
      );

      return formatResponse({
        url,
        params: { s: resolvedStyle.id, p: paletteId, f: fontId, r: radius, m: motion, b: b ?? null },
        note: 'Open this URL in a browser to inspect and customize the theme live.',
      });
    })
  );

  // 2. list_styles
  server.registerTool(
    'list_styles',
    {
      title: 'List Design Styles',
      description:
        'List the 28 UI design styles with compact summaries (numId, id/slug, family, tagline, best_for, palette).',
      inputSchema: z.strictObject({
        family: SafeOptionalFamilySchema.describe(
          'Optional family filter: Clean & Structured, Soft & Tactile, Bold & Expressive, Retro & Digital, or Artful & Heritage'
        ),
      }),
      annotations: READ_ONLY_ANNOTATIONS,
    },
    safeTool(async ({ family }) => {
      let items = index.dataset.catalog;
      if (family) {
        const needle = family.toLowerCase();
        items = items.filter((c) => c.family.toLowerCase().includes(needle));
      }
      const compact = items.map((c) => ({
        numId: c.id,
        id: c.slug,
        name: c.name,
        family: c.family,
        tagline: c.tagline,
        best_for: c.best_for,
        palette: [...c.palette],
      }));
      return formatResponse({ count: compact.length, styles: compact });
    })
  );

  // 3. get_style
  server.registerTool(
    'get_style',
    {
      title: 'Get Design Style',
      description:
        'Get complete design details, default tokens, palette, typefaces, signature moves, and prompt template for a style by numeric ID or slug.',
      inputSchema: z.strictObject({
        id: SafeIdSchema.describe('Style 2-digit ID or slug (e.g. "01", "bento-grid")'),
      }),
      annotations: READ_ONLY_ANNOTATIONS,
    },
    safeTool(async ({ id }) => {
      const style = resolveStyleEntry(index, id);
      if (!style) {
        return errorResult(`Style "${id}" not found. Call list_styles to browse all 28 styles.`);
      }
      return formatResponse(style);
    })
  );

  // 4. search_styles
  server.registerTool(
    'search_styles',
    {
      title: 'Search Design Styles',
      description:
        'Tokenized scored search across style names, taglines, descriptions, signature moves, typefaces, and best-for domains. Returns empty list + hint when nothing matches.',
      inputSchema: z.strictObject({
        query: SafeTextQuerySchema.describe('Search keywords or product description'),
        family: SafeOptionalFamilySchema.describe('Optional family filter'),
        limit: z.number().int().min(1).max(10).optional().describe('Max results (1-10, default 5)'),
      }),
      annotations: READ_ONLY_ANNOTATIONS,
    },
    safeTool(async ({ query, family, limit }) => {
      const clampedLimit = Math.min(Math.max(limit ?? 5, 1), 10);
      const outcome = searchStyles(index, query, { family, limit: clampedLimit });
      return formatResponse(outcome);
    })
  );

  // 5. list_palettes
  server.registerTool(
    'list_palettes',
    {
      title: 'List Color Palettes',
      description: 'List all curated DesignList color palettes and their semantic hex tokens.',
      inputSchema: z.strictObject({}),
      annotations: READ_ONLY_ANNOTATIONS,
    },
    safeTool(async () => {
      return formatResponse({ count: index.dataset.palettes.length, palettes: index.dataset.palettes });
    })
  );

  // 6. list_font_pairs
  server.registerTool(
    'list_font_pairs',
    {
      title: 'List Font Pairings',
      description: 'List all available typography pairings (heading, body, mono, weights, tracking).',
      inputSchema: z.strictObject({}),
      annotations: READ_ONLY_ANNOTATIONS,
    },
    safeTool(async () => {
      return formatResponse({ count: index.dataset.fonts.length, fontPairs: index.dataset.fonts });
    })
  );

  // 7. suggest_font_pairings
  server.registerTool(
    'suggest_font_pairings',
    {
      title: 'Suggest Font Pairings',
      description:
        'Suggest typography pairings for a given style ID/slug or aesthetic mood (e.g. "editorial-design", "luxury", "minimal", "retro terminal").',
      inputSchema: z.strictObject({
        styleIdOrMood: SafeMoodOrIdSchema.describe('Style ID/slug or mood keywords'),
      }),
      annotations: READ_ONLY_ANNOTATIONS,
    },
    safeTool(async ({ styleIdOrMood }) => {
      const suggestion = suggestFontPairings(index, styleIdOrMood);
      return formatResponse(suggestion);
    })
  );

  // 8. list_blueprints
  server.registerTool(
    'list_blueprints',
    {
      title: 'List Real-World Blueprints',
      description:
        'List all real-world UI blueprints (Product UI, Presentation & Story, Marketing, Industry Homepages) with defaults and deliverables.',
      inputSchema: z.strictObject({}),
      annotations: READ_ONLY_ANNOTATIONS,
    },
    safeTool(async () => {
      const compact = index.dataset.blueprints.map((bp) => ({
        id: bp.id,
        name: bp.name,
        group: bp.group,
        tagline: bp.tagline,
        deliverable: bp.deliverable,
        interactive: bp.interactive,
        defaults: {
          fontId: bp.defaults.fontId,
          geometry: bp.defaults.geometry,
          motion: bp.defaults.motion,
        },
        placeholders: [...bp.placeholders],
      }));
      return formatResponse({ count: compact.length, blueprints: compact });
    })
  );

  // 9. compose_design_system
  server.registerTool(
    'compose_design_system',
    {
      title: 'Compose Design System',
      description:
        'Merge any style, optional palette/hex overrides, font pair/weight overrides, geometry overrides, blueprint, motion, and custom upgrades into tokens JSON, CSS variables, Tailwind config, modular AI prompt, and a Studio link. Presets are non-compulsory starting points.',
      inputSchema: z.strictObject({
        styleId: SafeIdSchema.describe('Style 2-digit ID or slug'),
        paletteId: SafeIdSchema.optional().describe('Optional base palette ID override'),
        fontPairId: SafeIdSchema.optional().describe('Optional font pair ID override'),
        blueprintId: SafeIdSchema.optional().describe('Optional blueprint ID'),
        radius: z.number().int().min(0).max(64).optional().describe('Optional border radius (0-64px)'),
        motion: z.enum(['none', 'subtle', 'expressive']).optional().describe('Optional motion preset'),
        paletteOverrides: PaletteOverridesSchema.optional().describe('Optional hex color overrides (bg, surface, surface2, text, muted, accent, accent2, border)'),
        geometryOverrides: z
          .strictObject({
            radius: z.number().finite().min(0).max(64),
            gap: z.number().finite().min(0).max(64),
            borderWidth: z.number().finite().min(0).max(16),
            shadow: z.enum(['none', 'soft', 'hard', 'glow']),
            blur: z.number().finite().min(0).max(64),
          })
          .partial()
          .optional()
          .describe('Optional partial geometry overrides'),
        fontOverrides: FontOverridesSchema.optional().describe('Optional typography weight/tracking overrides'),
        upgrades: z
          .array(SafeSingleLineText(200))
          .max(12)
          .optional()
          .describe('Optional modular upgrade requirements to weave into the generated prompt'),
        customInstructions: SafeSingleLineText(500)
          .optional()
          .describe('Optional custom instructions for extending or remixing this design system'),
      }),
      annotations: READ_ONLY_ANNOTATIONS,
    },
    safeTool(
      async ({
        styleId,
        paletteId,
        fontPairId,
        blueprintId,
        radius,
        motion,
        paletteOverrides,
        geometryOverrides,
        fontOverrides,
        upgrades,
        customInstructions,
      }) => {
        const composed = composeDesignSystem(index, {
          styleId,
          paletteId,
          fontPairId,
          blueprintId,
          radius,
          motion,
          paletteOverrides,
          geometryOverrides,
          fontOverrides,
          upgrades,
          customInstructions,
          studioBaseUrl,
        });
        return formatResponse(composed);
      }
    )
  );

  // 10. compose_bento
  server.registerTool(
    'compose_bento',
    {
      title: 'Compose Bento Grid',
      description:
        'Generate a modular, customizable Bento Grid layout blueprint and Tailwind CSS classes using the chosen style and palette tokens, with optional column count, row height, custom spans, color/geometry overrides, and feature upgrades.',
      inputSchema: z.strictObject({
        title: SafeSingleLineText(120).optional().describe('Section or dashboard title'),
        styleId: SafeIdSchema.optional().describe('Style ID or slug (defaults to bento-grid)'),
        paletteId: SafeIdSchema.optional().describe('Optional palette ID override'),
        columns: z.number().int().min(2).max(6).optional().describe('Modular grid columns on desktop (2-6, default 4)'),
        rowHeight: z.number().int().min(100).max(320).optional().describe('Base row height in px (100-320, default 160)'),
        paletteOverrides: PaletteOverridesSchema.optional().describe('Optional custom hex overrides for bg/surface/accent/text/border'),
        geometryOverrides: z
          .strictObject({
            radius: z.number().finite().min(0).max(64),
            gap: z.number().finite().min(0).max(64),
            borderWidth: z.number().finite().min(0).max(16),
            shadow: z.enum(['none', 'soft', 'hard', 'glow']),
            blur: z.number().finite().min(0).max(64),
          })
          .partial()
          .optional()
          .describe('Optional partial geometry overrides'),
        upgrades: z
          .array(SafeSingleLineText(200))
          .max(12)
          .optional()
          .describe('Optional modular Bento upgrades (e.g. interactive filters, live charts, ⌘K search)'),
        cards: z
          .array(
            z.strictObject({
              title: SafeSingleLineText(120),
              type: z.enum(['hero', 'wide_metric', 'tall_preview', 'compact_badge']),
              description: SafeSingleLineText(300).optional(),
              colSpan: z.number().int().min(1).max(6).optional(),
              rowSpan: z.number().int().min(1).max(4).optional(),
              interactive: z.boolean().optional(),
              badge: SafeSingleLineText(40).optional(),
              motionHint: SafeSingleLineText(64).optional(),
            })
          )
          .min(1)
          .max(24)
          .describe('Cards to place into the Bento grid (1-24)'),
      }),
      annotations: READ_ONLY_ANNOTATIONS,
    },
    safeTool(async ({ title, styleId, paletteId, columns, rowHeight, paletteOverrides, geometryOverrides, upgrades, cards }) => {
      const result = composeBentoBoard(index, {
        title,
        styleId,
        paletteId,
        columns,
        rowHeight,
        paletteOverrides,
        geometryOverrides,
        upgrades,
        cards,
      });
      return formatResponse(result);
    })
  );

  // 11. get_audit_rubric
  server.registerTool(
    'get_audit_rubric',
    {
      title: 'Get Senior UI Audit Rubric',
      description:
        'Retrieve one of the 4 senior-level UI/UX audit rubrics: better-interface, accessibility-review, find-animation-opportunities, or bento-board-ui.',
      inputSchema: z.strictObject({
        rubric_id: RubricIdSchema.describe('Audit rubric ID'),
      }),
      annotations: READ_ONLY_ANNOTATIONS,
    },
    safeTool(async ({ rubric_id }) => {
      const rubric = index.rubricsById.get(rubric_id);
      if (!rubric) {
        return errorResult(`Rubric "${rubric_id}" not found.`);
      }
      return formatResponse(rubric);
    })
  );

  // 12. list_motion_effects
  server.registerTool(
    'list_motion_effects',
    {
      title: 'List Motion & Transition Effects',
      description:
        'List interactive animation and transition effects from the DesignList Motion Playbook, plus easing curves and 5-slot role assignments.',
      inputSchema: z.strictObject({
        category: SafeOptionalFamilySchema.describe('Optional category filter (e.g. Entrances, Hover & 3D, Clicks & Transitions, Text)'),
        query: SafeTextQuerySchema.optional().describe('Optional keyword filter (e.g. "confetti", "spotlight", "blur", "3d")'),
        limit: z.number().int().min(1).max(150).optional().describe('Max results to return (default 50)'),
      }),
      annotations: READ_ONLY_ANNOTATIONS,
    },
    safeTool(async ({ category, query, limit }) => {
      const allEffects = index.dataset.motions?.effects ?? [];
      const catNeedle = category?.toLowerCase();
      const qNeedle = query?.toLowerCase();
      const filtered = allEffects.filter((fx) => {
        if (catNeedle && !fx.category.toLowerCase().includes(catNeedle)) return false;
        if (qNeedle) {
          const hay = `${fx.name} ${fx.summary} ${fx.target} ${fx.category} ${fx.movement}`.toLowerCase();
          if (!hay.includes(qNeedle)) return false;
        }
        return true;
      });
      const maxCount = Math.min(Math.max(limit ?? 50, 1), 150);
      return formatResponse({
        total: allEffects.length,
        matched: filtered.length,
        effects: filtered.slice(0, maxCount).map((fx) => ({
          id: fx.id,
          section: fx.section,
          name: fx.name,
          category: fx.category,
          trigger: fx.trigger,
          duration: fx.duration,
          easing: fx.easing,
          slotAssignment: fx.slotAssignment,
          summary: fx.summary,
        })),
        easings: index.dataset.motions?.easings ?? [],
        recipes: index.dataset.motions?.recipes ?? [],
      });
    })
  );

  // 13. get_motion_effect
  server.registerTool(
    'get_motion_effect',
    {
      title: 'Get Motion Effect Implementation',
      description:
        'Retrieve full target, movement, timing/easing, Prototype slot mapping, and copy-paste CSS/JS implementation for one motion effect ID.',
      inputSchema: z.strictObject({
        id: SafeIdSchema.describe('Motion effect ID (e.g. "fade-up", "spotlight-card", "confetti-click", "circle-theme")'),
      }),
      annotations: READ_ONLY_ANNOTATIONS,
    },
    safeTool(async ({ id }) => {
      const fx = index.motionsById.get(id.toLowerCase());
      if (!fx) {
        return errorResult(`Motion effect "${sanitizeSafeText(id, 64)}" not found.`);
      }
      return formatResponse(fx);
    })
  );

  // 14. explore_combinations
  server.registerTool(
    'explore_combinations',
    {
      title: 'Explore Modular Design Combinations',
      description:
        'Discover top modular combinations of style, palette, font pair, blueprint, motion effects, and upgrade ideas tailored to a product goal. All returned presets are non-compulsory starting recipes ready to remix or customize.',
      inputSchema: z.strictObject({
        goal: SafeTextQuerySchema.describe('Product or UI goal (e.g. "SaaS analytics bento with dark glow", "calm editorial portfolio")'),
        motionMood: z.enum(['subtle', 'expressive', 'buffering', '3d', 'clean']).optional().describe('Optional motion feel focus'),
        limit: z.number().int().min(1).max(6).optional().describe('Number of ranked combinations to return (1-6, default 3)'),
      }),
      annotations: READ_ONLY_ANNOTATIONS,
    },
    safeTool(async ({ goal, motionMood, limit }) => {
      const result = exploreCombinations(index, {
        goal,
        motionMood,
        limit,
        studioBaseUrl,
      });
      return formatResponse(result);
    })
  );

  // Resources
  server.registerResource(
    'catalog',
    'designlist://catalog',
    {
      title: 'DesignList Style Catalog',
      description: 'Compact index of all 28 UI design styles',
      mimeType: 'application/json',
    },
    async (uri) => {
      const text = JSON.stringify(index.dataset.catalog, null, 2);
      if (utf8ByteLength(text) > MAX_RESPONSE_BYTES) {
        throw new ProtocolError(ProtocolErrorCode.InternalError, 'Catalog resource exceeded size limit');
      }
      return {
        contents: [
          {
            uri: uri.href,
            mimeType: 'application/json',
            text,
          },
        ],
      };
    }
  );

  server.registerResource(
    'motions',
    'designlist://motions',
    {
      title: 'DesignList Motion & Transition Playbook',
      description: 'Live UI animations, easing presets, agency recipes, and 5-slot role assignments',
      mimeType: 'application/json',
    },
    async (uri) => {
      const text = JSON.stringify(index.dataset.motions);
      if (utf8ByteLength(text) > MAX_MOTIONS_RESOURCE_BYTES) {
        throw new ProtocolError(ProtocolErrorCode.InternalError, 'Motions resource exceeded size limit');
      }
      return {
        contents: [
          {
            uri: uri.href,
            mimeType: 'application/json',
            text,
          },
        ],
      };
    }
  );

  const styleTemplate = new ResourceTemplate('designlist://styles/{id}', {
    list: async () => ({
      resources: index.dataset.styles.map((s) => ({
        uri: `designlist://styles/${s.id}`,
        name: s.name,
        title: `${s.numId} — ${s.name}`,
        description: s.tagline,
        mimeType: 'application/json',
      })),
    }),
    complete: {
      id: async (value) => {
        if (typeof value !== 'string' || value.length > 64) return [];
        const needle = value.toLowerCase();
        return index.dataset.styles
          .map((s) => s.id)
          .filter((id) => id.startsWith(needle))
          .slice(0, 20);
      },
    },
  });

  server.registerResource(
    'style-detail',
    styleTemplate,
    {
      title: 'DesignList Style Definition',
      description: 'Full tokens, rules, palette, typography, and prompt template for a style',
      mimeType: 'application/json',
    },
    async (uri, variables) => {
      const rawId = Array.isArray(variables.id) ? variables.id[0] : variables.id;
      const parsed = SafeIdSchema.safeParse(rawId);
      if (!parsed.success) {
        throw new ProtocolError(ProtocolErrorCode.InvalidParams, 'Invalid style resource ID');
      }
      const style = resolveStyleEntry(index, parsed.data);
      if (!style) {
        throw new ResourceNotFoundError(uri.href);
      }
      const text = JSON.stringify(style, null, 2);
      if (utf8ByteLength(text) > MAX_RESPONSE_BYTES) {
        throw new ProtocolError(ProtocolErrorCode.InternalError, 'Style resource exceeded size limit');
      }
      return {
        contents: [
          {
            uri: uri.href,
            mimeType: 'application/json',
            text,
          },
        ],
      };
    }
  );

  // Prompts
  server.registerPrompt(
    'build-dashboard-in-style',
    {
      title: 'Build Dashboard in Style',
      description:
        'Generate a complete prompt and token spec to build a workspace dashboard in a chosen DesignList style.',
      argsSchema: z.strictObject({
        styleId: SafeIdSchema.describe('Style ID or slug (e.g. "bento-grid", "swiss-design")'),
        projectName: SafeSingleLineText(100).optional().describe('Product or project name'),
      }),
    },
    async ({ styleId, projectName }) => {
      const style = resolveStyleEntry(index, styleId);
      if (!style) {
        throw new ProtocolError(ProtocolErrorCode.InvalidParams, `Unknown style "${sanitizeSafeText(styleId, 64)}"`);
      }
      const composed = composeDesignSystem(index, {
        styleId: style.id,
        blueprintId: 'workspace-dashboard',
        studioBaseUrl,
      });
      const label = sanitizeSafeText(projectName ?? '', 100) || '[PROJECT]';
      const promptText = `${composed.prompt.split('[PROJECT]').join(label)}\n\n## CSS Variables\n\`\`\`css\n${composed.cssVariables}\n\`\`\``;
      return {
        messages: [
          {
            role: 'user',
            content: {
              type: 'text',
              text: truncateUtf8Safe(promptText, MAX_RESPONSE_BYTES),
            },
          },
        ],
      };
    }
  );

  server.registerPrompt(
    'build-landing-page-in-style',
    {
      title: 'Build Landing Page in Style',
      description: 'Generate a launch-page prompt and token spec for a chosen DesignList style.',
      argsSchema: z.strictObject({
        styleId: SafeIdSchema.describe('Style ID or slug (e.g. "minimalism", "neo-brutalism")'),
        projectName: SafeSingleLineText(100).optional().describe('Product or brand name'),
      }),
    },
    async ({ styleId, projectName }) => {
      const style = resolveStyleEntry(index, styleId);
      if (!style) {
        throw new ProtocolError(ProtocolErrorCode.InvalidParams, `Unknown style "${sanitizeSafeText(styleId, 64)}"`);
      }
      const composed = composeDesignSystem(index, {
        styleId: style.id,
        blueprintId: 'launch-page',
        studioBaseUrl,
      });
      const label = sanitizeSafeText(projectName ?? '', 100) || '[PROJECT]';
      const promptText = `${composed.prompt.split('[PROJECT]').join(label)}\n\n## Style Prompt Template\n${composed.stylePromptTemplate}`;
      return {
        messages: [
          {
            role: 'user',
            content: {
              type: 'text',
              text: truncateUtf8Safe(promptText, MAX_RESPONSE_BYTES),
            },
          },
        ],
      };
    }
  );

  server.registerPrompt(
    'audit-ui-with-rubric',
    {
      title: 'Audit UI with Senior Rubric',
      description: 'Apply one of the 4 DesignList audit rubrics to review an existing interface.',
      argsSchema: z.strictObject({
        rubricId: RubricIdSchema.describe('Audit rubric ID'),
      }),
    },
    async ({ rubricId }) => {
      const rubric = index.rubricsById.get(rubricId);
      if (!rubric) {
        throw new ProtocolError(ProtocolErrorCode.InvalidParams, `Unknown rubric "${rubricId}"`);
      }
      const text = `Audit the UI strictly using the "${rubric.name}" rubric below:\n\n\`\`\`json\n${JSON.stringify(rubric, null, 2)}\n\`\`\``;
      return {
        messages: [
          {
            role: 'user',
            content: {
              type: 'text',
              text: truncateUtf8Safe(text, MAX_RESPONSE_BYTES),
            },
          },
        ],
      };
    }
  );

  return server;
}
