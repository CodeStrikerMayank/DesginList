import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import esbuild from 'esbuild';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const OUT_FILE = path.join(ROOT, 'server', 'index.mjs');
const CHECK_MODE = process.argv.includes('--check');

const result = await esbuild.build({
  entryPoints: [path.join(ROOT, 'server', 'src', 'index.ts')],
  outfile: OUT_FILE,
  write: !CHECK_MODE,
  bundle: true,
  format: 'esm',
  platform: 'node',
  target: 'node20',
  external: ['@modelcontextprotocol/server', '@modelcontextprotocol/server/*', 'zod'],
  logLevel: CHECK_MODE ? 'silent' : 'info',
});

if (CHECK_MODE) {
  const expected = result.outputFiles?.[0]?.text ?? '';
  if (!fs.existsSync(OUT_FILE)) {
    console.error('server/index.mjs is missing. Run: npm run build:server');
    process.exit(1);
  }
  const actual = fs.readFileSync(OUT_FILE, 'utf8');
  if (actual !== expected) {
    console.error('server/index.mjs is out of date with server/src/index.ts or core/. Run: npm run build:server');
    process.exit(1);
  }
  console.log('server/index.mjs is up to date.');
}
