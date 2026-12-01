import { z } from 'zod';

export const SafeIdSchema = z
  .string()
  .regex(/^[a-z0-9-]+$/, 'ID must match ^[a-z0-9-]+$');

export const HexColorSchema = z
  .string()
  .regex(/^#[0-9A-Fa-f]{6}$/, 'Must be a 6-digit hex color (#RRGGBB)');

export const CssColorSchema = z
  .string()
  .regex(
    /^(#[0-9A-Fa-f]{6}|rgba?\(\s*\d+\s*,\s*\d+\s*,\s*\d+(\s*,\s*(0|1|0?\.\d+))?\s*\))$/,
    'Must be #RRGGBB or rgb()/rgba()'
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
  .min(1);

export const CatalogEntrySchema = z.object({
  id: z.string().regex(/^[0-9]{2}$/, 'Catalog ID must be 2 digits'),
  slug: SafeIdSchema,
  name: z.string().min(1),
  family: StyleFamilySchema,
  tagline: z.string().min(1),
  palette: z.array(HexColorSchema).min(3),
  typefaces: TypefaceListSchema,
  best_for: z.string().min(1),
  file: z.string().regex(/^styles\/[0-9]{2}-[a-z0-9-]+\.json$/),
});

export const CatalogSchema = z.array(CatalogEntrySchema).min(1);

export const StyleJsonSchema = z.object({
  id: z.string().regex(/^[0-9]{2}$/),
  slug: SafeIdSchema,
  name: z.string().min(1),
  family: StyleFamilySchema,
  tagline: z.string().min(1),
  what_it_means: z.string().min(10),
  signature_moves: z.array(z.string().min(1)).min(3),
  palette: z.array(HexColorSchema).min(3),
  typefaces: TypefaceListSchema,
  best_for: z.string().min(1),
  prompt_template: z
    .string()
    .min(20)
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

export const AccessibilityRubricSchema = z.object({
  id: z.literal('accessibility-review'),
  name: z.string().min(1),
  role: z.string().min(1),
  description: z.string().min(1),
  checklist: z.object({
    perceivable: z.array(z.string().min(1)).min(1),
    operable: z.array(z.string().min(1)).min(1),
    understandable_and_robust: z.array(z.string().min(1)).min(1),
  }),
  severity_ladder: z.object({
    critical: z.string().min(1),
    major: z.string().min(1),
    minor: z.string().min(1),
  }),
});

export const BentoBoardRubricSchema = z.object({
  id: z.literal('bento-board-ui'),
  name: z.string().min(1),
  role: z.string().min(1),
  description: z.string().min(1),
  core_rules: z.object({
    grid_foundation: z.array(z.string().min(1)).min(1),
    asymmetry_and_hierarchy: z.record(z.string(), z.string().min(1)),
    self_contained_compartments: z.array(z.string().min(1)).min(1),
    surface_contrast: z.record(z.string(), z.string().min(1)),
  }),
  deliverables: z.array(z.string().min(1)).min(1),
});

export const BetterInterfaceRubricSchema = z.object({
  id: z.literal('better-interface'),
  name: z.string().min(1),
  author: z.string().min(1),
  role: z.string().min(1),
  description: z.string().min(1),
  evaluation_dimensions: z.object({
    layout_and_edges: z.array(z.string().min(1)).min(1),
    typography_and_hierarchy: z.array(z.string().min(1)).min(1),
    controls_and_affordances: z.array(z.string().min(1)).min(1),
    spacing_and_system_tokens: z.array(z.string().min(1)).min(1),
  }),
  severity_ladder: z.object({
    blocking: z.string().min(1),
    important: z.string().min(1),
    polish: z.string().min(1),
  }),
});

export const AnimationRubricSchema = z.object({
  id: z.literal('find-animation-opportunities'),
  name: z.string().min(1),
  author: z.string().min(1),
  role: z.string().min(1),
  description: z.string().min(1),
  hard_rules: z.array(z.string().min(1)).min(1),
  four_question_gate: z.object({
    gate_1_frequency: z.record(z.string(), z.string().min(1)),
    gate_2_purpose: z.array(z.string().min(1)).min(1),
    gate_3_speed_budgets: z.record(z.string(), z.string().min(1)),
    gate_4_function: z.string().min(1),
  }),
  deliverables: z.array(z.string().min(1)).min(1),
});

export const RubricJsonSchema = z.discriminatedUnion('id', [
  AccessibilityRubricSchema,
  BentoBoardRubricSchema,
  BetterInterfaceRubricSchema,
  AnimationRubricSchema,
]);

export const GeometrySchema = z.object({
  radius: z.number().min(0).max(999),
  gap: z.number().min(0).max(64),
  borderWidth: z.number().min(0).max(16),
  shadow: z.enum(['none', 'soft', 'hard', 'glow']),
  blur: z.number().min(0).max(64),
});

export const MotionSchema = z.enum(['none', 'subtle', 'expressive']);

export const StyleDefSchema = z.object({
  id: SafeIdSchema,
  name: z.string().min(1),
  category: z.string().min(1),
  tagline: z.string().min(1),
  defaults: z.object({
    paletteId: SafeIdSchema,
    fontId: SafeIdSchema,
    geometry: GeometrySchema,
  }),
  rules: z.array(z.string().min(1)).min(1),
  bestFor: z.array(z.string().min(1)).min(1),
  variant: SafeIdSchema,
  isCustom: z.boolean().optional(),
  customCss: z.string().optional(),
});

export const PaletteSchema = z.object({
  id: SafeIdSchema,
  name: z.string().min(1),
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

export const FontPairMetaSchema = z.object({
  id: SafeIdSchema,
  name: z.string().min(1),
  heading: z.string().min(1),
  body: z.string().min(1),
  mono: z.string().min(1).optional(),
  headingWeight: z.number().int().min(100).max(900),
  bodyWeight: z.number().int().min(100).max(900),
  tracking: z.string().min(1),
});

export const BlueprintSchema = z.object({
  id: SafeIdSchema,
  name: z.string().min(1),
  group: z.enum([
    'Product UI',
    'Presentation & Story',
    'Marketing',
    'Industry Homepages',
  ]),
  tagline: z.string().min(1),
  deliverable: z.string().min(1),
  interactive: z.boolean(),
  defaults: z.object({
    palette: z
      .object({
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
  defaultDirection: z.string().min(1),
  unique: z.object({
    required: z.string().min(1),
    contentPrep: z.string().optional(),
    layout: z.string().optional(),
    extras: z.string().optional(),
    acceptance: z.array(z.string().min(1)).min(1),
  }),
  blocks: z.array(z.enum(['A', 'B', 'C', 'D', 'E'])).min(1),
  placeholders: z
    .array(z.enum(['PROJECT', 'AUDIENCE', 'APPROVED_CONTENT', 'BRAND_RULES']))
    .min(1),
  renderer: z.string().min(1),
});

export type CatalogEntry = z.infer<typeof CatalogEntrySchema>;
export type StyleJson = z.infer<typeof StyleJsonSchema>;
export type RubricJson = z.infer<typeof RubricJsonSchema>;
