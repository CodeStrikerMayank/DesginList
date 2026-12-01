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
  switch (shadowType) {
    case 'none':
      return 'none';
    case 'soft':
      return '0 10px 25px -5px rgba(0, 0, 0, 0.25), 0 8px 10px -6px rgba(0, 0, 0, 0.2)';
    case 'hard':
      return `5px 5px 0px ${borderColor}`;
    case 'glow':
      return `0 0 25px ${accentColor}44, 0 0 50px ${accentColor}22`;
    default:
      return '0 8px 20px -4px rgba(0,0,0,0.2)';
  }
}

export function buildThemeVariables(resolved: ResolvedTokens): Record<string, string> {
  const { palette, font, geometry: geo } = resolved;
  const shadowValue = computeShadow(geo.shadow, palette.accent, palette.border);

  return {
    '--bg': palette.bg,
    '--surface': palette.surface,
    '--surface2': palette.surface2,
    '--text': palette.text,
    '--muted': palette.muted,
    '--accent': palette.accent,
    '--accent2': palette.accent2,
    '--success': palette.success,
    '--danger': palette.danger,
    '--border': palette.border,

    '--font-heading': font.heading,
    '--font-body': font.body,
    '--font-mono': font.mono || "'JetBrains Mono', monospace",
    '--heading-weight': font.headingWeight.toString(),
    '--body-weight': font.bodyWeight.toString(),
    '--tracking': font.tracking,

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
  const { palette, font, geometry: geo } = resolved;

  return `/** @type {import('tailwindcss').Config} */
module.exports = {
  theme: {
    extend: {
      colors: {
        bg: '${palette.bg}',
        surface: '${palette.surface}',
        surface2: '${palette.surface2}',
        text: '${palette.text}',
        muted: '${palette.muted}',
        accent: '${palette.accent}',
        accent2: '${palette.accent2}',
        border: '${palette.border}',
        success: '${palette.success}',
        danger: '${palette.danger}',
      },
      borderRadius: {
        theme: '${geo.radius}px',
      },
      fontFamily: {
        heading: [${font.heading}],
        body: [${font.body}],
      },
      letterSpacing: {
        heading: '${font.tracking}',
      },
    },
  },
};`;
}

export function formatThemeJsonObj(resolved: ResolvedTokens) {
  const { style, palette, font, geometry, motion } = resolved;
  return {
    style: {
      id: style.id,
      name: style.name,
      category: style.category,
      rules: style.rules,
    },
    palette,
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
  sp.set('r', String(params.radius));
  sp.set('m', params.motion);
  if (params.blueprintId) {
    sp.set('b', params.blueprintId);
  }
  return sp.toString();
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
  baseUrl = 'https://stylelab.pages.dev/'
): string {
  const normalizedBase = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`;
  const query = serializeStudioQuery(params);
  return `${normalizedBase}?${query}`;
}

export function themeToDirection(resolved: ResolvedTokens): string {
  const { palette, font, style, geometry: geo } = resolved;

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
    `Style archetype: ${style.name} (${style.tagline}). ` +
    `Palette "${palette.name}": background ${palette.bg}, surface ${palette.surface}, text ${palette.text}, ` +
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
  const project = inputs.PROJECT?.trim() || '[PROJECT]';
  const audience = inputs.AUDIENCE?.trim() || '[AUDIENCE]';
  const approvedContent = inputs.APPROVED_CONTENT?.trim() || '[APPROVED_CONTENT]';
  const brandRules = inputs.BRAND_RULES?.trim() || '[BRAND_RULES]';

  const direction = resolved ? themeToDirection(resolved) : bp.defaultDirection;

  const blockA = BLOCK_A_CONTENT_INTEGRITY.replace('[APPROVED_CONTENT]', approvedContent);
  const blockC = BLOCK_C_REFERENCE_RECONSTRUCTION.replace('{name}', bp.name);

  const parts = [
    `Create ${bp.deliverable} for ${project} and ${audience}. The task is: ${bp.name}.`,
    section('Required content and structure', bp.unique.required),
    blockA,
    section(
      'Design direction',
      `Use ${brandRules} and the design system already selected in the project. ${direction} Keep type, spacing and color roles consistent. Prioritize the task over decoration.`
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
  const { palette, font, style, geometry: geo } = resolved;

  const rulesFormatted =
    style.rules.length > 0
      ? style.rules.join('; ')
      : 'Maintain visual hierarchy, crisp contrast, and cohesive geometry.';

  return `Design a ${pageType} using the "${style.name}" design style.
Colors: background ${palette.bg}, surface ${palette.surface}, text ${palette.text}, accent ${palette.accent}, secondary ${palette.accent2}.
Typography: headings in ${font.heading} (weight ${font.headingWeight}), body in ${font.body} (weight ${font.bodyWeight}); heading tracking ${font.tracking}.
Shape: corner radius ${geo.radius}px, gap ${geo.gap}px, border ${geo.borderWidth}px, shadow style ${geo.shadow}, glass blur ${geo.blur}px.
Signature rules: ${rulesFormatted}.
Keep spacing on an 8px scale. Ensure WCAG AA contrast.`;
}

export type ComposeDesignSystemInput = {
  styleId: string;
  paletteId?: string;
  fontPairId?: string;
  blueprintId?: string;
  radius?: number;
  motion?: MotionLevel;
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
    throw new Error(`Unknown style "${input.styleId}"`);
  }

  const blueprint = input.blueprintId ? index.blueprintsById.get(input.blueprintId) : undefined;
  if (input.blueprintId && !blueprint) {
    throw new Error(`Unknown blueprint "${input.blueprintId}"`);
  }

  const paletteId = input.paletteId ?? style.defaults.paletteId;
  const palette = index.palettesById.get(paletteId);
  if (!palette) {
    throw new Error(`Unknown palette "${paletteId}"`);
  }

  const fontId = input.fontPairId ?? style.defaults.fontId;
  const font = index.fontsById.get(fontId);
  if (!font) {
    throw new Error(`Unknown fontPair "${fontId}"`);
  }

  const clampedRadius =
    input.radius !== undefined
      ? Math.min(Math.max(Math.round(input.radius), 0), 64)
      : style.defaults.geometry.radius;

  const geometry: Geometry = {
    ...style.defaults.geometry,
    radius: clampedRadius,
  };
  const motion: MotionLevel = input.motion ?? blueprint?.defaults.motion ?? 'subtle';

  const resolved: ResolvedTokens = { style, palette, font, geometry, motion };

  const tokens = formatThemeJsonObj(resolved);
  const cssVariables = formatCssVariables(resolved);
  const tailwindConfig = formatTailwindConfig(resolved);
  const prompt = blueprint
    ? assembleBlueprintPrompt(blueprint, resolved)
    : generateStylePrompt(resolved);
  const studioUrl = buildStudioUrl(
    {
      styleId: style.id,
      paletteId: palette.id,
      fontId: font.id,
      radius: geometry.radius,
      motion,
      blueprintId: blueprint?.id,
    },
    input.studioBaseUrl
  );

  return {
    tokens,
    cssVariables,
    tailwindConfig,
    prompt,
    stylePromptTemplate: style.prompt_template,
    studioUrl,
  };
}

export type BentoCardInput = {
  title: string;
  type: 'hero' | 'wide_metric' | 'tall_preview' | 'compact_badge';
  description?: string;
};

export function composeBentoBoard(
  index: DesignIndex,
  params: { title?: string; styleId?: string; paletteId?: string; cards: BentoCardInput[] }
) {
  const style = params.styleId
    ? resolveStyleEntry(index, params.styleId)
    : resolveStyleEntry(index, 'bento-grid');
  if (params.styleId && !style) {
    throw new Error(`Unknown style "${params.styleId}"`);
  }
  const resolvedStyle = style ?? index.dataset.styles[0];
  const paletteId = params.paletteId ?? resolvedStyle.defaults.paletteId;
  const palette = index.palettesById.get(paletteId);
  if (!palette) {
    throw new Error(`Unknown palette "${paletteId}"`);
  }

  const geo = resolvedStyle.defaults.geometry;
  const shadowValue = computeShadow(geo.shadow, palette.accent, palette.border);

  const spanMap: Record<BentoCardInput['type'], string> = {
    hero: 'col-span-1 md:col-span-2 row-span-2',
    wide_metric: 'col-span-1 md:col-span-2 row-span-1',
    tall_preview: 'col-span-1 row-span-2',
    compact_badge: 'col-span-1 row-span-1',
  };

  const cardTokenClasses = [
    'bg-[var(--surface)]',
    'text-[var(--text)]',
    'border-[length:var(--border-w)]',
    'border-[var(--border)]',
    'rounded-[var(--radius)]',
    'p-6',
    'shadow-[var(--shadow)]',
  ].join(' ');

  const layout_blueprint = params.cards.map((c, idx) => ({
    index: idx + 1,
    title: c.title,
    type: c.type,
    tailwind_classes: `${cardTokenClasses} ${spanMap[c.type]}`,
    inline_tokens: {
      backgroundColor: palette.surface,
      borderColor: palette.border,
      borderWidth: `${geo.borderWidth}px`,
      borderRadius: `${geo.radius}px`,
      color: palette.text,
      accentColor: palette.accent,
      boxShadow: shadowValue,
    },
    description: c.description ?? '',
  }));

  return {
    title: params.title ?? 'Features Overview',
    style: { id: resolvedStyle.id, name: resolvedStyle.name },
    palette: { id: palette.id, name: palette.name, bg: palette.bg, surface: palette.surface, border: palette.border, accent: palette.accent, text: palette.text },
    grid_container_class: `grid grid-cols-1 md:grid-cols-4 gap-[${geo.gap}px] max-w-6xl mx-auto p-4 auto-rows-[160px] bg-[var(--bg)]`,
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
    total_cells: params.cards.length,
    layout_blueprint,
  };
}
