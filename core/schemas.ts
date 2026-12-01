import { z } from 'zod';

const FORBIDDEN_PROTO_KEYS = new Set([
  '__proto__',
  'constructor',
  'prototype',
  'tostring',
  'valueof',
  'hasownproperty',
]);

export function isSafeKey(value: string): boolean {
  return !FORBIDDEN_PROTO_KEYS.has(value.trim().toLowerCase());
}

export const SafeIdSchema = z
  .string()
  .min(1)
  .max(64)
  .regex(/^[a-z0-9-]+$/, 'ID must match ^[a-z0-9-]+$')
  .refine(isSafeKey, 'Reserved identifier is not allowed');

export const SafeRecordKeySchema = z
  .string()
  .min(1)
  .max(64)
  .refine(isSafeKey, 'Reserved property key is not allowed');

export const HexColorSchema = z
  .string()
  .regex(/^#[0-9A-Fa-f]{6}$/, 'Must be a 6-digit hex color (#RRGGBB)');

export const CssColorSchema = z
  .string()
  .max(64)
  .refine((val) => {
    if (/^#[0-9A-Fa-f]{6}$/.test(val)) return true;
    const m = val.match(
      /^rgba?\(\s*(\d{1,3})\s*,\s*(\d{1,3})\s*,\s*(\d{1,3})(?:\s*,\s*(0|1|0?\.\d{1,4}))?\s*\)$/
    );
    if (!m) return false;
    return Number(m[1]) <= 255 && Number(m[2]) <= 255 && Number(m[3]) <= 255;
  }, 'Must be #RRGGBB or valid rgb()/rgba()');

const SAFE_CSS_FONT_RE = /^[^;{}<>\\\r\n]+$/;
const UNSAFE_CSS_TOKEN_RE = /(url\s*\(|@import|expression\s*\(|javascript:|vbscript:)/i;

export const FontStackSchema = z
  .string()
  .min(1)
  .max(160)
  .refine(
    (v) => SAFE_CSS_FONT_RE.test(v) && !UNSAFE_CSS_TOKEN_RE.test(v),
    'Unsafe font-family value'
  );

export const StyleFamilySchema = z.enum([
  'Clean & Structured',
  'Soft & Tactile',
  'Bold & Expressive',
  'Retro & Digital',
  'Artful & Heritage',
]);

const SPACED_PREFIX_RE = /^([A-Z]\s){3,}/;
const MARKDOWN_LEAK_RE = /(S I G N A T U R E|P A L E T T E|T Y P E F A C E S|B E S T F O R|\*\*`)/;

export const TypefaceListSchema = z
  .array(
    z
      .string()
      .min(1)
      .max(60, 'Typeface name unexpectedly long (possible parse leak)')
      .refine((v) => !MARKDOWN_LEAK_RE.test(v), 'Contains leaked markdown headings')
  )
  .min(1)
  .max(20);

export const CatalogEntrySchema = z.strictObject({
  id: z.string().regex(/^[0-9]{2}$/, 'Catalog ID must be 2 digits'),
  slug: SafeIdSchema,
  name: z.string().min(1).max(120),
  family: StyleFamilySchema,
  tagline: z.string().min(1).max(240),
  palette: z.array(HexColorSchema).min(3).max(12),
  typefaces: TypefaceListSchema,
  best_for: z.string().min(1).max(300),
  file: z.string().regex(/^styles\/[0-9]{2}-[a-z0-9-]+\.json$/),
});

export const CatalogSchema = z.array(CatalogEntrySchema).min(1).max(200);

export const StyleJsonSchema = z.strictObject({
  id: z.string().regex(/^[0-9]{2}$/),
  slug: SafeIdSchema,
  name: z.string().min(1).max(120),
  family: StyleFamilySchema,
  tagline: z.string().min(1).max(240),
  what_it_means: z.string().min(10).max(2000),
  signature_moves: z.array(z.string().min(1).max(300)).min(3).max(20),
  palette: z.array(HexColorSchema).min(3).max(12),
  typefaces: TypefaceListSchema,
  best_for: z.string().min(1).max(300),
  prompt_template: z
    .string()
    .min(20)
    .max(4000)
    .refine(
      (v) => !SPACED_PREFIX_RE.test(v),
      'prompt_template contains spaced-letter header junk'
    ),
});

export const RubricIdSchema = z.enum([
  'accessibility-review',
  'bento-board-ui',
  'better-interface',
  'find-animation-opportunities',
]);

export const AccessibilityRubricSchema = z.strictObject({
  id: z.literal('accessibility-review'),
  name: z.string().min(1).max(120),
  role: z.string().min(1).max(120),
  description: z.string().min(1).max(1000),
  checklist: z.strictObject({
    perceivable: z.array(z.string().min(1).max(400)).min(1).max(20),
    operable: z.array(z.string().min(1).max(400)).min(1).max(20),
    understandable_and_robust: z.array(z.string().min(1).max(400)).min(1).max(20),
  }),
  severity_ladder: z.strictObject({
    critical: z.string().min(1).max(400),
    major: z.string().min(1).max(400),
    minor: z.string().min(1).max(400),
  }),
});

export const BentoBoardRubricSchema = z.strictObject({
  id: z.literal('bento-board-ui'),
  name: z.string().min(1).max(120),
  role: z.string().min(1).max(120),
  description: z.string().min(1).max(1000),
  core_rules: z.strictObject({
    grid_foundation: z.array(z.string().min(1).max(400)).min(1).max(20),
    asymmetry_and_hierarchy: z.record(SafeRecordKeySchema, z.string().min(1).max(400)),
    self_contained_compartments: z.array(z.string().min(1).max(400)).min(1).max(20),
    surface_contrast: z.record(SafeRecordKeySchema, z.string().min(1).max(400)),
  }),
  deliverables: z.array(z.string().min(1).max(400)).min(1).max(20),
});

export const BetterInterfaceRubricSchema = z.strictObject({
  id: z.literal('better-interface'),
  name: z.string().min(1).max(120),
  author: z.string().min(1).max(120),
  role: z.string().min(1).max(120),
  description: z.string().min(1).max(1000),
  evaluation_dimensions: z.strictObject({
    layout_and_edges: z.array(z.string().min(1).max(400)).min(1).max(20),
    typography_and_hierarchy: z.array(z.string().min(1).max(400)).min(1).max(20),
    controls_and_affordances: z.array(z.string().min(1).max(400)).min(1).max(20),
    spacing_and_system_tokens: z.array(z.string().min(1).max(400)).min(1).max(20),
  }),
  severity_ladder: z.strictObject({
    blocking: z.string().min(1).max(400),
    important: z.string().min(1).max(400),
    polish: z.string().min(1).max(400),
  }),
});

export const AnimationRubricSchema = z.strictObject({
  id: z.literal('find-animation-opportunities'),
  name: z.string().min(1).max(120),
  author: z.string().min(1).max(120),
  role: z.string().min(1).max(120),
  description: z.string().min(1).max(1000),
  hard_rules: z.array(z.string().min(1).max(400)).min(1).max(20),
  four_question_gate: z.strictObject({
    gate_1_frequency: z.record(SafeRecordKeySchema, z.string().min(1).max(400)),
    gate_2_purpose: z.array(z.string().min(1).max(400)).min(1).max(20),
    gate_3_speed_budgets: z.record(SafeRecordKeySchema, z.string().min(1).max(400)),
    gate_4_function: z.string().min(1).max(400),
  }),
  deliverables: z.array(z.string().min(1).max(400)).min(1).max(20),
});

export const RubricJsonSchema = z.discriminatedUnion('id', [
  AccessibilityRubricSchema,
  BentoBoardRubricSchema,
  BetterInterfaceRubricSchema,
  AnimationRubricSchema,
]);

export const GeometrySchema = z.strictObject({
  radius: z.number().finite().min(0).max(999),
  gap: z.number().finite().min(0).max(64),
  borderWidth: z.number().finite().min(0).max(16),
  shadow: z.enum(['none', 'soft', 'hard', 'glow']),
  blur: z.number().finite().min(0).max(64),
});

export const MotionSchema = z.enum(['none', 'subtle', 'expressive']);

export const PaletteOverridesSchema = z
  .strictObject({
    bg: HexColorSchema,
    surface: HexColorSchema,
    surface2: HexColorSchema,
    text: HexColorSchema,
    muted: HexColorSchema,
    accent: HexColorSchema,
    accent2: HexColorSchema,
    border: HexColorSchema,
  })
  .partial();

export const FontOverridesSchema = z
  .strictObject({
    headingWeight: z.number().int().min(100).max(900),
    bodyWeight: z.number().int().min(100).max(900),
    tracking: z
      .string()
      .max(24)
      .regex(/^-?\d+(\.\d+)?(em|rem|px)$/, 'Invalid CSS tracking value'),
  })
  .partial();

export const ThemeSchema = z.strictObject({
  styleId: SafeIdSchema,
  paletteId: SafeIdSchema,
  fontId: SafeIdSchema,
  geometry: z.strictObject({
    radius: z.number().finite().min(0).max(64),
    gap: z.number().finite().min(0).max(64),
    borderWidth: z.number().finite().min(0).max(16),
    shadow: z.enum(['none', 'soft', 'hard', 'glow']),
    blur: z.number().finite().min(0).max(64),
  }),
  motion: MotionSchema,
  locks: z.strictObject({
    style: z.boolean(),
    palette: z.boolean(),
    font: z.boolean(),
    geometry: z.boolean(),
  }),
  paletteOverrides: PaletteOverridesSchema.optional(),
  fontOverrides: FontOverridesSchema.optional(),
});

export const StyleDefSchema = z.strictObject({
  id: SafeIdSchema,
  name: z.string().trim().min(1).max(120),
  category: z.string().trim().min(1).max(80),
  tagline: z.string().trim().min(1).max(240),
  defaults: z.strictObject({
    paletteId: SafeIdSchema,
    fontId: SafeIdSchema,
    geometry: GeometrySchema,
  }),
  rules: z.array(z.string().trim().min(1).max(300)).min(1).max(20),
  bestFor: z.array(z.string().trim().min(1).max(120)).min(1).max(20),
  variant: SafeIdSchema,
  isCustom: z.boolean().optional(),
  customCss: z.string().max(4096).optional(),
});

export const PaletteSchema = z.strictObject({
  id: SafeIdSchema,
  name: z.string().min(1).max(80),
  bg: HexColorSchema,
  surface: HexColorSchema,
  surface2: HexColorSchema,
  text: HexColorSchema,
  muted: HexColorSchema,
  accent: HexColorSchema,
  accent2: HexColorSchema,
  success: HexColorSchema,
  danger: HexColorSchema,
  border: HexColorSchema,
});

export const FontPairMetaSchema = z.strictObject({
  id: SafeIdSchema,
  name: z.string().min(1).max(80),
  heading: FontStackSchema,
  body: FontStackSchema,
  mono: FontStackSchema.optional(),
  headingWeight: z.number().int().min(100).max(900),
  bodyWeight: z.number().int().min(100).max(900),
  tracking: z
    .string()
    .max(24)
    .regex(/^-?\d+(\.\d+)?(em|rem|px)$/, 'Invalid CSS tracking value'),
});

export const BlueprintSchema = z.strictObject({
  id: SafeIdSchema,
  name: z.string().min(1).max(120),
  group: z.enum([
    'Product UI',
    'Presentation & Story',
    'Marketing',
    'Industry Homepages',
  ]),
  tagline: z.string().min(1).max(240),
  deliverable: z.string().min(1).max(240),
  interactive: z.boolean(),
  defaults: z.strictObject({
    palette: z
      .strictObject({
        bg: CssColorSchema,
        surface: CssColorSchema,
        surface2: CssColorSchema,
        text: CssColorSchema,
        muted: CssColorSchema,
        accent: CssColorSchema,
        accent2: CssColorSchema,
        success: CssColorSchema,
        danger: CssColorSchema,
        border: CssColorSchema,
      })
      .partial(),
    fontId: SafeIdSchema,
    geometry: GeometrySchema,
    motion: MotionSchema,
  }),
  defaultDirection: z.string().min(1).max(1000),
  unique: z.strictObject({
    required: z.string().min(1).max(4000),
    contentPrep: z.string().max(2000).optional(),
    layout: z.string().max(2000).optional(),
    extras: z.string().max(2000).optional(),
    acceptance: z.array(z.string().min(1).max(500)).min(1).max(20),
  }),
  blocks: z.array(z.enum(['A', 'B', 'C', 'D', 'E'])).min(1).max(10),
  placeholders: z
    .array(z.enum(['PROJECT', 'AUDIENCE', 'APPROVED_CONTENT', 'BRAND_RULES']))
    .min(1)
    .max(10),
  renderer: z.string().min(1).max(80),
});

export type CatalogEntry = z.infer<typeof CatalogEntrySchema>;
export type StyleJson = z.infer<typeof StyleJsonSchema>;
export type RubricJson = z.infer<typeof RubricJsonSchema>;
