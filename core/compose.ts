import {
  BLOCK_A_CONTENT_INTEGRITY,
  BLOCK_B_IMPLEMENTATION_REVIEW,
  BLOCK_C_REFERENCE_RECONSTRUCTION,
  BLOCK_D_INTERACTION_SPEC,
  BLOCK_E_VISUAL_COMPARISON_DELIVERY,
} from './promptBlocks.js';
import type {
  Blueprint,
  BlueprintInputs,
  DesignIndex,
  EnrichedStyle,
  FontPairMeta,
  Geometry,
  MotionLevel,
  Palette,
  ShadowStyle,
  StyleDef,
} from './types.js';

export const DEFAULT_STUDIO_BASE_URL = 'https://desginlist.rexclave66.workers.dev/';

const CONTROL_AND_BIDI_RE = /[\u0000-\u001F\u007F\u202A-\u202E\u2066-\u2069]/g;
const SAFE_HEX_RE = /^#[0-9A-Fa-f]{6}$/;
const UNSAFE_CSS_TOKEN_RE = /([;{}<>\\\r\n]|url\s*\(|@import|expression\s*\()/i;

export function sanitizeSafeText(value: string, maxLen = 300): string {
  return value.replace(CONTROL_AND_BIDI_RE, ' ').replace(/\s+/g, ' ').trim().slice(0, maxLen);
}

function clampFiniteInt(value: unknown, min: number, max: number, fallback: number): number {
  if (typeof value !== 'number' || !Number.isFinite(value)) return fallback;
  return Math.min(Math.max(Math.round(value), min), max) + 0;
}

function safeCssToken(value: string, fallback: string): string {
  if (typeof value !== 'string' || UNSAFE_CSS_TOKEN_RE.test(value)) return fallback;
  return value.trim() || fallback;
}

const PALETTE_COLOR_KEYS: ReadonlyArray<keyof Omit<Palette, 'id' | 'name'>> = [
  'bg',
  'surface',
  'surface2',
  'text',
  'muted',
  'accent',
  'accent2',
  'success',
  'danger',
  'border',
];

export function mergePaletteOverrides(base: Palette, overrides?: Partial<Palette>): Palette {
  if (!overrides) return base;
  const next: Palette = { ...base };
  let customized = false;
  for (const key of PALETTE_COLOR_KEYS) {
    const val = overrides[key];
    if (typeof val === 'string' && SAFE_HEX_RE.test(val.trim())) {
      next[key] = val.trim();
      customized = true;
    }
  }
  if (customized && !next.name.endsWith('(Custom)')) {
    next.name = `${base.name} (Custom)`;
  }
  return next;
}

export function normalizeGeometry(geo: Geometry): Geometry {
  const shadow: ShadowStyle =
    geo.shadow === 'none' || geo.shadow === 'soft' || geo.shadow === 'hard' || geo.shadow === 'glow'
      ? geo.shadow
      : 'soft';
  return {
    radius: clampFiniteInt(geo.radius, 0, 999, 16),
    gap: clampFiniteInt(geo.gap, 0, 64, 16),
    borderWidth: clampFiniteInt(geo.borderWidth, 0, 16, 1),
    shadow,
    blur: clampFiniteInt(geo.blur, 0, 64, 0),
  };
}

function parseFontStack(cssFontList: string): string[] {
  return cssFontList
    .split(',')
    .map((part) => part.trim().replace(/^['"]+|['"]+$/g, ''))
    .filter((part) => part.length > 0 && !UNSAFE_CSS_TOKEN_RE.test(part));
}

export type ResolvedTokens = {
  style: StyleDef | EnrichedStyle;
  palette: Palette;
  font: FontPairMeta;
  geometry: Geometry;
  motion: MotionLevel;
};

export function computeShadow(
  shadowType: ShadowStyle,
  accentColor: string,
  borderColor: string
): string {
  const safeBorder = safeCssToken(borderColor, '#2a2f47');
  const safeAccentHex = SAFE_HEX_RE.test(accentColor) ? accentColor : '#6366f1';

  switch (shadowType) {
    case 'none':
      return 'none';
    case 'soft':
      return '0 10px 25px -5px rgba(0, 0, 0, 0.25), 0 8px 10px -6px rgba(0, 0, 0, 0.2)';
    case 'hard':
      return `5px 5px 0px ${safeBorder}`;
    case 'glow':
      return `0 0 25px ${safeAccentHex}44, 0 0 50px ${safeAccentHex}22`;
    default:
      return '0 8px 20px -4px rgba(0,0,0,0.2)';
  }
}

export function buildThemeVariables(resolved: ResolvedTokens): Record<string, string> {
  const { palette, font } = resolved;
  const geo = normalizeGeometry(resolved.geometry);
  const shadowValue = computeShadow(geo.shadow, palette.accent, palette.border);

  return {
    '--bg': safeCssToken(palette.bg, '#0c0d14'),
    '--surface': safeCssToken(palette.surface, '#151724'),
    '--surface2': safeCssToken(palette.surface2, '#1f2235'),
    '--text': safeCssToken(palette.text, '#f1f3f9'),
    '--muted': safeCssToken(palette.muted, '#9ba3b8'),
    '--accent': safeCssToken(palette.accent, '#6366f1'),
    '--accent2': safeCssToken(palette.accent2, '#a855f7'),
    '--success': safeCssToken(palette.success, '#10b981'),
    '--danger': safeCssToken(palette.danger, '#f43f5e'),
    '--border': safeCssToken(palette.border, '#2a2f47'),

    '--font-heading': safeCssToken(font.heading, "'Inter Variable', sans-serif"),
    '--font-body': safeCssToken(font.body, "'Inter Variable', sans-serif"),
    '--font-mono': safeCssToken(font.mono || "'JetBrains Mono', monospace", "'JetBrains Mono', monospace"),
    '--heading-weight': String(clampFiniteInt(font.headingWeight, 100, 900, 700)),
    '--body-weight': String(clampFiniteInt(font.bodyWeight, 100, 900, 400)),
    '--tracking': safeCssToken(font.tracking, '-0.02em'),

    '--radius': `${geo.radius}px`,
    '--gap': `${geo.gap}px`,
    '--border-w': `${geo.borderWidth}px`,
    '--shadow': shadowValue,
    '--blur': `${geo.blur}px`,
  };
}

export function formatCssVariables(resolved: ResolvedTokens): string {
  const vars = buildThemeVariables(resolved);
  const lines = Object.entries(vars).map(([k, v]) => `  ${k}: ${v};`);
  return `:root {\n${lines.join('\n')}\n}`;
}

export function formatTailwindConfig(resolved: ResolvedTokens): string {
  const { palette, font } = resolved;
  const geo = normalizeGeometry(resolved.geometry);
  const headingFonts = parseFontStack(font.heading);
  const bodyFonts = parseFontStack(font.body);

  return `/** @type {import('tailwindcss').Config} */
module.exports = {
  theme: {
    extend: {
      colors: {
        bg: ${JSON.stringify(safeCssToken(palette.bg, '#0c0d14'))},
        surface: ${JSON.stringify(safeCssToken(palette.surface, '#151724'))},
        surface2: ${JSON.stringify(safeCssToken(palette.surface2, '#1f2235'))},
        text: ${JSON.stringify(safeCssToken(palette.text, '#f1f3f9'))},
        muted: ${JSON.stringify(safeCssToken(palette.muted, '#9ba3b8'))},
        accent: ${JSON.stringify(safeCssToken(palette.accent, '#6366f1'))},
        accent2: ${JSON.stringify(safeCssToken(palette.accent2, '#a855f7'))},
        border: ${JSON.stringify(safeCssToken(palette.border, '#2a2f47'))},
        success: ${JSON.stringify(safeCssToken(palette.success, '#10b981'))},
        danger: ${JSON.stringify(safeCssToken(palette.danger, '#f43f5e'))},
      },
      borderRadius: {
        theme: ${JSON.stringify(`${geo.radius}px`)},
      },
      fontFamily: {
        heading: ${JSON.stringify(headingFonts)},
        body: ${JSON.stringify(bodyFonts)},
      },
      letterSpacing: {
        heading: ${JSON.stringify(safeCssToken(font.tracking, '-0.02em'))},
      },
    },
  },
};`;
}

export function formatThemeJsonObj(resolved: ResolvedTokens) {
  const { style, palette, font, motion } = resolved;
  const geometry = normalizeGeometry(resolved.geometry);
  return {
    style: {
      id: style.id,
      name: style.name,
      category: style.category,
      rules: [...style.rules],
    },
    palette: { ...palette },
    font: {
      id: font.id,
      name: font.name,
      heading: font.heading,
      body: font.body,
      headingWeight: font.headingWeight,
      bodyWeight: font.bodyWeight,
      tracking: font.tracking,
    },
    geometry,
    motion,
  };
}

export function formatThemeJson(resolved: ResolvedTokens): string {
  return JSON.stringify(formatThemeJsonObj(resolved), null, 2);
}

export function serializeStudioQuery(params: {
  styleId: string;
  paletteId: string;
  fontId: string;
  radius: number;
  motion: MotionLevel;
  blueprintId?: string | null;
}): string {
  const sp = new URLSearchParams();
  sp.set('s', params.styleId);
  sp.set('p', params.paletteId);
  sp.set('f', params.fontId);
  sp.set('r', String(clampFiniteInt(params.radius, 0, 64, 16)));
  sp.set('m', params.motion);
  if (params.blueprintId) {
    sp.set('b', params.blueprintId);
  }
  return sp.toString();
}

export function validateSafeBaseUrl(rawUrl: string): string {
  let parsed: URL;
  try {
    parsed = new URL(rawUrl);
  } catch {
    return DEFAULT_STUDIO_BASE_URL;
  }
  if (parsed.username || parsed.password || parsed.search || parsed.hash) {
    return DEFAULT_STUDIO_BASE_URL;
  }
  const isLocalHttp =
    parsed.protocol === 'http:' &&
    (parsed.hostname === 'localhost' || parsed.hostname === '127.0.0.1');
  if (parsed.protocol !== 'https:' && !isLocalHttp) {
    return DEFAULT_STUDIO_BASE_URL;
  }
  const cleanPath = parsed.pathname.endsWith('/') ? parsed.pathname : `${parsed.pathname}/`;
  return `${parsed.origin}${cleanPath}`;
}

export function buildStudioUrl(
  params: {
    styleId: string;
    paletteId: string;
    fontId: string;
    radius: number;
    motion: MotionLevel;
    blueprintId?: string | null;
  },
  baseUrl = DEFAULT_STUDIO_BASE_URL
): string {
  const safeBase = validateSafeBaseUrl(baseUrl);
  const query = serializeStudioQuery(params);
  return `${safeBase}?${query}`;
}

export function themeToDirection(resolved: ResolvedTokens): string {
  const { palette, font, style } = resolved;
  const geo = normalizeGeometry(resolved.geometry);

  const shadowDescription =
    geo.shadow === 'none'
      ? 'no box shadows'
      : geo.shadow === 'soft'
        ? 'soft ambient drop shadows'
        : geo.shadow === 'hard'
          ? `crisp ${geo.borderWidth + 3}px hard offset shadows (${palette.border})`
          : `radiant chromatic glow shadows (${palette.accent})`;

  const blurDescription =
    geo.blur > 0 ? ` with ${geo.blur}px backdrop-filter glass blur` : '';

  return (
    `Style archetype: ${sanitizeSafeText(style.name, 120)} (${sanitizeSafeText(style.tagline, 240)}). ` +
    `Palette "${sanitizeSafeText(palette.name, 80)}": background ${palette.bg}, surface ${palette.surface}, text ${palette.text}, ` +
    `muted ${palette.muted}, primary accent ${palette.accent}${palette.accent2 ? `, secondary accent ${palette.accent2}` : ''}, border ${palette.border}. ` +
    `Typography: ${font.heading} for headings (weight ${font.headingWeight}, letter-spacing ${font.tracking}), ${font.body} for body text. ` +
    `Geometry: ${geo.radius}px border-radius, ${geo.gap}px layout gap, ${geo.borderWidth}px borders, ${shadowDescription}${blurDescription}.`
  );
}

function section(title: string, content: string): string {
  return `## ${title}\n${content.trim()}`;
}

function bullets(items: string[]): string {
  return items.map((item) => `- ${item.trim()}`).join('\n');
}

export function assembleBlueprintPrompt(
  bp: Blueprint,
  resolved: ResolvedTokens | null,
  inputs: BlueprintInputs = {},
  opts: { reference?: boolean } = {}
): string {
  const project = sanitizeSafeText(inputs.PROJECT ?? '', 120) || '[PROJECT]';
  const audience = sanitizeSafeText(inputs.AUDIENCE ?? '', 160) || '[AUDIENCE]';
  const approvedContent = sanitizeSafeText(inputs.APPROVED_CONTENT ?? '', 400) || '[APPROVED_CONTENT]';
  const brandRules = sanitizeSafeText(inputs.BRAND_RULES ?? '', 400) || '[BRAND_RULES]';

  const direction = resolved ? themeToDirection(resolved) : bp.defaultDirection;

  const blockA = BLOCK_A_CONTENT_INTEGRITY.split('[APPROVED_CONTENT]').join(approvedContent);
  const blockC = BLOCK_C_REFERENCE_RECONSTRUCTION.split('{name}').join(bp.name);

  const parts = [
    `Create ${bp.deliverable} for ${project} and ${audience}. The task is: ${bp.name}.`,
    section('Required content and structure', bp.unique.required),
    blockA,
    section(
      'Design direction (Modular Starting Point — Adapt & Upgrade Freely)',
      `Use ${brandRules} and the tokens below as a modular starting foundation—not a rigid lock. ${direction} Keep contrast accessible (WCAG AA), while freely remixing colors, typography, spacing, layout grids (e.g., upgrading Bento cells with custom spans, charts, or interactive drawers), and motion to best fit the user's goal.`
    ),
    bp.unique.contentPrep ? section('Content preparation', bp.unique.contentPrep) : null,
    bp.unique.layout ? section('Layout and behavior', bp.unique.layout) : null,
    section('Task-specific acceptance check', bullets(bp.unique.acceptance)),
    bp.unique.extras ? bp.unique.extras : null,
    bp.interactive ? BLOCK_D_INTERACTION_SPEC : null,
    BLOCK_B_IMPLEMENTATION_REVIEW,
    opts.reference ? blockC : null,
    opts.reference ? BLOCK_E_VISUAL_COMPARISON_DELIVERY : null,
  ];

  return parts.filter(Boolean).join('\n\n');
}

export function generateStylePrompt(
  resolved: ResolvedTokens,
  pageType = 'landing page and dashboard'
): string {
  const { palette, font, style } = resolved;
  const geo = normalizeGeometry(resolved.geometry);
  const safePageType = sanitizeSafeText(pageType, 100) || 'landing page and dashboard';
  const safeName = sanitizeSafeText(style.name, 120);
  const safeRules = style.rules
    .map((r) => sanitizeSafeText(r, 300))
    .filter(Boolean);

  const rulesFormatted =
    safeRules.length > 0
      ? safeRules.join('; ')
      : 'Maintain visual hierarchy, crisp contrast, and cohesive geometry.';

  return `Design a ${safePageType} using "${safeName}" as a modular starting archetype (adapt, mix, and upgrade freely — nothing here is locked or compulsory).
Starting Colors: background ${palette.bg}, surface ${palette.surface}, text ${palette.text}, accent ${palette.accent}, secondary ${palette.accent2}.
Typography: headings in ${font.heading} (weight ${font.headingWeight}), body in ${font.body} (weight ${font.bodyWeight}); heading tracking ${font.tracking}.
Shape: corner radius ${geo.radius}px, gap ${geo.gap}px, border ${geo.borderWidth}px, shadow style ${geo.shadow}, glass blur ${geo.blur}px.
Archetype cues: ${rulesFormatted}.
Modular freedom: feel free to customize hex tokens, swap fonts, adjust grid columns/spans (e.g., expanding Bento tiles with live charts, tabs, filters, or drawers), and combine multiple motion effects while keeping WCAG AA contrast.`;
}

export type ComposeDesignSystemInput = {
  styleId: string;
  paletteId?: string;
  paletteOverrides?: Partial<Palette>;
  fontPairId?: string;
  blueprintId?: string;
  radius?: number;
  geometryOverrides?: Partial<Geometry>;
  motion?: MotionLevel;
  upgrades?: string[];
  studioBaseUrl?: string;
};

export function resolveStyleEntry(index: DesignIndex, idOrSlug: string): EnrichedStyle | undefined {
  const key = idOrSlug.trim().toLowerCase();
  return (
    index.stylesBySlug.get(key) ??
    index.stylesByNumId.get(key) ??
    index.stylesByNumId.get(key.padStart(2, '0'))
  );
}

export function composeDesignSystem(index: DesignIndex, input: ComposeDesignSystemInput) {
  const style = resolveStyleEntry(index, input.styleId);
  if (!style) {
    throw new Error(`Unknown style "${sanitizeSafeText(input.styleId, 64)}"`);
  }

  const blueprint = input.blueprintId ? index.blueprintsById.get(input.blueprintId) : undefined;
  if (input.blueprintId && !blueprint) {
    throw new Error(`Unknown blueprint "${sanitizeSafeText(input.blueprintId, 64)}"`);
  }

  const paletteId = input.paletteId ?? style.defaults.paletteId;
  const basePalette = index.palettesById.get(paletteId);
  if (!basePalette) {
    throw new Error(`Unknown palette "${sanitizeSafeText(paletteId, 64)}"`);
  }
  const palette = mergePaletteOverrides(basePalette, input.paletteOverrides);

  const fontId = input.fontPairId ?? style.defaults.fontId;
  const font = index.fontsById.get(fontId);
  if (!font) {
    throw new Error(`Unknown fontPair "${sanitizeSafeText(fontId, 64)}"`);
  }

  const clampedRadius = clampFiniteInt(
    input.geometryOverrides?.radius ?? input.radius,
    0,
    64,
    clampFiniteInt(style.defaults.geometry.radius, 0, 64, 16)
  );

  const geometry: Geometry = normalizeGeometry({
    ...style.defaults.geometry,
    ...input.geometryOverrides,
    radius: clampedRadius,
  });
  const motion: MotionLevel = input.motion ?? blueprint?.defaults.motion ?? 'subtle';

  const resolved: ResolvedTokens = { style, palette, font, geometry, motion };

  const tokens = formatThemeJsonObj(resolved);
  const cssVariables = formatCssVariables(resolved);
  const tailwindConfig = formatTailwindConfig(resolved);
  const customUpgrades = (input.upgrades ?? [])
    .map((u) => sanitizeSafeText(u, 200))
    .filter(Boolean)
    .slice(0, 10);
  const basePrompt = blueprint
    ? assembleBlueprintPrompt(blueprint, resolved)
    : generateStylePrompt(resolved);
  const prompt =
    customUpgrades.length > 0
      ? `${basePrompt}\n\n## Custom Modular Upgrades Requested\n${bullets(customUpgrades)}`
      : basePrompt;
  const studioUrl = buildStudioUrl(
    {
      styleId: style.id,
      paletteId: palette.id,
      fontId: font.id,
      radius: geometry.radius,
      motion,
      blueprintId: blueprint?.id,
    },
    input.studioBaseUrl ?? DEFAULT_STUDIO_BASE_URL
  );

  return {
    tokens,
    cssVariables,
    tailwindConfig,
    prompt,
    stylePromptTemplate: style.prompt_template,
    studioUrl,
    modular_philosophy:
      'All tokens and structure are composable starting blocks—customize colors, typography, grid spans, components, and motion freely.',
    upgrades: customUpgrades,
  };
}

export type BentoCardInput = {
  title: string;
  type: 'hero' | 'wide_metric' | 'tall_preview' | 'compact_badge';
  description?: string;
  colSpan?: number;
  rowSpan?: number;
  moduleKind?: 'kpi' | 'chart' | 'interactive_tab' | 'media' | 'feed' | 'action' | 'custom';
  upgradeHint?: string;
};

const BENTO_SPAN_MAP = new Map<BentoCardInput['type'], string>([
  ['hero', 'col-span-1 md:col-span-2 row-span-2'],
  ['wide_metric', 'col-span-1 md:col-span-2 row-span-1'],
  ['tall_preview', 'col-span-1 row-span-2'],
  ['compact_badge', 'col-span-1 row-span-1'],
]);

export function composeBentoBoard(
  index: DesignIndex,
  params: {
    title?: string;
    styleId?: string;
    paletteId?: string;
    paletteOverrides?: Partial<Palette>;
    fontPairId?: string;
    columns?: number;
    gap?: number;
    radius?: number;
    shadow?: ShadowStyle;
    motion?: MotionLevel;
    cards: BentoCardInput[];
  }
) {
  const style = params.styleId
    ? resolveStyleEntry(index, params.styleId)
    : resolveStyleEntry(index, 'bento-grid');
  if (params.styleId && !style) {
    throw new Error(`Unknown style "${sanitizeSafeText(params.styleId, 64)}"`);
  }
  const resolvedStyle = style ?? index.dataset.styles[0];
  if (!resolvedStyle) {
    throw new Error('No styles loaded in design index');
  }

  const paletteId = params.paletteId ?? resolvedStyle.defaults.paletteId;
  const basePalette = index.palettesById.get(paletteId);
  if (!basePalette) {
    throw new Error(`Unknown palette "${sanitizeSafeText(paletteId, 64)}"`);
  }
  const palette = mergePaletteOverrides(basePalette, params.paletteOverrides);

  const fontId = params.fontPairId ?? resolvedStyle.defaults.fontId;
  const font = index.fontsById.get(fontId) ?? index.dataset.fonts[0];

  const geo = normalizeGeometry({
    ...resolvedStyle.defaults.geometry,
    gap: params.gap ?? resolvedStyle.defaults.geometry.gap,
    radius: params.radius ?? resolvedStyle.defaults.geometry.radius,
    shadow: params.shadow ?? resolvedStyle.defaults.geometry.shadow,
  });
  const cols = clampFiniteInt(params.columns, 2, 6, 4);
  const motion: MotionLevel = params.motion ?? 'expressive';
  const shadowValue = computeShadow(geo.shadow, palette.accent, palette.border);

  const cardTokenClasses = [
    'bg-[var(--surface)]',
    'text-[var(--text)]',
    'border-[length:var(--border-w)]',
    'border-[var(--border)]',
    'rounded-[var(--radius)]',
    'p-6',
    'shadow-[var(--shadow)]',
  ].join(' ');

  const layout_blueprint = params.cards.slice(0, 24).map((c, idx) => {
    const defaultSpan = BENTO_SPAN_MAP.get(c.type) ?? 'col-span-1 row-span-1';
    const customCol = c.colSpan !== undefined ? `md:col-span-${clampFiniteInt(c.colSpan, 1, cols, 1)}` : null;
    const customRow = c.rowSpan !== undefined ? `row-span-${clampFiniteInt(c.rowSpan, 1, 4, 1)}` : null;
    const span = customCol || customRow
      ? `col-span-1 ${customCol ?? 'md:col-span-1'} ${customRow ?? 'row-span-1'}`
      : defaultSpan;
    return {
      index: idx + 1,
      title: sanitizeSafeText(c.title, 120),
      type: c.type,
      module_kind: c.moduleKind ?? 'custom',
      upgrade_hint: sanitizeSafeText(c.upgradeHint ?? '', 240) || undefined,
      tailwind_classes: `${cardTokenClasses} ${span}`,
      inline_tokens: {
        backgroundColor: palette.surface,
        borderColor: palette.border,
        borderWidth: `${geo.borderWidth}px`,
        borderRadius: `${geo.radius}px`,
        color: palette.text,
        accentColor: palette.accent,
        boxShadow: shadowValue,
      },
      description: sanitizeSafeText(c.description ?? '', 300),
    };
  });

  return {
    title: sanitizeSafeText(params.title ?? 'Features Overview', 120) || 'Features Overview',
    style: { id: resolvedStyle.id, name: resolvedStyle.name },
    palette: {
      id: palette.id,
      name: palette.name,
      bg: palette.bg,
      surface: palette.surface,
      border: palette.border,
      accent: palette.accent,
      accent2: palette.accent2,
      text: palette.text,
    },
    font: font ? { id: font.id, name: font.name, heading: font.heading, body: font.body } : undefined,
    motion,
    columns: cols,
    grid_container_class: `grid grid-cols-1 md:grid-cols-${cols} gap-[${geo.gap}px] max-w-6xl mx-auto p-4 auto-rows-[160px] bg-[var(--bg)]`,
    css_variables: {
      '--bg': palette.bg,
      '--surface': palette.surface,
      '--border': palette.border,
      '--border-w': `${geo.borderWidth}px`,
      '--radius': `${geo.radius}px`,
      '--gap': `${geo.gap}px`,
      '--text': palette.text,
      '--accent': palette.accent,
      '--accent2': palette.accent2,
      '--shadow': shadowValue,
    },
    total_cells: layout_blueprint.length,
    layout_blueprint,
    modular_philosophy:
      'This Bento grid is a starting scaffold—freely change column counts, card spans, inner interactive widgets (charts, tabs, drawers), accent colors, or motion effects.',
    suggested_upgrades: [
      'Upgrade hero or tall cells with interactive state (live filter tabs, expandable drawer, or chart hover tooltips).',
      'Mix any Style Archetype or custom paletteOverrides with this Bento grid (e.g. Glassmorphism or Brutalist Bento).',
      'Pair cells with DesignList Motion Playbook hooks (spotlight hover, stagger entrance, or view-transition morph).',
    ],
  };
}
