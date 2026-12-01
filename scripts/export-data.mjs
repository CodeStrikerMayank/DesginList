import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import esbuild from 'esbuild';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const DATA_DIR = path.join(ROOT, 'data');
const OUT_DIR = path.join(DATA_DIR, 'generated');
const CHECK_MODE = process.argv.includes('--check');

function sortKeysDeep(value) {
  if (Array.isArray(value)) {
    return value.map(sortKeysDeep);
  }
  if (value && typeof value === 'object') {
    const out = {};
    for (const key of Object.keys(value).sort()) {
      const v = value[key];
      if (v !== undefined) {
        out[key] = sortKeysDeep(v);
      }
    }
    return out;
  }
  return value;
}

function stableStringify(value) {
  return JSON.stringify(sortKeysDeep(value), null, 2) + '\n';
}

function readJsonUtf8(absPath) {
  return JSON.parse(fs.readFileSync(absPath, 'utf8'));
}

async function loadTsSources() {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'designlist-export-'));
  const tmpOut = path.join(tmpDir, 'sources.mjs');
  try {
    await esbuild.build({
      entryPoints: [path.join(ROOT, 'scripts', 'export-source.ts')],
      outfile: tmpOut,
      bundle: true,
      format: 'esm',
      platform: 'node',
      target: 'node20',
      logLevel: 'silent',
      alias: {
        '@': path.join(ROOT, 'src'),
      },
      plugins: [
        {
          name: 'stub-fontsource',
          setup(build) {
            build.onResolve({ filter: /^@fontsource/ }, (args) => ({
              path: args.path,
              namespace: 'stub-fontsource',
            }));
            build.onLoad({ filter: /.*/, namespace: 'stub-fontsource' }, () => ({
              contents: 'export default {};',
              loader: 'js',
            }));
          },
        },
      ],
    });
    return await import(pathToFileURL(tmpOut).href);
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
}

async function main() {
  const { STYLES, PALETTES, FONT_PAIRS, GEOMETRY_PRESETS, BLUEPRINTS } = await loadTsSources();

  const catalog = readJsonUtf8(path.join(DATA_DIR, 'catalog.json'));
  const styleJsonBySlug = new Map();
  for (const entry of catalog) {
    const styleData = readJsonUtf8(path.join(DATA_DIR, entry.file));
    styleJsonBySlug.set(entry.slug, styleData);
  }

  const enrichedStyles = STYLES.map((s) => {
    const j = styleJsonBySlug.get(s.id);
    if (!j) {
      throw new Error(`Missing style JSON for TS style "${s.id}"`);
    }
    return {
      id: s.id,
      numId: j.id,
      name: s.name,
      category: s.category,
      tagline: s.tagline,
      defaults: s.defaults,
      rules: s.rules,
      bestFor: s.bestFor,
      variant: s.variant,
      what_it_means: j.what_it_means,
      signature_moves: j.signature_moves,
      paletteHexes: j.palette,
      typefaces: j.typefaces,
      best_for_text: j.best_for,
      prompt_template: j.prompt_template,
    };
  });

  // Strip non-serializable loader() functions from FONT_PAIRS
  const serializableFonts = FONT_PAIRS.map(({ loader: _loader, ...meta }) => meta);

  const rubricsDir = path.join(DATA_DIR, 'audit-rubrics');
  const rubrics = {};
  for (const file of fs.readdirSync(rubricsDir).filter((f) => f.endsWith('.json')).sort()) {
    const rubric = readJsonUtf8(path.join(rubricsDir, file));
    rubrics[rubric.id] = rubric;
  }

  const artifacts = {
    'catalog.json': stableStringify(catalog),
    'styles.json': stableStringify(enrichedStyles),
    'palettes.json': stableStringify(PALETTES),
    'fonts.json': stableStringify(serializableFonts),
    'geometry.json': stableStringify(GEOMETRY_PRESETS),
    'blueprints.json': stableStringify(BLUEPRINTS),
    'rubrics.json': stableStringify(rubrics),
  };

  if (CHECK_MODE) {
    const stale = [];
    if (!fs.existsSync(OUT_DIR)) {
      console.error('Generated directory data/generated does not exist. Run: npm run export:data');
      process.exit(1);
    }
    for (const [name, expected] of Object.entries(artifacts)) {
      const target = path.join(OUT_DIR, name);
      if (!fs.existsSync(target)) {
        stale.push(`${name} (missing)`);
        continue;
      }
      const actual = fs.readFileSync(target, 'utf8');
      if (actual !== expected) {
        stale.push(`${name} (out of date)`);
      }
    }
    const expectedSet = new Set(Object.keys(artifacts));
    for (const existing of fs.readdirSync(OUT_DIR)) {
      if (!expectedSet.has(existing)) {
        stale.push(`${existing} (unexpected extra file)`);
      }
    }
    if (stale.length > 0) {
      console.error(`Generated data is stale: ${stale.join(', ')}. Run: npm run export:data`);
      process.exit(1);
    }
    console.log(`Generated data is up to date (${Object.keys(artifacts).length} files).`);
    return;
  }

  fs.mkdirSync(OUT_DIR, { recursive: true });
  for (const [name, content] of Object.entries(artifacts)) {
    fs.writeFileSync(path.join(OUT_DIR, name), content, { encoding: 'utf8' });
  }
  console.log(`Exported ${Object.keys(artifacts).length} deterministic files to data/generated/.`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
