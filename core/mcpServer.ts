import { McpServer, ResourceTemplate } from '@modelcontextprotocol/server';
import { z } from 'zod';
import {
  composeBentoBoard,
  composeDesignSystem,
  buildStudioUrl,
  resolveStyleEntry,
} from './compose.js';
import { RubricIdSchema, SafeIdSchema } from './schemas.js';
import { searchStyles, suggestFontPairings } from './search.js';
import type { DesignIndex } from './types.js';

const MAX_RESPONSE_BYTES = 48 * 1024;
const READ_ONLY_ANNOTATIONS = {
  readOnlyHint: true,
  destructiveHint: false,
  idempotentHint: true,
  openWorldHint: false,
} as const;

const SafeTextQuerySchema = z.string().trim().min(1).max(200);
const SafeOptionalFamilySchema = z.string().trim().min(1).max(60).optional();
const SafeMoodOrIdSchema = z
  .string()
  .trim()
  .min(1)
  .max(80)
  .regex(/^[a-zA-Z0-9\s-]+$/, 'Only letters, numbers, spaces, and hyphens are allowed');

function formatResponse(payload: unknown) {
  const raw = typeof payload === 'string' ? payload : JSON.stringify(payload, null, 2);
  const encoder = new TextEncoder();
  if (encoder.encode(raw).length <= MAX_RESPONSE_BYTES) {
    return { content: [{ type: 'text' as const, text: raw }] };
  }
  const notice =
    '\n\n[Truncated: response exceeded ~50 KB limit. Narrow your query or inspect individual items.]';
  const maxChars = Math.max(1000, MAX_RESPONSE_BYTES - notice.length - 128);
  return {
    content: [{ type: 'text' as const, text: raw.slice(0, maxChars) + notice }],
  };
}

function errorResult(message: string) {
  // Never expose stack traces or filesystem paths in MCP errors
  const safe = message.replace(/[A-Za-z]:\\[^\s]+|\/[^\s]+\/[^\s]+/g, '[path]').slice(0, 300);
  return {
    isError: true,
    content: [{ type: 'text' as const, text: safe }],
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
  const studioBaseUrl = options.studioBaseUrl ?? 'https://stylelab.pages.dev/';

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
    }
  );

  // 1. open_in_studio (deep link only; never spawns browser or shell processes)
  server.registerTool(
    'open_in_studio',
    {
      title: 'Open in DesignList Studio',
      description:
        'Build a validated deep-link URL to open the interactive DesignList Studio pre-loaded with a style, palette, font pair, radius, motion, and optional blueprint.',
      inputSchema: z.object({
        s: SafeIdSchema.max(64).optional().describe('Style ID or slug (e.g. "bento-grid")'),
        p: SafeIdSchema.max(64).optional().describe('Palette ID (e.g. "bento-midnight")'),
        f: SafeIdSchema.max(64).optional().describe('Font pair ID (e.g. "plus-jakarta")'),
        r: z.number().min(0).max(64).optional().describe('Corner radius in px (0-64)'),
        m: z.enum(['none', 'subtle', 'expressive']).optional().describe('Motion preset'),
        b: SafeIdSchema.max(64).optional().describe('Blueprint ID (e.g. "workspace-dashboard")'),
      }),
      annotations: READ_ONLY_ANNOTATIONS,
    },
    async ({ s, p, f, r, m, b }) => {
      try {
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

        const radius =
          r !== undefined ? Math.min(Math.max(Math.round(r), 0), 64) : resolvedStyle.defaults.geometry.radius;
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
      } catch (err) {
        return errorResult((err as Error).message);
      }
    }
  );

  // 2. list_styles
  server.registerTool(
    'list_styles',
    {
      title: 'List Design Styles',
      description:
        'List the 28 UI design styles with compact summaries (numId, id/slug, family, tagline, best_for, palette).',
      inputSchema: z.object({
        family: SafeOptionalFamilySchema.describe(
          'Optional family filter: Clean & Structured, Soft & Tactile, Bold & Expressive, Retro & Digital, or Artful & Heritage'
        ),
      }),
      annotations: READ_ONLY_ANNOTATIONS,
    },
    async ({ family }) => {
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
        palette: c.palette,
      }));
      return formatResponse({ count: compact.length, styles: compact });
    }
  );

  // 3. get_style
  server.registerTool(
    'get_style',
    {
      title: 'Get Design Style',
      description:
        'Get complete design details, default tokens, palette, typefaces, signature moves, and prompt template for a style by numeric ID or slug.',
      inputSchema: z.object({
        id: SafeIdSchema.max(64).describe('Style 2-digit ID or slug (e.g. "01", "bento-grid")'),
      }),
      annotations: READ_ONLY_ANNOTATIONS,
    },
    async ({ id }) => {
      const style = resolveStyleEntry(index, id);
      if (!style) {
        return errorResult(`Style "${id}" not found. Call list_styles to browse all 28 styles.`);
      }
      return formatResponse(style);
    }
  );

  // 4. search_styles
  server.registerTool(
    'search_styles',
    {
      title: 'Search Design Styles',
      description:
        'Tokenized scored search across style names, taglines, descriptions, signature moves, typefaces, and best-for domains. Returns empty list + hint when nothing matches.',
      inputSchema: z.object({
        query: SafeTextQuerySchema.describe('Search keywords or product description'),
        family: SafeOptionalFamilySchema.describe('Optional family filter'),
        limit: z.number().int().min(1).max(10).optional().describe('Max results (1-10, default 5)'),
      }),
      annotations: READ_ONLY_ANNOTATIONS,
    },
    async ({ query, family, limit }) => {
      const clampedLimit = Math.min(Math.max(Math.floor(limit ?? 5), 1), 10);
      const outcome = searchStyles(index, query, { family, limit: clampedLimit });
      return formatResponse(outcome);
    }
  );

  // 5. list_palettes
  server.registerTool(
    'list_palettes',
    {
      title: 'List Color Palettes',
      description: 'List all curated DesignList color palettes and their semantic hex tokens.',
      inputSchema: z.object({}),
      annotations: READ_ONLY_ANNOTATIONS,
    },
    async () => {
      return formatResponse({ count: index.dataset.palettes.length, palettes: index.dataset.palettes });
    }
  );

  // 6. list_font_pairs
  server.registerTool(
    'list_font_pairs',
    {
      title: 'List Font Pairings',
      description: 'List all available typography pairings (heading, body, mono, weights, tracking).',
      inputSchema: z.object({}),
      annotations: READ_ONLY_ANNOTATIONS,
    },
    async () => {
      return formatResponse({ count: index.dataset.fonts.length, fontPairs: index.dataset.fonts });
    }
  );

  // 7. suggest_font_pairings
  server.registerTool(
    'suggest_font_pairings',
    {
      title: 'Suggest Font Pairings',
      description:
        'Suggest typography pairings for a given style ID/slug or aesthetic mood (e.g. "editorial-design", "luxury", "minimal", "retro terminal").',
      inputSchema: z.object({
        styleIdOrMood: SafeMoodOrIdSchema.describe('Style ID/slug or mood keywords'),
      }),
      annotations: READ_ONLY_ANNOTATIONS,
    },
    async ({ styleIdOrMood }) => {
      const suggestion = suggestFontPairings(index, styleIdOrMood);
      return formatResponse(suggestion);
    }
  );

  // 8. list_blueprints
  server.registerTool(
    'list_blueprints',
    {
      title: 'List Real-World Blueprints',
      description:
        'List all real-world UI blueprints (Product UI, Presentation & Story, Marketing, Industry Homepages) with defaults and deliverables.',
      inputSchema: z.object({}),
      annotations: READ_ONLY_ANNOTATIONS,
    },
    async () => {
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
        placeholders: bp.placeholders,
      }));
      return formatResponse({ count: compact.length, blueprints: compact });
    }
  );

  // 9. compose_design_system
  server.registerTool(
    'compose_design_system',
    {
      title: 'Compose Design System',
      description:
        'Merge a style, optional palette, font pair, blueprint, radius, and motion into tokens JSON, CSS variables, Tailwind config, a ready-to-paste AI prompt, and a Studio deep link.',
      inputSchema: z.object({
        styleId: SafeIdSchema.max(64).describe('Style 2-digit ID or slug'),
        paletteId: SafeIdSchema.max(64).optional().describe('Optional palette ID override'),
        fontPairId: SafeIdSchema.max(64).optional().describe('Optional font pair ID override'),
        blueprintId: SafeIdSchema.max(64).optional().describe('Optional blueprint ID'),
        radius: z.number().min(0).max(64).optional().describe('Optional border radius (0-64px)'),
        motion: z.enum(['none', 'subtle', 'expressive']).optional().describe('Optional motion preset'),
      }),
      annotations: READ_ONLY_ANNOTATIONS,
    },
    async ({ styleId, paletteId, fontPairId, blueprintId, radius, motion }) => {
      try {
        const composed = composeDesignSystem(index, {
          styleId,
          paletteId,
          fontPairId,
          blueprintId,
          radius,
          motion,
          studioBaseUrl,
        });
        return formatResponse(composed);
      } catch (err) {
        return errorResult((err as Error).message);
      }
    }
  );

  // 10. compose_bento
  server.registerTool(
    'compose_bento',
    {
      title: 'Compose Bento Grid',
      description:
        'Generate a modular Bento Grid layout blueprint and Tailwind CSS classes using the chosen style and palette tokens (never hardcoded colors).',
      inputSchema: z.object({
        title: z.string().trim().min(1).max(120).optional().describe('Section or dashboard title'),
        styleId: SafeIdSchema.max(64).optional().describe('Style ID or slug (defaults to bento-grid)'),
        paletteId: SafeIdSchema.max(64).optional().describe('Optional palette ID override'),
        cards: z
          .array(
            z.object({
              title: z.string().trim().min(1).max(120),
              type: z.enum(['hero', 'wide_metric', 'tall_preview', 'compact_badge']),
              description: z.string().trim().max(300).optional(),
            })
          )
          .min(1)
          .max(24)
          .describe('Cards to place into the Bento grid (1-24)'),
      }),
      annotations: READ_ONLY_ANNOTATIONS,
    },
    async ({ title, styleId, paletteId, cards }) => {
      try {
        const result = composeBentoBoard(index, { title, styleId, paletteId, cards });
        return formatResponse(result);
      } catch (err) {
        return errorResult((err as Error).message);
      }
    }
  );

  // 11. get_audit_rubric
  server.registerTool(
    'get_audit_rubric',
    {
      title: 'Get Senior UI Audit Rubric',
      description:
        'Retrieve one of the 4 senior-level UI/UX audit rubrics: better-interface, accessibility-review, find-animation-opportunities, or bento-board-ui.',
      inputSchema: z.object({
        rubric_id: RubricIdSchema.describe('Audit rubric ID'),
      }),
      annotations: READ_ONLY_ANNOTATIONS,
    },
    async ({ rubric_id }) => {
      const rubric = index.rubricsById.get(rubric_id);
      if (!rubric) {
        return errorResult(`Rubric "${rubric_id}" not found.`);
      }
      return formatResponse(rubric);
    }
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
    async (uri) => ({
      contents: [
        {
          uri: uri.href,
          mimeType: 'application/json',
          text: JSON.stringify(index.dataset.catalog, null, 2),
        },
      ],
    })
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
      const parsed = SafeIdSchema.max(64).safeParse(rawId);
      if (!parsed.success) {
        throw new Error('Invalid style resource ID');
      }
      const style = resolveStyleEntry(index, parsed.data);
      if (!style) {
        throw new Error(`Style "${parsed.data}" not found`);
      }
      return {
        contents: [
          {
            uri: uri.href,
            mimeType: 'application/json',
            text: JSON.stringify(style, null, 2),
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
      description: 'Generate a complete prompt and token spec to build a workspace dashboard in a chosen DesignList style.',
      argsSchema: z.object({
        styleId: SafeIdSchema.max(64).describe('Style ID or slug (e.g. "bento-grid", "swiss-design")'),
        projectName: z.string().trim().min(1).max(100).optional().describe('Product or project name'),
      }),
    },
    async ({ styleId, projectName }) => {
      const style = resolveStyleEntry(index, styleId) ?? index.dataset.styles[0];
      const composed = composeDesignSystem(index, {
        styleId: style.id,
        blueprintId: 'workspace-dashboard',
        studioBaseUrl,
      });
      const label = projectName?.trim() || '[PROJECT]';
      return {
        messages: [
          {
            role: 'user',
            content: {
              type: 'text',
              text: `${composed.prompt.replace('[PROJECT]', label)}\n\n## CSS Variables\n\`\`\`css\n${composed.cssVariables}\n\`\`\``,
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
      argsSchema: z.object({
        styleId: SafeIdSchema.max(64).describe('Style ID or slug (e.g. "minimalism", "neo-brutalism")'),
        projectName: z.string().trim().min(1).max(100).optional().describe('Product or brand name'),
      }),
    },
    async ({ styleId, projectName }) => {
      const style = resolveStyleEntry(index, styleId) ?? index.dataset.styles[0];
      const composed = composeDesignSystem(index, {
        styleId: style.id,
        blueprintId: 'launch-page',
        studioBaseUrl,
      });
      const label = projectName?.trim() || '[PROJECT]';
      return {
        messages: [
          {
            role: 'user',
            content: {
              type: 'text',
              text: `${composed.prompt.replace('[PROJECT]', label)}\n\n## Style Prompt Template\n${composed.stylePromptTemplate}`,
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
      argsSchema: z.object({
        rubricId: RubricIdSchema.describe('Audit rubric ID'),
      }),
    },
    async ({ rubricId }) => {
      const rubric = index.rubricsById.get(rubricId);
      return {
        messages: [
          {
            role: 'user',
            content: {
              type: 'text',
              text: `Audit the UI strictly using the "${rubric?.name ?? rubricId}" rubric below:\n\n\`\`\`json\n${JSON.stringify(rubric, null, 2)}\n\`\`\``,
            },
          },
        ],
      };
    }
  );

  return server;
}
