import catalogData from '../data/generated/catalog.json' with { type: 'json' };
import stylesData from '../data/generated/styles.json' with { type: 'json' };
import palettesData from '../data/generated/palettes.json' with { type: 'json' };
import fontsData from '../data/generated/fonts.json' with { type: 'json' };
import geometryData from '../data/generated/geometry.json' with { type: 'json' };
import blueprintsData from '../data/generated/blueprints.json' with { type: 'json' };
import rubricsData from '../data/generated/rubrics.json' with { type: 'json' };
import motionsData from '../data/generated/motions.json' with { type: 'json' };
import type {
  Blueprint,
  CatalogEntry,
  DesignDataset,
  DesignIndex,
  EnrichedStyle,
  FontPairMeta,
  GeometryPreset,
  MotionEffectSpec,
  MotionLibraryData,
  Palette,
  RubricJson,
} from './types.js';

function deepFreeze<T>(value: T): T {
  if (value && typeof value === 'object' && !Object.isFrozen(value)) {
    Object.freeze(value);
    for (const prop of Object.values(value as Record<string, unknown>)) {
      deepFreeze(prop);
    }
  }
  return value;
}

export function buildDesignIndex(dataset: DesignDataset): DesignIndex {
  if (!Array.isArray(dataset.styles) || dataset.styles.length === 0) {
    throw new Error('DesignDataset must contain at least one style');
  }

  const stylesBySlug = new Map<string, EnrichedStyle>();
  const stylesByNumId = new Map<string, EnrichedStyle>();
  for (const s of dataset.styles) {
    const slugKey = s.id.toLowerCase();
    const numKey = s.numId.toLowerCase();
    if (stylesBySlug.has(slugKey) || stylesByNumId.has(numKey)) {
      throw new Error(`Duplicate style entry: ${s.id}`);
    }
    stylesBySlug.set(slugKey, s);
    stylesByNumId.set(numKey, s);
  }

  const catalogBySlug = new Map<string, CatalogEntry>();
  const catalogByNumId = new Map<string, CatalogEntry>();
  for (const c of dataset.catalog) {
    catalogBySlug.set(c.slug.toLowerCase(), c);
    catalogByNumId.set(c.id.toLowerCase(), c);
  }

  const palettesById = new Map<string, Palette>();
  for (const p of dataset.palettes) {
    if (palettesById.has(p.id)) throw new Error(`Duplicate palette: ${p.id}`);
    palettesById.set(p.id, p);
  }

  const fontsById = new Map<string, FontPairMeta>();
  for (const f of dataset.fonts) {
    if (fontsById.has(f.id)) throw new Error(`Duplicate font: ${f.id}`);
    fontsById.set(f.id, f);
  }

  const blueprintsById = new Map<string, Blueprint>();
  for (const b of dataset.blueprints) {
    if (blueprintsById.has(b.id)) throw new Error(`Duplicate blueprint: ${b.id}`);
    blueprintsById.set(b.id, b);
  }

  const rubricsById = new Map<string, RubricJson>();
  for (const [k, v] of Object.entries(dataset.rubrics)) {
    rubricsById.set(k, v);
  }

  const motionsById = new Map<string, MotionEffectSpec>();
  for (const fx of dataset.motions?.effects ?? []) {
    if (motionsById.has(fx.id)) throw new Error(`Duplicate motion effect: ${fx.id}`);
    motionsById.set(fx.id, fx);
  }

  return {
    dataset,
    stylesBySlug,
    stylesByNumId,
    catalogBySlug,
    catalogByNumId,
    palettesById,
    fontsById,
    blueprintsById,
    rubricsById,
    motionsById,
  };
}

const DEFAULT_DATASET: DesignDataset = deepFreeze({
  catalog: catalogData as CatalogEntry[],
  styles: stylesData as EnrichedStyle[],
  palettes: palettesData as Palette[],
  fonts: fontsData as FontPairMeta[],
  geometry: geometryData as GeometryPreset[],
  blueprints: blueprintsData as Blueprint[],
  rubrics: rubricsData as Record<string, RubricJson>,
  motions: motionsData as MotionLibraryData,
});

let cachedIndex: DesignIndex | null = null;

export function getDefaultIndex(): DesignIndex {
  if (!cachedIndex) {
    cachedIndex = buildDesignIndex(DEFAULT_DATASET);
  }
  return cachedIndex;
}
