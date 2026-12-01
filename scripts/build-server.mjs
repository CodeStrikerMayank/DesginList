import path from 'node:path';
import { fileURLToPath } from 'node:url';
import esbuild from 'esbuild';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

await esbuild.build({
  entryPoints: [path.join(ROOT, 'server', 'src', 'index.ts')],
  outfile: path.join(ROOT, 'server', 'index.mjs'),
  bundle: true,
  format: 'esm',
  platform: 'node',
  target: 'node20',
  external: ['@modelcontextprotocol/server', '@modelcontextprotocol/server/*', 'zod'],
  logLevel: 'info',
});
