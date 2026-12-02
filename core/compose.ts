import {
  BLOCK_A_CONTENT_INTEGRITY,
  BLOCK_B_IMPLEMENTATION_REVIEW,
  BLOCK_C_REFERENCE_RECONSTRUCTION,
  BLOCK_D_INTERACTION_SPEC,
  BLOCK_E_VISUAL_COMPARISON_DELIVERY,
  BLOCK_F_CREATIVE_EXECUTION_PROTOCOL,
} from './promptBlocks.js';
import { searchStyles, suggestFontPairings } from './search.js';
import type {
  Blueprint,
  BlueprintInputs,
  DesignIndex,
  EnrichedStyle,
  FontOverrides,
  FontPairMeta,
  Geometry,
  MotionLevel,
  Palette,
  PaletteOverrides,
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

function normalizeGeometry(geo: Geometry): Geometry {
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

export function applyPaletteOverrides(base: Palette, overrides?: PaletteOverrides): Palette {
  if (!overrides) return base;
  const next: Palette = { ...base };
  const keys = ['bg', 'surface', 'surface2', 'text', 'muted', 'accent', 'accent2', 'border'] as const;
  let changed = false;
  for (const key of keys) {
    const val = overrides[key];
    if (typeof val === 'string' && SAFE_HEX_RE.test(val.trim())) {
      next[key] = val.trim();
      changed = true;
    }
  }
  if (changed && !next.name.endsWith('(Custom)')) {
    next.name = `${next.name} (Custom)`;
  }
  return next;
}

const SAFE_TRACKING_RE = /^-?\d+(\.\d+)?(em|rem|px)$/;

export function applyFontOverrides(base: FontPairMeta, overrides?: FontOverrides): FontPairMeta {
  if (!overrides) return base;
  return {
    ...base,
    headingWeight:
      overrides.headingWeight !== undefined
        ? clampFiniteInt(overrides.headingWeight, 100, 900, base.headingWeight)
        : base.headingWeight,
    bodyWeight:
      overrides.bodyWeight !== undefined
        ? clampFiniteInt(overrides.bodyWeight, 100, 900, base.bodyWeight)
        : base.bodyWeight,
    tracking:
      typeof overrides.tracking === 'string' && SAFE_TRACKING_RE.test(overrides.tracking.trim())
        ? overrides.tracking.trim()
        : base.tracking,
  };
}

export function applyGeometryOverrides(base: Geometry, overrides?: Partial<Geometry>): Geometry {
  if (!overrides) return normalizeGeometry(base);
  return normalizeGeometry({
    ...base,
    ...overrides,
  });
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

export type StudioQueryParams = {
  styleId: string;
  paletteId: string;
  fontId: string;
  radius: number;
  motion: MotionLevel;
  blueprintId?: string | null;
  paletteOverrides?: PaletteOverrides;
  fontOverrides?: FontOverrides;
  shadow?: ShadowStyle;
  blur?: number;
  gap?: number;
  borderWidth?: number;
  bentoColumns?: number;
  bentoUpgrades?: string[];
};

const PALETTE_OVERRIDE_KEYS = [
  'bg',
  'surface',
  'surface2',
  'text',
  'muted',
  'accent',
  'accent2',
  'border',
] as const;

export function serializeStudioQuery(params: StudioQueryParams): string {
  const sp = new URLSearchParams();
  sp.set('s', params.styleId);
  sp.set('p', params.paletteId);
  sp.set('f', params.fontId);
  sp.set('r', String(clampFiniteInt(params.radius, 0, 999, 16)));
  sp.set('m', params.motion);
  if (params.blueprintId) {
    sp.set('b', params.blueprintId);
  }
  if (params.paletteOverrides) {
    const pairs: string[] = [];
    for (const k of PALETTE_OVERRIDE_KEYS) {
      const hex = params.paletteOverrides[k];
      if (typeof hex === 'string' && SAFE_HEX_RE.test(hex.trim())) {
        pairs.push(`${k}:${hex.trim().slice(1).toLowerCase()}`);
      }
    }
    if (pairs.length > 0) {
      sp.set('po', pairs.join(','));
    }
  }
  if (params.fontOverrides) {
    if (params.fontOverrides.headingWeight !== undefined) {
      sp.set('hw', String(clampFiniteInt(params.fontOverrides.headingWeight, 100, 900, 700)));
    }
    if (params.fontOverrides.bodyWeight !== undefined) {
      sp.set('bw', String(clampFiniteInt(params.fontOverrides.bodyWeight, 100, 900, 400)));
    }
    if (
      typeof params.fontOverrides.tracking === 'string' &&
      SAFE_TRACKING_RE.test(params.fontOverrides.tracking.trim())
    ) {
      sp.set('tr', params.fontOverrides.tracking.trim());
    }
  }
  if (params.shadow) {
    sp.set('sh', params.shadow);
  }
  if (params.blur !== undefined) {
    sp.set('bl', String(clampFiniteInt(params.blur, 0, 64, 0)));
  }
  if (params.gap !== undefined) {
    sp.set('gp', String(clampFiniteInt(params.gap, 0, 64, 16)));
  }
  if (params.borderWidth !== undefined) {
    sp.set('bdw', String(clampFiniteInt(params.borderWidth, 0, 16, 1)));
  }
  if (params.bentoColumns !== undefined && params.bentoColumns >= 2 && params.bentoColumns <= 6) {
    sp.set('bc', String(clampFiniteInt(params.bentoColumns, 2, 6, 4)));
  }
  if (params.bentoUpgrades && params.bentoUpgrades.length > 0) {
    const safeUpg = params.bentoUpgrades
      .map((u) => u.trim().toLowerCase())
      .filter((u) => /^[a-z0-9-]+$/.test(u))
      .slice(0, 8);
    if (safeUpg.length > 0) {
      sp.set('bu', safeUpg.join(','));
    }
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
    (parsed.hostname === 'localhost' || parsed.hostname === '127.0.0.1' || parsed.hostname === '[::1]');
  if (parsed.protocol !== 'https:' && !isLocalHttp) {
    return DEFAULT_STUDIO_BASE_URL;
  }
  const cleanPath = parsed.pathname.endsWith('/') ? parsed.pathname : `${parsed.pathname}/`;
  return `${parsed.origin}${cleanPath}`;
}

export function buildStudioUrl(
  params: StudioQueryParams,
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
  opts: { reference?: boolean; upgrades?: string[]; customInstructions?: string } = {}
): string {
  const project = sanitizeSafeText(inputs.PROJECT ?? '', 120) || '[PROJECT]';
  const audience = sanitizeSafeText(inputs.AUDIENCE ?? '', 160) || '[AUDIENCE]';
  const approvedContent = sanitizeSafeText(inputs.APPROVED_CONTENT ?? '', 400) || '[APPROVED_CONTENT]';
  const brandRules = sanitizeSafeText(inputs.BRAND_RULES ?? '', 400) || '[BRAND_RULES]';

  const direction = resolved ? themeToDirection(resolved) : bp.defaultDirection;

  const blockA = BLOCK_A_CONTENT_INTEGRITY.split('[APPROVED_CONTENT]').join(approvedContent);
  const blockC = BLOCK_C_REFERENCE_RECONSTRUCTION.split('{name}').join(bp.name);

  const safeUpgrades = (opts.upgrades ?? [])
    .map((u) => sanitizeSafeText(u, 200))
    .filter(Boolean);
  const safeCustomNotes = opts.customInstructions ? sanitizeSafeText(opts.customInstructions, 600) : '';

  const modularNote =
    'Treat every style rule, color token, motion role, and layout structure below as a **modular starting recipe (not compulsory)**. Freely customize colors, add or remove Bento tiles/columns, blend cross-style components, or add upgraded interactive capabilities that best serve the product.';

  const upgradeLines = [
    ...safeUpgrades,
    ...(safeCustomNotes ? [safeCustomNotes] : []),
  ];

  const parts = [
    `Create ${bp.deliverable} for ${project} and ${audience}. Starting blueprint: ${bp.name}.`,
    section('Modular composition & upgrade freedom', modularNote),
    section('Recommended content and structure (customizable)', bp.unique.required),
    blockA,
    section(
      'Baseline design direction (remix freely)',
      `Start from ${brandRules} and the selected token system below. ${direction} Keep contrast accessible while adapting spacing, colors, and component layout freely to upgrade UX.`
    ),
    upgradeLines.length > 0 ? section('Requested modular upgrades', bullets(upgradeLines)) : null,
    bp.unique.contentPrep ? section('Content preparation', bp.unique.contentPrep) : null,
    bp.unique.layout ? section('Layout and behavior', bp.unique.layout) : null,
    section('Task-specific acceptance check', bullets(bp.unique.acceptance)),
    bp.unique.extras ? bp.unique.extras : null,
    bp.interactive ? BLOCK_D_INTERACTION_SPEC : null,
    BLOCK_B_IMPLEMENTATION_REVIEW,
    BLOCK_F_CREATIVE_EXECUTION_PROTOCOL,
    opts.reference ? blockC : null,
    opts.reference ? BLOCK_E_VISUAL_COMPARISON_DELIVERY : null,
  ];

  return parts.filter(Boolean).join('\n\n');
}

export function generateStylePrompt(
  resolved: ResolvedTokens,
  pageType = 'landing page and dashboard',
  opts: { upgrades?: string[]; customInstructions?: string } = {}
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

  const safeUpgrades = (opts.upgrades ?? [])
    .map((u) => sanitizeSafeText(u, 200))
    .filter(Boolean);
  const safeNotes = opts.customInstructions ? sanitizeSafeText(opts.customInstructions, 600) : '';
  const upgradeBlock = [
    ...safeUpgrades,
    ...(safeNotes ? [safeNotes] : []),
  ];

  return [
    `Design a ${safePageType} starting from the "${safeName}" modular aesthetic (customize and upgrade freely—presets are non-compulsory).`,
    `Colors: background ${palette.bg}, surface ${palette.surface}, text ${palette.text}, accent ${palette.accent}, secondary ${palette.accent2}.`,
    `Typography: headings in ${font.heading} (weight ${font.headingWeight}), body in ${font.body} (weight ${font.bodyWeight}); heading tracking ${font.tracking}.`,
    `Shape: corner radius ${geo.radius}px, gap ${geo.gap}px, border ${geo.borderWidth}px, shadow style ${geo.shadow}, glass blur ${geo.blur}px.`,
    `Baseline moves (adapt as needed): ${rulesFormatted}.`,
    upgradeBlock.length > 0 ? `Modular upgrades to include: ${upgradeBlock.join('; ')}.` : null,
    `Keep spacing modular on an 8px rhythm, ensure WCAG AA contrast, and feel free to expand layout grids or swap tokens to improve UX.`,
  ]
    .filter(Boolean)
    .join('\n');
}

export type ComposeDesignSystemInput = {
  styleId: string;
  paletteId?: string;
  fontPairId?: string;
  blueprintId?: string;
  radius?: number;
  motion?: MotionLevel;
  paletteOverrides?: PaletteOverrides;
  geometryOverrides?: Partial<Geometry>;
  fontOverrides?: FontOverrides;
  upgrades?: string[];
  customInstructions?: string;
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
  const palette = applyPaletteOverrides(basePalette, input.paletteOverrides);

  const fontId = input.fontPairId ?? style.defaults.fontId;
  const baseFont = index.fontsById.get(fontId);
  if (!baseFont) {
    throw new Error(`Unknown fontPair "${sanitizeSafeText(fontId, 64)}"`);
  }
  const font = applyFontOverrides(baseFont, input.fontOverrides);

  const geometryWithOverrides = applyGeometryOverrides(style.defaults.geometry, input.geometryOverrides);
  const clampedRadius =
    input.radius !== undefined
      ? clampFiniteInt(input.radius, 0, 999, geometryWithOverrides.radius)
      : geometryWithOverrides.radius;

  const geometry: Geometry = normalizeGeometry({
    ...geometryWithOverrides,
    radius: clampedRadius,
  });
  const motion: MotionLevel = input.motion ?? blueprint?.defaults.motion ?? 'subtle';

  const resolved: ResolvedTokens = { style, palette, font, geometry, motion };

  const tokens = formatThemeJsonObj(resolved);
  const cssVariables = formatCssVariables(resolved);
  const tailwindConfig = formatTailwindConfig(resolved);
  const prompt = blueprint
    ? assembleBlueprintPrompt(blueprint, resolved, {}, {
        upgrades: input.upgrades,
        customInstructions: input.customInstructions,
      })
    : generateStylePrompt(resolved, 'landing page and dashboard', {
        upgrades: input.upgrades,
        customInstructions: input.customInstructions,
      });
  const studioUrl = buildStudioUrl(
    {
      styleId: style.id,
      paletteId: basePalette.id,
      fontId: baseFont.id,
      radius: geometry.radius,
      motion,
      blueprintId: blueprint?.id,
      paletteOverrides: input.paletteOverrides,
      fontOverrides: input.fontOverrides,
      shadow: input.geometryOverrides?.shadow,
      blur: input.geometryOverrides?.blur,
      gap: input.geometryOverrides?.gap,
      borderWidth: input.geometryOverrides?.borderWidth,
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
    modularFreedom: {
      nonCompulsory: true,
      appliedPaletteOverrides: input.paletteOverrides ?? null,
      appliedGeometryOverrides: input.geometryOverrides ?? null,
      appliedFontOverrides: input.fontOverrides ?? null,
      upgrades: (input.upgrades ?? []).map((u) => sanitizeSafeText(u, 200)).filter(Boolean),
    },
  };
}

export type BentoCardInput = {
  title: string;
  type: 'hero' | 'wide_metric' | 'tall_preview' | 'compact_badge';
  description?: string;
  colSpan?: number;
  rowSpan?: number;
  interactive?: boolean;
  badge?: string;
  motionHint?: string;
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
    columns?: number;
    rowHeight?: number;
    paletteOverrides?: PaletteOverrides;
    geometryOverrides?: Partial<Geometry>;
    upgrades?: string[];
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
  const palette = applyPaletteOverrides(basePalette, params.paletteOverrides);

  const geo = applyGeometryOverrides(resolvedStyle.defaults.geometry, params.geometryOverrides);
  const columns = clampFiniteInt(params.columns, 2, 6, 4);
  const rowHeight = clampFiniteInt(params.rowHeight, 100, 320, 160);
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
    const defaultCol = c.type === 'hero' || c.type === 'wide_metric' ? Math.min(2, columns) : 1;
    const defaultRow = c.type === 'hero' || c.type === 'tall_preview' ? 2 : 1;
    const customCol = c.colSpan !== undefined ? clampFiniteInt(c.colSpan, 1, columns, defaultCol) : null;
    const customRow = c.rowSpan !== undefined ? clampFiniteInt(c.rowSpan, 1, 4, defaultRow) : null;
    const span =
      customCol !== null || customRow !== null
        ? `col-span-1 md:col-span-${customCol ?? defaultCol} row-span-${customRow ?? defaultRow}`
        : defaultSpan;

    return {
      index: idx + 1,
      title: sanitizeSafeText(c.title, 120),
      type: c.type,
      tailwind_classes: `${cardTokenClasses} ${span}${c.interactive ? ' transition-transform duration-200 hover:-translate-y-1' : ''}`,
      inline_tokens: {
        backgroundColor: palette.surface,
        borderColor: palette.border,
        borderWidth: `${geo.borderWidth}px`,
        borderRadius: `${geo.radius}px`,
        color: palette.text,
        accentColor: palette.accent,
        boxShadow: shadowValue,
      },
      interactive: Boolean(c.interactive),
      badge: c.badge ? sanitizeSafeText(c.badge, 40) : undefined,
      motionHint: c.motionHint ? sanitizeSafeText(c.motionHint, 64) : undefined,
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
      text: palette.text,
    },
    columns,
    rowHeight,
    grid_container_class: `grid grid-cols-1 md:grid-cols-${columns} gap-[${geo.gap}px] max-w-6xl mx-auto p-4 auto-rows-[${rowHeight}px] bg-[var(--bg)]`,
    css_variables: {
      '--bg': palette.bg,
      '--surface': palette.surface,
      '--border': palette.border,
      '--border-w': `${geo.borderWidth}px`,
      '--radius': `${geo.radius}px`,
      '--gap': `${geo.gap}px`,
      '--text': palette.text,
      '--accent': palette.accent,
      '--shadow': shadowValue,
    },
    total_cells: layout_blueprint.length,
    upgrades: (params.upgrades ?? []).map((u) => sanitizeSafeText(u, 200)).filter(Boolean),
    modular_note: 'Bento columns, spans, colors, radius, and interactive cards are fully modular — override any property or add/remove tiles freely.',
    layout_blueprint,
  };
}

export function exploreCombinations(
  index: DesignIndex,
  params: {
    goal: string;
    motionMood?: 'subtle' | 'expressive' | 'buffering' | '3d' | 'clean';
    limit?: number;
    studioBaseUrl?: string;
  }
) {
  const safeGoal = sanitizeSafeText(params.goal, 200);
  const maxItems = clampFiniteInt(params.limit, 1, 6, 3);
  const searchOutcome = searchStyles(index, safeGoal, { limit: Math.max(maxItems, 3) });

  const matchedIds = searchOutcome.results.map((r) => r.id);
  const candidateStyles: EnrichedStyle[] = matchedIds
    .map((id) => resolveStyleEntry(index, id))
    .filter((s): s is EnrichedStyle => Boolean(s));

  // Fallback gracefully if search query is very open-ended
  if (candidateStyles.length === 0) {
    candidateStyles.push(...index.dataset.styles.slice(0, maxItems));
  }

  const goalTokens = safeGoal.toLowerCase().split(/\s+/).filter((t) => t.length > 2);
  const blueprints = index.dataset.blueprints;
  const matchedBlueprint =
    blueprints.find((bp) =>
      goalTokens.some((tok) => `${bp.id} ${bp.name} ${bp.tagline} ${bp.group}`.toLowerCase().includes(tok))
    ) ?? blueprints[0];

  const allMotions = index.dataset.motions?.effects ?? [];
  const moodKey = (params.motionMood ?? 'expressive').toLowerCase();
  const moodMotions = allMotions
    .filter((m) =>
      moodKey === 'buffering'
        ? m.category === 'Buffering'
        : moodKey === '3d'
          ? m.category === 'Hover & 3D'
          : m.slotAssignment != null
    )
    .slice(0, 6)
    .map((m) => ({ id: m.id, name: m.name, category: m.category, slotAssignment: m.slotAssignment }));

  const combinations = candidateStyles.slice(0, maxItems).map((style, idx) => {
    const palette =
      idx === 0
        ? index.palettesById.get(style.defaults.paletteId) ?? index.dataset.palettes[0]
        : index.dataset.palettes[(idx * 5) % index.dataset.palettes.length] ?? index.dataset.palettes[0];
    const fontRec = suggestFontPairings(index, style.id).primary[0] ?? index.dataset.fonts[0];
    const motionLevel: MotionLevel = params.motionMood === 'clean' ? 'subtle' : 'expressive';

    return {
      rank: idx + 1,
      style: { id: style.id, name: style.name, category: style.category, tagline: style.tagline },
      palette: { id: palette.id, name: palette.name, bg: palette.bg, surface: palette.surface, accent: palette.accent },
      font: { id: fontRec.id, name: fontRec.name },
      suggestedBlueprint: matchedBlueprint ? { id: matchedBlueprint.id, name: matchedBlueprint.name } : null,
      recommendedMotions: moodMotions.slice(0, 4),
      modularUpgradeIdeas: [
        `Remix accent color or surface tokens via paletteOverrides without leaving "${style.name}"`,
        style.id === 'bento-grid'
          ? 'Customize Bento grid columns (2-6), per-card colSpan/rowSpan, and add live telemetry or command-bar tiles'
          : `Blend Bento card modules or 3D hover states into ${style.name} layouts`,
        'Swap any of the 5 motion roles (cardHover, buttonClick, entrance, background, transition) or pair buffering loaders',
      ],
      studioUrl: buildStudioUrl(
        {
          styleId: style.id,
          paletteId: palette.id,
          fontId: fontRec.id,
          radius: style.defaults.geometry.radius,
          motion: motionLevel,
          blueprintId: matchedBlueprint?.id,
        },
        params.studioBaseUrl ?? DEFAULT_STUDIO_BASE_URL
      ),
      composeCallExample: {
        tool: 'compose_design_system',
        arguments: {
          styleId: style.id,
          paletteId: palette.id,
          fontPairId: fontRec.id,
          blueprintId: matchedBlueprint?.id,
          motion: motionLevel,
        },
      },
    };
  });

  return {
    goal: safeGoal,
    nonCompulsoryPolicy: 'Every returned style, palette, font, blueprint, and motion preset is a modular starting recipe. Customize any token, override colors/columns, or combine ideas across ranks.',
    combinations,
  };
}
