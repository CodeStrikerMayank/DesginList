import catalogData from '../data/generated/catalog.json' with { type: 'json' };
import stylesData from '../data/generated/styles.json' with { type: 'json' };
import palettesData from '../data/generated/palettes.json' with { type: 'json' };
import fontsData from '../data/generated/fonts.json' with { type: 'json' };
import geometryData from '../data/generated/geometry.json' with { type: 'json' };
import blueprintsData from '../data/generated/blueprints.json' with { type: 'json' };
import rubricsData from '../data/generated/rubrics.json' with { type: 'json' };
import type {
  Blueprint,
  CatalogEntry,
  DesignDataset,
  DesignIndex,
  EnrichedStyle,
  FontPairMeta,
  GeometryPreset,
  Palette,
  RubricJson,
} from './types.js';

export function buildDesignIndex(dataset: DesignDataset): DesignIndex {
  const stylesBySlug = new Map<string, EnrichedStyle>();
  const stylesByNumId = new Map<string, EnrichedStyle>();
  for (const s of dataset.styles) {
    stylesBySlug.set(s.id.toLowerCase(), s);
    stylesByNumId.set(s.numId.toLowerCase(), s);
  }

  const catalogBySlug = new Map<string, CatalogEntry>();
  const catalogByNumId = new Map<string, CatalogEntry>();
  for (const c of dataset.catalog) {
    catalogBySlug.set(c.slug.toLowerCase(), c);
    catalogByNumId.set(c.id.toLowerCase(), c);
  }

  const palettesById = new Map<string, Palette>();
  for (const p of dataset.palettes) {
    palettesById.set(p.id, p);
  }

  const fontsById = new Map<string, FontPairMeta>();
  for (const f of dataset.fonts) {
    fontsById.set(f.id, f);
  }

  const blueprintsById = new Map<string, Blueprint>();
  for (const b of dataset.blueprints) {
    blueprintsById.set(b.id, b);
  }

  const rubricsById = new Map<string, RubricJson>();
  for (const [k, v] of Object.entries(dataset.rubrics)) {
    rubricsById.set(k, v);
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
  };
}

const DEFAULT_DATASET: DesignDataset = {
  catalog: catalogData as CatalogEntry[],
  styles: stylesData as EnrichedStyle[],
  palettes: palettesData as Palette[],
  fonts: fontsData as FontPairMeta[],
  geometry: geometryData as GeometryPreset[],
  blueprints: blueprintsData as Blueprint[],
  rubrics: rubricsData as Record<string, RubricJson>,
};

let cachedIndex: DesignIndex | null = null;

export function getDefaultIndex(): DesignIndex {
  if (!cachedIndex) {
    cachedIndex = buildDesignIndex(DEFAULT_DATASET);
  }
  return cachedIndex;
}
