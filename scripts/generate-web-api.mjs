import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const GEN_DIR = path.join(ROOT, 'data', 'generated');
const DIST_DIR = path.join(ROOT, 'dist');
const API_DIR = path.join(DIST_DIR, 'api', 'v1');
const PKG_VERSION = JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8')).version ?? '1.1.0';

const SAFE_ID_RE = /^[a-z0-9-]+$/;

function assertSafeId(value, label) {
  if (typeof value !== 'string' || !SAFE_ID_RE.test(value)) {
    throw new Error(`Unsafe ${label} id: ${String(value)}`);
  }
  return value;
}

function escapeMarkdownText(value) {
  return String(value ?? '')
    .replace(/[\u0000-\u0008\u000b-\u001f\u007f]/g, ' ')
    .replace(/\r?\n/g, ' ')
    .replace(/```/g, '\\`\\`\\`')
    .trim();
}

function escapeInlineCode(value) {
  return String(value ?? '').replace(/[`\r\n]/g, '');
}

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function resolveDistPath(relPath) {
  if (typeof relPath !== 'string' || !relPath || path.isAbsolute(relPath) || relPath.includes('\0')) {
    throw new Error(`Invalid dist relative path: ${String(relPath)}`);
  }
  const distBase = path.resolve(DIST_DIR);
  const full = path.resolve(distBase, relPath);
  if (full === distBase || !full.startsWith(distBase + path.sep)) {
    throw new Error(`Dist path escapes output directory: ${relPath}`);
  }
  return full;
}

function readGen(file) {
  return JSON.parse(fs.readFileSync(path.join(GEN_DIR, file), 'utf8'));
}

function writeOut(relPath, content) {
  const full = resolveDistPath(relPath);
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
const motions = readGen('motions.json');
const motionEffects = motions.effects ?? [];

// Remove stale dist/api/v1 artifacts before writing fresh ones
fs.rmSync(API_DIR, { recursive: true, force: true });

// 1. Static versioned JSON API (/api/v1/*)
writeJson('api/v1/catalog.json', catalog);
writeJson('api/v1/palettes.json', palettes);
writeJson('api/v1/fonts.json', fonts);
writeJson('api/v1/geometry.json', geometry);
writeJson('api/v1/blueprints.json', blueprints);
writeJson('api/v1/motions.json', motions);

for (const style of styles) {
  const id = assertSafeId(style.id, 'style');
  writeJson(`api/v1/styles/${id}.json`, style);
}

const rubricIds = Object.keys(rubrics).map((id) => assertSafeId(id, 'rubric')).sort();
for (const id of rubricIds) {
  writeJson(`api/v1/rubrics/${id}.json`, rubrics[id]);
}

// 2. /openapi.json (OpenAPI 3.1.0)
const styleIds = styles.map((s) => s.id);
const jsonResponse = (description, schema = { type: 'object' }) => ({
  description,
  content: { 'application/json': { schema } },
});

const openApi = {
  openapi: '3.1.0',
  info: {
    title: 'DesignList AI-Readable Design Engine API',
    version: PKG_VERSION,
    description:
      `Read-only static JSON API exposing ${styles.length} UI design styles, ${palettes.length} curated color palettes, ${fonts.length} font pairings, ${geometry.length} geometry presets, ${blueprints.length} real-world blueprints, ${motionEffects.length} motion & transition effects, and ${rubricIds.length} senior UI audit rubrics.`,
  },
  servers: [{ url: '/' }],
  paths: {
    '/api/v1/catalog.json': {
      get: {
        summary: `List all ${styles.length} design styles (compact index)`,
        responses: { '200': jsonResponse('Catalog array', { type: 'array' }) },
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
            schema: { type: 'string', enum: styleIds, pattern: '^[a-z0-9-]+$' },
            description: 'Style slug (e.g. minimalism, bento-grid, cyberpunk)',
          },
        ],
        responses: {
          '200': jsonResponse('Enriched style JSON', { type: 'object' }),
          '404': { description: 'Not found' },
        },
      },
    },
    '/api/v1/palettes.json': {
      get: {
        summary: 'List all curated semantic color palettes',
        responses: { '200': jsonResponse('Palettes array', { type: 'array' }) },
      },
    },
    '/api/v1/fonts.json': {
      get: {
        summary: 'List all typography pairings',
        responses: { '200': jsonResponse('Font pairs array', { type: 'array' }) },
      },
    },
    '/api/v1/geometry.json': {
      get: {
        summary: 'List all geometry presets (radius, gap, border, shadow, blur)',
        responses: { '200': jsonResponse('Geometry presets array', { type: 'array' }) },
      },
    },
    '/api/v1/blueprints.json': {
      get: {
        summary: 'List all real-world UI blueprints',
        responses: { '200': jsonResponse('Blueprints array', { type: 'array' }) },
      },
    },
    '/api/v1/motions.json': {
      get: {
        summary: `List all ${motionEffects.length} interactive motion & transition effects, easings, recipes, and slot roles`,
        responses: { '200': jsonResponse('Motion playbook JSON', { type: 'object' }) },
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
              enum: rubricIds,
              pattern: '^[a-z0-9-]+$',
            },
          },
        ],
        responses: {
          '200': jsonResponse('Audit rubric JSON', { type: 'object' }),
          '404': { description: 'Not found' },
        },
      },
    },
  },
};
writeJson('openapi.json', openApi);

// 3. /llms.txt (concise LLM discovery file)
const llmsTxt = [
  '# DesignList (Modular UI Design & Motion Engine)',
  '',
  `> Interactive Design Studio for humans + read-only MCP server (13 tools) and static JSON API for AI agents: ${styles.length} UI design styles, ${palettes.length} color palettes, ${fonts.length} font pairings, ${geometry.length} geometry presets, ${blueprints.length} real-world blueprints, ${motionEffects.length} interactive motion & transition effects, and ${rubricIds.length} senior UI audit rubrics.`,
  '',
  '## How AI Should Use This Library (Pure Modular Design — No Compulsory Locks)',
  '- **Explore & combine freely:** Styles, palettes, fonts, geometry presets, 92 motion effects, and layout blueprints are independent modules. Mix any style with any palette, font, geometry, or motion combination.',
  '- **Nothing is fixed or compulsory:** Use presets as starting coordinates, then customize hex colors (`paletteOverrides`), tweak radii/gaps/shadows/blur, change grid columns/spans, or extend blueprints with upgrades (e.g., turning a Bento Grid cell into interactive charts, tabs, filters, or expandable drawers).',
  '- **Interactive power:** Pass custom `paletteOverrides`, `geometryOverrides`, `columns`, `colSpan`/`rowSpan`, and `upgrades` to `compose_design_system` or `compose_bento` via `/mcp`, or adapt exported CSS variables directly.',
  '',
  '## Endpoints',
  '- Remote MCP (Streamable HTTP, stateless, read-only, POST only, 13 tools): `/mcp`',
  '- OpenAPI Specification: `/openapi.json`',
  '- Full Context Dump: `/llms-full.txt`',
  '- Style Catalog: `/api/v1/catalog.json`',
  '- Motion & Transition Effects Playbook: `/api/v1/motions.json`',
  '- Palettes: `/api/v1/palettes.json`',
  '- Font Pairs: `/api/v1/fonts.json`',
  '- Geometry Presets: `/api/v1/geometry.json`',
  '- Blueprints: `/api/v1/blueprints.json`',
  '- Style Detail: `/api/v1/styles/{id}.json`',
  `- Audit Rubrics: \`/api/v1/rubrics/{id}.json\` (${rubricIds.map((id) => `\`${id}\``).join(', ')})`,
  '',
  `## Motion & Transition Effects (${motionEffects.length})`,
  ...motionEffects.map(
    (m) => `- \`${escapeInlineCode(m.id)}\` (${escapeMarkdownText(m.category)}): ${escapeMarkdownText(m.name)} — ${escapeMarkdownText(m.duration)}, ${escapeMarkdownText(m.easing)}`
  ),
  '',
  `## Styles (${styles.length})`,
  ...styles.map(
    (s) =>
      `- [${escapeMarkdownText(s.numId)} ${escapeMarkdownText(s.name)}](/api/v1/styles/${s.id}.json): ${escapeMarkdownText(s.tagline)} (${escapeMarkdownText(s.category)}) — best for: ${escapeMarkdownText(s.best_for_text)}`
  ),
  '',
].join('\n');
writeOut('llms.txt', llmsTxt);

// 4. /llms-full.txt (complete reference for agents)
const fullLines = [
  '# DesignList — Complete Modular AI Reference',
  '',
  'Remote MCP endpoint: `/mcp` (stateless Streamable HTTP, read-only, POST only).',
  '',
  '## Pure Modular Philosophy (Not Rigid Templates)',
  '- All 7 layers (**Archetype, Palette, Typography, Geometry, Motion, Layout Blueprint, Audit Rubrics**) are decoupled modules—explore the catalog, combine the best pairings across families, and adapt freely.',
  '- Every default value is a starting suggestion, never a strict constraint. Both humans and AI can customize hex colors, change Bento column counts/cell spans, add interactive features, or layer buffering/transition effects cleanly.',
  '',
  `## Design Styles (${styles.length})`,
  '',
  ...styles.flatMap((s) => [
    `### ${escapeMarkdownText(s.numId)} — ${escapeMarkdownText(s.name)} (\`${escapeInlineCode(s.id)}\`)`,
    `- Family: ${escapeMarkdownText(s.category)}`,
    `- Tagline: ${escapeMarkdownText(s.tagline)}`,
    `- Meaning: ${escapeMarkdownText(s.what_it_means)}`,
    `- Default Palette: \`${escapeInlineCode(s.defaults.paletteId)}\` | Default Font: \`${escapeInlineCode(s.defaults.fontId)}\` | Geometry: radius=${Number(s.defaults.geometry.radius)}px, gap=${Number(s.defaults.geometry.gap)}px, border=${Number(s.defaults.geometry.borderWidth)}px, shadow=${escapeInlineCode(s.defaults.geometry.shadow)}, blur=${Number(s.defaults.geometry.blur)}px`,
    `- Palette Hexes: ${s.paletteHexes.map((h) => escapeMarkdownText(h)).join(', ')}`,
    `- Typefaces: ${s.typefaces.map((t) => escapeMarkdownText(t)).join(', ')}`,
    `- Best For: ${escapeMarkdownText(s.best_for_text)}`,
    `- Signature Moves: ${s.signature_moves.map((m) => escapeMarkdownText(m)).join(' | ')}`,
    `- Prompt Template: ${escapeMarkdownText(s.prompt_template)}`,
    '',
  ]),
  '## Palettes',
  '',
  ...palettes.map(
    (p) =>
      `- \`${escapeInlineCode(p.id)}\` (${escapeMarkdownText(p.name)}): bg=${escapeInlineCode(p.bg)}, surface=${escapeInlineCode(p.surface)}, text=${escapeInlineCode(p.text)}, muted=${escapeInlineCode(p.muted)}, accent=${escapeInlineCode(p.accent)}, accent2=${escapeInlineCode(p.accent2)}, border=${escapeInlineCode(p.border)}`
  ),
  '',
  '## Font Pairs',
  '',
  ...fonts.map(
    (f) =>
      `- \`${escapeInlineCode(f.id)}\` (${escapeMarkdownText(f.name)}): heading=${escapeMarkdownText(f.heading)} (${escapeMarkdownText(f.headingWeight)}, tracking ${escapeMarkdownText(f.tracking)}); body=${escapeMarkdownText(f.body)} (${escapeMarkdownText(f.bodyWeight)})`
  ),
  '',
  '## Geometry Presets',
  '',
  ...geometry.map(
    (g) =>
      `- \`${escapeInlineCode(g.id)}\` (${escapeMarkdownText(g.name)}): radius=${Number(g.geometry.radius)}px, gap=${Number(g.geometry.gap)}px, border=${Number(g.geometry.borderWidth)}px, shadow=${escapeInlineCode(g.geometry.shadow)}, blur=${Number(g.geometry.blur)}px`
  ),
  '',
  '## Blueprints',
  '',
  ...blueprints.map(
    (b) =>
      `- \`${escapeInlineCode(b.id)}\` (${escapeMarkdownText(b.name)}, ${escapeMarkdownText(b.group)}): ${escapeMarkdownText(b.tagline)} — deliverable: ${escapeMarkdownText(b.deliverable)}`
  ),
  '',
  `## Motion & Transition Effects (${motionEffects.length})`,
  '',
  ...motionEffects.map(
    (m) =>
      `- \`${escapeInlineCode(m.id)}\` (${escapeMarkdownText(m.category)}, ${escapeMarkdownText(m.trigger)}): ${escapeMarkdownText(m.name)} — target: ${escapeMarkdownText(m.target)}, movement: ${escapeMarkdownText(m.movement)}, timing: ${escapeMarkdownText(m.duration)} (${escapeMarkdownText(m.easing)})`
  ),
  '',
  '## Audit Rubrics',
  '',
  ...rubricIds.flatMap((id) => {
    const r = rubrics[id];
    const safeJson = JSON.stringify(r, null, 2).replace(/```/g, '\\u0060\\u0060\\u0060');
    return [
      `### ${escapeMarkdownText(r.name)} (\`${escapeInlineCode(r.id)}\`)`,
      `${escapeMarkdownText(r.description)}`,
      '```json',
      safeJson,
      '```',
      '',
    ];
  }),
];
writeOut('llms-full.txt', fullLines.join('\n'));

// 5. /.well-known/mcp.json (standard machine-readable MCP & API discovery manifest)
writeJson('.well-known/mcp.json', {
  schema_version: '1.0',
  name: 'DesignList (StyleLab UI Design & Motion Engine)',
  description:
    `Read-only UI design library with ${styles.length} styles, ${palettes.length} palettes, ${fonts.length} font pairs, ${geometry.length} geometry presets, ${blueprints.length} blueprints, ${motionEffects.length} interactive motion effects, and ${rubricIds.length} UI audit rubrics.`,
  mcp: {
    endpoint: '/mcp',
    transport: 'streamable-http',
    stateless: true,
    authentication: 'none',
    tools_count: 13,
    tools: [
      'open_in_studio',
      'list_styles',
      'get_style',
      'search_styles',
      'list_palettes',
      'list_font_pairs',
      'suggest_font_pairings',
      'list_blueprints',
      'compose_design_system',
      'compose_bento',
      'get_audit_rubric',
      'list_motion_effects',
      'get_motion_effect',
    ],
    resources: ['designlist://catalog', 'designlist://styles/{id}', 'designlist://motions'],
  },
  api: {
    openapi: '/openapi.json',
    llms: '/llms.txt',
    llms_full: '/llms-full.txt',
    catalog: '/api/v1/catalog.json',
    motions: '/api/v1/motions.json',
    palettes: '/api/v1/palettes.json',
    fonts: '/api/v1/fonts.json',
    geometry: '/api/v1/geometry.json',
    blueprints: '/api/v1/blueprints.json',
  },
});

// 6. Inject complete no-JS AI catalog summary into built dist/index.html <noscript>
const distIndexPath = resolveDistPath('index.html');
if (fs.existsSync(distIndexPath)) {
  const distHtml = fs.readFileSync(distIndexPath, 'utf8');
  const richNoscript = [
    '<noscript>',
    '      <main>',
    '        <h1>DesignList / StyleLab — UI Design Studio &amp; AI Design Engine</h1>',
    `        <p>Complete design library: ${styles.length} UI design styles, ${palettes.length} color palettes, ${fonts.length} typography pairs, ${blueprints.length} blueprints, ${motionEffects.length} auto-looping motion effects, and ${rubricIds.length} senior audit rubrics.</p>`,
    '        <h2>AI Agent Endpoints (CORS enabled, read-only)</h2>',
    '        <ul>',
    '          <li>Full AI Markdown Spec (paste/fetch directly): <a href="/llms-full.txt">/llms-full.txt</a> (or request <code>/?format=llms</code> / <code>Accept: text/markdown</code>)</li>',
    '          <li>Compact AI Index: <a href="/llms.txt">/llms.txt</a></li>',
    '          <li>Remote MCP (POST Streamable HTTP, 13 tools): <code>/mcp</code> · Manifest: <a href="/.well-known/mcp.json">/.well-known/mcp.json</a></li>',
    '          <li>OpenAPI 3.1 Spec: <a href="/openapi.json">/openapi.json</a></li>',
    '          <li>Styles Catalog JSON: <a href="/api/v1/catalog.json">/api/v1/catalog.json</a></li>',
    '          <li>Motion &amp; Transition Playbook JSON: <a href="/api/v1/motions.json">/api/v1/motions.json</a></li>',
    '          <li>Palettes JSON: <a href="/api/v1/palettes.json">/api/v1/palettes.json</a></li>',
    '          <li>Font Pairs JSON: <a href="/api/v1/fonts.json">/api/v1/fonts.json</a></li>',
    '          <li>Blueprints JSON: <a href="/api/v1/blueprints.json">/api/v1/blueprints.json</a></li>',
    '        </ul>',
    `        <h2>${styles.length} Design Styles</h2>`,
    '        <ul>',
    ...styles.map(
      (s) =>
        `          <li><strong>${escapeHtml(s.numId)} ${escapeHtml(s.name)}</strong> (<code>${escapeHtml(s.id)}</code>) — ${escapeHtml(s.tagline)} [<a href="/api/v1/styles/${escapeHtml(s.id)}.json">JSON</a>]</li>`
    ),
    '        </ul>',
    `        <h2>${motionEffects.length} Motion &amp; Transition Effects</h2>`,
    '        <ul>',
    ...motionEffects.map(
      (m) =>
        `          <li><code>${escapeHtml(m.id)}</code> — ${escapeHtml(m.name)} (${escapeHtml(m.category)}, ${escapeHtml(m.duration)})</li>`
    ),
    '        </ul>',
    '      </main>',
    '    </noscript>',
  ].join('\n');

  const updatedHtml = distHtml.replace(/<noscript>[\s\S]*?<\/noscript>/i, () => richNoscript);
  fs.writeFileSync(distIndexPath, updatedHtml, { encoding: 'utf8' });
}

console.log(
  `Generated web API & AI surfaces in dist/: ${styles.length} styles, ${rubricIds.length} rubrics, ${motionEffects.length} motions, catalog, palettes, fonts, geometry, blueprints, openapi.json, .well-known/mcp.json, llms.txt, llms-full.txt.`
);
