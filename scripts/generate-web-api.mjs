import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const GEN_DIR = path.join(ROOT, 'data', 'generated');
const DIST_DIR = path.join(ROOT, 'dist');
const API_DIR = path.join(DIST_DIR, 'api', 'v1');

function readGen(file) {
  return JSON.parse(fs.readFileSync(path.join(GEN_DIR, file), 'utf8'));
}

function writeOut(relPath, content) {
  const full = path.join(DIST_DIR, relPath);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, content, { encoding: 'utf8' });
}

function writeJson(relPath, obj) {
  writeOut(relPath, JSON.stringify(obj, null, 2) + '\n');
}

const catalog = readGen('catalog.json');
const styles = readGen('styles.json');
const palettes = readGen('palettes.json');
const fonts = readGen('fonts.json');
const geometry = readGen('geometry.json');
const blueprints = readGen('blueprints.json');
const rubrics = readGen('rubrics.json');

// 1. Static versioned JSON API (/api/v1/*)
writeJson('api/v1/catalog.json', catalog);
writeJson('api/v1/palettes.json', palettes);
writeJson('api/v1/fonts.json', fonts);
writeJson('api/v1/geometry.json', geometry);
writeJson('api/v1/blueprints.json', blueprints);

for (const style of styles) {
  writeJson(`api/v1/styles/${style.id}.json`, style);
}

for (const [id, rubric] of Object.entries(rubrics)) {
  writeJson(`api/v1/rubrics/${id}.json`, rubric);
}

// 2. /openapi.json (OpenAPI 3.1.0)
const openApi = {
  openapi: '3.1.0',
  info: {
    title: 'DesignList AI-Readable Design Engine API',
    version: '1.0.0',
    description:
      'Read-only static JSON API exposing 28 UI design styles, curated color palettes, font pairings, geometry presets, real-world blueprints, and 4 senior UI audit rubrics.',
  },
  servers: [{ url: '/' }],
  paths: {
    '/api/v1/catalog.json': {
      get: {
        summary: 'List all 28 design styles (compact index)',
        responses: { '200': { description: 'Catalog array' } },
      },
    },
    '/api/v1/styles/{id}.json': {
      get: {
        summary: 'Get full details, tokens, and prompt template for one style',
        parameters: [
          {
            name: 'id',
            in: 'path',
            required: true,
            schema: { type: 'string', pattern: '^[a-z0-9-]+$' },
            description: 'Style slug (e.g. minimalism, bento-grid, cyberpunk)',
          },
        ],
        responses: { '200': { description: 'Enriched style JSON' }, '404': { description: 'Not found' } },
      },
    },
    '/api/v1/palettes.json': {
      get: {
        summary: 'List all curated semantic color palettes',
        responses: { '200': { description: 'Palettes array' } },
      },
    },
    '/api/v1/fonts.json': {
      get: {
        summary: 'List all typography pairings',
        responses: { '200': { description: 'Font pairs array' } },
      },
    },
    '/api/v1/blueprints.json': {
      get: {
        summary: 'List all real-world UI blueprints',
        responses: { '200': { description: 'Blueprints array' } },
      },
    },
    '/api/v1/rubrics/{id}.json': {
      get: {
        summary: 'Get a senior UI audit rubric',
        parameters: [
          {
            name: 'id',
            in: 'path',
            required: true,
            schema: {
              type: 'string',
              enum: [
                'better-interface',
                'accessibility-review',
                'find-animation-opportunities',
                'bento-board-ui',
              ],
            },
          },
        ],
        responses: { '200': { description: 'Audit rubric JSON' }, '404': { description: 'Not found' } },
      },
    },
  },
};
writeJson('openapi.json', openApi);

// 3. /llms.txt (concise LLM discovery file)
const llmsTxt = [
  '# DesignList (UI Design Engine)',
  '',
  '> Interactive Design Studio for humans + read-only MCP server and static JSON API for AI agents: 28 UI design styles, 24 color palettes, 14 font pairings, 8 real-world blueprints, and 4 senior UI audit rubrics.',
  '',
  '## Endpoints',
  '- Remote MCP (Streamable HTTP, stateless, read-only): `/mcp`',
  '- OpenAPI Specification: `/openapi.json`',
  '- Full Context Dump: `/llms-full.txt`',
  '- Style Catalog: `/api/v1/catalog.json`',
  '- Palettes: `/api/v1/palettes.json`',
  '- Font Pairs: `/api/v1/fonts.json`',
  '- Blueprints: `/api/v1/blueprints.json`',
  '- Style Detail: `/api/v1/styles/{id}.json`',
  '- Audit Rubrics: `/api/v1/rubrics/{id}.json` (`better-interface`, `accessibility-review`, `find-animation-opportunities`, `bento-board-ui`)',
  '',
  '## Styles (28)',
  ...styles.map(
    (s) => `- [${s.numId} ${s.name}](/api/v1/styles/${s.id}.json): ${s.tagline} (${s.category}) — best for: ${s.best_for_text}`
  ),
  '',
].join('\n');
writeOut('llms.txt', llmsTxt);

// 4. /llms-full.txt (complete reference for agents)
const fullLines = [
  '# DesignList — Complete AI Reference',
  '',
  'Remote MCP endpoint: `/mcp` (stateless Streamable HTTP, read-only).',
  '',
  '## Design Styles (28)',
  '',
  ...styles.flatMap((s) => [
    `### ${s.numId} — ${s.name} (\`${s.id}\`)`,
    `- Family: ${s.category}`,
    `- Tagline: ${s.tagline}`,
    `- Meaning: ${s.what_it_means}`,
    `- Default Palette: \`${s.defaults.paletteId}\` | Default Font: \`${s.defaults.fontId}\` | Geometry: radius=${s.defaults.geometry.radius}px, gap=${s.defaults.geometry.gap}px, border=${s.defaults.geometry.borderWidth}px, shadow=${s.defaults.geometry.shadow}, blur=${s.defaults.geometry.blur}px`,
    `- Palette Hexes: ${s.paletteHexes.join(', ')}`,
    `- Typefaces: ${s.typefaces.join(', ')}`,
    `- Best For: ${s.best_for_text}`,
    `- Signature Moves: ${s.signature_moves.join(' | ')}`,
    `- Prompt Template: ${s.prompt_template}`,
    '',
  ]),
  '## Palettes',
  '',
  ...palettes.map(
    (p) => `- \`${p.id}\` (${p.name}): bg=${p.bg}, surface=${p.surface}, text=${p.text}, muted=${p.muted}, accent=${p.accent}, accent2=${p.accent2}, border=${p.border}`
  ),
  '',
  '## Font Pairs',
  '',
  ...fonts.map(
    (f) => `- \`${f.id}\` (${f.name}): heading=${f.heading} (${f.headingWeight}, tracking ${f.tracking}); body=${f.body} (${f.bodyWeight})`
  ),
  '',
  '## Blueprints',
  '',
  ...blueprints.map(
    (b) => `- \`${b.id}\` (${b.name}, ${b.group}): ${b.tagline} — deliverable: ${b.deliverable}`
  ),
  '',
  '## Audit Rubrics',
  '',
  ...Object.values(rubrics).flatMap((r) => [
    `### ${r.name} (\`${r.id}\`)`,
    `${r.description}`,
    '```json',
    JSON.stringify(r, null, 2),
    '```',
    '',
  ]),
];
writeOut('llms-full.txt', fullLines.join('\n'));

console.log(
  `Generated web API & AI surfaces in dist/: ${styles.length} styles, ${Object.keys(rubrics).length} rubrics, catalog, palettes, fonts, geometry, blueprints, openapi.json, llms.txt, llms-full.txt.`
);
