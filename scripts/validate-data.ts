import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  BlueprintSchema,
  CatalogSchema,
  FontPairMetaSchema,
  PaletteSchema,
  RubricJsonSchema,
  StyleDefSchema,
  StyleJsonSchema,
} from '../core/schemas.js';
import { STYLES } from '../src/data/styles.js';
import { PALETTES } from '../src/data/palettes.js';
import { FONT_PAIRS } from '../src/data/fonts.js';
import { BLUEPRINTS } from '../src/data/blueprints.js';
import { CODE_CUSTOM_STYLES } from '../src/data/customStyles.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const DATA_DIR = path.join(ROOT, 'data');

const errors: string[] = [];

function recordError(scope: string, message: string) {
  errors.push(`[${scope}] ${message}`);
}

function readJsonClean(absPath: string, relLabel: string): unknown | null {
  const buf = fs.readFileSync(absPath);
  if (buf[0] === 0xef && buf[1] === 0xbb && buf[2] === 0xbf) {
    recordError(relLabel, 'File starts with UTF-8 BOM');
  }
  if (buf.includes('\r\n')) {
    recordError(relLabel, 'File uses CRLF line endings instead of LF');
  }
  try {
    return JSON.parse(buf.toString('utf8'));
  } catch (err) {
    recordError(relLabel, `Invalid JSON: ${(err as Error).message}`);
    return null;
  }
}

// 1. Validate catalog.json
const catalogRaw = readJsonClean(path.join(DATA_DIR, 'catalog.json'), 'data/catalog.json');
const catalogResult = CatalogSchema.safeParse(catalogRaw);
if (!catalogResult.success) {
  for (const issue of catalogResult.error.issues) {
    recordError('data/catalog.json', `${issue.path.join('.')}: ${issue.message}`);
  }
}

const catalogEntries = Array.isArray(catalogRaw) ? (catalogRaw as Array<Record<string, unknown>>) : [];

// 2. Validate every style file and catalog <-> style file consistency
const stylesDir = path.join(DATA_DIR, 'styles');
const styleFilesOnDisk = fs
  .readdirSync(stylesDir)
  .filter((f) => f.endsWith('.json'))
  .sort();
const referencedStyleFiles = new Set<string>();

for (const entry of catalogEntries) {
  const relFile = typeof entry.file === 'string' ? entry.file : '';
  const absFile = path.join(DATA_DIR, relFile);
  const label = `data/${relFile}`;

  if (!relFile || !fs.existsSync(absFile)) {
    recordError('data/catalog.json', `Missing style file: ${relFile}`);
    continue;
  }
  referencedStyleFiles.add(path.basename(relFile));

  const styleRaw = readJsonClean(absFile, label);
  if (!styleRaw) continue;

  const parsed = StyleJsonSchema.safeParse(styleRaw);
  if (!parsed.success) {
    for (const issue of parsed.error.issues) {
      recordError(label, `${issue.path.join('.')}: ${issue.message}`);
    }
  }

  const s = styleRaw as Record<string, unknown>;
  for (const key of ['id', 'slug', 'name', 'family', 'tagline', 'best_for'] as const) {
    if (s[key] !== entry[key]) {
      recordError(label, `Mismatch with catalog.json on "${key}"`);
    }
  }
  if (JSON.stringify(s.palette) !== JSON.stringify(entry.palette)) {
    recordError(label, 'Mismatch with catalog.json on "palette"');
  }
  if (JSON.stringify(s.typefaces) !== JSON.stringify(entry.typefaces)) {
    recordError(label, 'Mismatch with catalog.json on "typefaces"');
  }
}

for (const diskFile of styleFilesOnDisk) {
  if (!referencedStyleFiles.has(diskFile)) {
    recordError(`data/styles/${diskFile}`, 'Orphan style JSON not referenced in catalog.json');
  }
}

// 3. Validate audit rubrics
const rubricsDir = path.join(DATA_DIR, 'audit-rubrics');
for (const file of fs.readdirSync(rubricsDir).filter((f) => f.endsWith('.json')).sort()) {
  const label = `data/audit-rubrics/${file}`;
  const raw = readJsonClean(path.join(rubricsDir, file), label);
  if (!raw) continue;
  const parsed = RubricJsonSchema.safeParse(raw);
  if (!parsed.success) {
    for (const issue of parsed.error.issues) {
      recordError(label, `${issue.path.join('.')}: ${issue.message}`);
    }
  } else if (`${parsed.data.id}.json` !== file) {
    recordError(label, `Rubric id "${parsed.data.id}" does not match filename "${file}"`);
  }
}

// 4. Validate TypeScript data sources and cross-references
const paletteIds = new Set<string>();
for (const p of PALETTES) {
  const res = PaletteSchema.safeParse(p);
  if (!res.success) {
    recordError(`src/data/palettes.ts (${p.id})`, res.error.issues.map((i) => i.message).join('; '));
  }
  if (paletteIds.has(p.id)) recordError('src/data/palettes.ts', `Duplicate palette id: ${p.id}`);
  paletteIds.add(p.id);
}

const fontIds = new Set<string>();
for (const f of FONT_PAIRS) {
  const res = FontPairMetaSchema.safeParse(f);
  if (!res.success) {
    recordError(`src/data/fonts.ts (${f.id})`, res.error.issues.map((i) => i.message).join('; '));
  }
  if (fontIds.has(f.id)) recordError('src/data/fonts.ts', `Duplicate font id: ${f.id}`);
  fontIds.add(f.id);
}

const tsStyleIds = new Set<string>();
for (const st of STYLES) {
  const res = StyleDefSchema.safeParse(st);
  if (!res.success) {
    recordError(`src/data/styles.ts (${st.id})`, res.error.issues.map((i) => i.message).join('; '));
  }
  if (tsStyleIds.has(st.id)) recordError('src/data/styles.ts', `Duplicate style id: ${st.id}`);
  tsStyleIds.add(st.id);

  if (!paletteIds.has(st.defaults.paletteId)) {
    recordError(`src/data/styles.ts (${st.id})`, `Unknown paletteId: "${st.defaults.paletteId}"`);
  }
  if (!fontIds.has(st.defaults.fontId)) {
    recordError(`src/data/styles.ts (${st.id})`, `Unknown fontId: "${st.defaults.fontId}"`);
  }
}

for (const cs of CODE_CUSTOM_STYLES) {
  const res = StyleDefSchema.safeParse(cs);
  if (!res.success) {
    recordError(`src/data/customStyles.ts (${cs.id})`, res.error.issues.map((i) => i.message).join('; '));
  }
  if (!paletteIds.has(cs.defaults.paletteId)) {
    recordError(`src/data/customStyles.ts (${cs.id})`, `Unknown paletteId: "${cs.defaults.paletteId}"`);
  }
  if (!fontIds.has(cs.defaults.fontId)) {
    recordError(`src/data/customStyles.ts (${cs.id})`, `Unknown fontId: "${cs.defaults.fontId}"`);
  }
}

for (const bp of BLUEPRINTS) {
  const res = BlueprintSchema.safeParse(bp);
  if (!res.success) {
    recordError(`src/data/blueprints.ts (${bp.id})`, res.error.issues.map((i) => i.message).join('; '));
  }
  if (!fontIds.has(bp.defaults.fontId)) {
    recordError(`src/data/blueprints.ts (${bp.id})`, `Unknown fontId: "${bp.defaults.fontId}"`);
  }
}

// 5. Check catalog.json <-> src/data/styles.ts 1-to-1 slug/id mapping
const catSlugs = new Set(
  catalogEntries.map((c) => (typeof c.slug === 'string' ? c.slug : '')).filter(Boolean)
);
for (const slug of catSlugs) {
  if (!tsStyleIds.has(slug)) {
    recordError('mapping', `Catalog slug "${slug}" missing from src/data/styles.ts`);
  }
}
for (const id of tsStyleIds) {
  if (!catSlugs.has(id)) {
    recordError('mapping', `src/data/styles.ts id "${id}" missing from data/catalog.json`);
  }
}

if (errors.length > 0) {
  console.error(`Data validation failed with ${errors.length} error(s):`);
  for (const e of errors) {
    console.error(`  - ${e}`);
  }
  process.exit(1);
}

console.log(
  `Data validation passed: ${catalogEntries.length} catalog entries, ${styleFilesOnDisk.length} style JSONs, ${STYLES.length} TS styles, ${PALETTES.length} palettes, ${FONT_PAIRS.length} fonts, ${BLUEPRINTS.length} blueprints.`
);
