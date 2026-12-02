import type { CatalogEntry, RubricJson, StyleJson } from './schemas.js';

export type Palette = {
  id: string;
  name: string;
  bg: string;
  surface: string;
  surface2: string;
  text: string;
  muted: string;
  accent: string;
  accent2: string;
  success: string;
  danger: string;
  border: string;
};

export type FontPairMeta = {
  id: string;
  name: string;
  heading: string;
  body: string;
  mono?: string;
  headingWeight: number;
  bodyWeight: number;
  tracking: string;
};

export type FontPair = FontPairMeta & {
  loader: () => Promise<unknown>;
};

export type ShadowStyle = 'none' | 'soft' | 'hard' | 'glow';
export type MotionLevel = 'none' | 'subtle' | 'expressive';

export type Geometry = {
  radius: number;
  gap: number;
  borderWidth: number;
  shadow: ShadowStyle;
  blur: number;
};

export type GeometryPreset = {
  id: string;
  name: string;
  description: string;
  geometry: Geometry;
};

export type StyleDef = {
  id: string;
  name: string;
  category: string;
  tagline: string;
  defaults: {
    paletteId: string;
    fontId: string;
    geometry: Geometry;
  };
  rules: string[];
  bestFor: string[];
  variant: string;
  isCustom?: boolean;
  customCss?: string;
};

export type PaletteOverrideKeys =
  | 'bg'
  | 'surface'
  | 'surface2'
  | 'text'
  | 'muted'
  | 'accent'
  | 'accent2'
  | 'border';

export type PaletteOverrides = Partial<Pick<Palette, PaletteOverrideKeys>>;

export type FontOverrides = {
  headingWeight?: number;
  bodyWeight?: number;
  tracking?: string;
};

export type Theme = {
  styleId: string;
  paletteId: string;
  fontId: string;
  geometry: Geometry;
  motion: MotionLevel;
  locks: {
    style: boolean;
    palette: boolean;
    font: boolean;
    geometry: boolean;
  };
  paletteOverrides?: PaletteOverrides;
  fontOverrides?: FontOverrides;
};

export type BlueprintGroup =
  | 'Product UI'
  | 'Presentation & Story'
  | 'Marketing'
  | 'Industry Homepages';

export type Blueprint = {
  id: string;
  name: string;
  group: BlueprintGroup;
  tagline: string;
  deliverable: string;
  interactive: boolean;
  defaults: {
    palette: Partial<Palette>;
    fontId: string;
    geometry: Geometry;
    motion: MotionLevel;
  };
  defaultDirection: string;
  unique: {
    required: string;
    contentPrep?: string;
    layout?: string;
    extras?: string;
    acceptance: string[];
  };
  blocks: ('A' | 'B' | 'C' | 'D' | 'E')[];
  placeholders: ('PROJECT' | 'AUDIENCE' | 'APPROVED_CONTENT' | 'BRAND_RULES')[];
  renderer: string;
};

export type BlueprintInputs = {
  PROJECT?: string;
  AUDIENCE?: string;
  APPROVED_CONTENT?: string;
  BRAND_RULES?: string;
};

export type Stage = 'pick' | 'mix' | 'compare' | 'prototype' | 'motion' | 'export' | 'docs';
export type ViewportMode = 'desktop' | 'tablet' | 'mobile';

export type EnrichedStyle = StyleDef & {
  numId: string;
  what_it_means: string;
  signature_moves: string[];
  paletteHexes: string[];
  typefaces: string[];
  best_for_text: string;
  prompt_template: string;
};

export type MotionEffectSpec = {
  id: string;
  section: string;
  name: string;
  category: string;
  difficulty: 'Easy' | 'Medium' | 'Advanced';
  trigger: string;
  target: string;
  movement: string;
  duration: string;
  easing: string;
  summary: string;
  slotAssignment?: {
    slot: string;
    value: string;
    label: string;
  };
  cssCode: string;
  jsCode?: string;
};

export type MotionLibraryData = {
  effects: MotionEffectSpec[];
  easings: Array<{
    id: string;
    name: string;
    value: string;
    duration: string;
    useCase: string;
  }>;
  recipes: Array<{
    id: string;
    name: string;
    stack: string[];
    summary: string;
    profile: Record<string, string>;
  }>;
  slots: Record<string, unknown>;
};

export type DesignDataset = {
  catalog: CatalogEntry[];
  styles: EnrichedStyle[];
  palettes: Palette[];
  fonts: FontPairMeta[];
  geometry: GeometryPreset[];
  blueprints: Blueprint[];
  rubrics: Record<string, RubricJson>;
  motions: MotionLibraryData;
};

export type DesignIndex = {
  dataset: DesignDataset;
  stylesBySlug: Map<string, EnrichedStyle>;
  stylesByNumId: Map<string, EnrichedStyle>;
  catalogBySlug: Map<string, CatalogEntry>;
  catalogByNumId: Map<string, CatalogEntry>;
  palettesById: Map<string, Palette>;
  fontsById: Map<string, FontPairMeta>;
  blueprintsById: Map<string, Blueprint>;
  rubricsById: Map<string, RubricJson>;
  motionsById: Map<string, MotionEffectSpec>;
};

export type { CatalogEntry, RubricJson, StyleJson };
