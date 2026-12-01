#!/usr/bin/env node
import { serveStdio, StdioServerTransport } from '@modelcontextprotocol/server/stdio';
import { getDefaultIndex } from '../../core/data.js';
import { DEFAULT_STUDIO_BASE_URL, validateSafeBaseUrl } from '../../core/compose.js';
import { createDesignListMcpServer } from '../../core/mcpServer.js';

const MAX_STDIO_BUFFER_BYTES = 64 * 1024;

function getStudioBaseUrl(): string {
  const raw = process.env.DESIGNLIST_STUDIO_URL;
  if (!raw) return DEFAULT_STUDIO_BASE_URL;
  const validated = validateSafeBaseUrl(raw);
  if (validated === DEFAULT_STUDIO_BASE_URL && raw.trim() !== DEFAULT_STUDIO_BASE_URL) {
    console.error('Invalid DESIGNLIST_STUDIO_URL ignored; using default Studio URL.');
  }
  return validated;
}

process.stderr.on('error', () => {
  // Ignore broken stderr pipes cleanly
});

function formatErr(err: unknown): string {
  const msg = err instanceof Error ? err.message : String(err);
  return msg.replace(/[\r\n\u0000-\u001F\u007F]+/g, ' ').slice(0, 200);
}

// Build index once at startup from pre-generated validated data
const index = getDefaultIndex();
const studioBaseUrl = getStudioBaseUrl();

const transport = new StdioServerTransport(process.stdin, process.stdout, {
  maxBufferSize: MAX_STDIO_BUFFER_BYTES,
});

const handle = serveStdio(
  () => createDesignListMcpServer(index, { studioBaseUrl }),
  {
    transport,
    onerror: (err) => {
      console.error('[ui-design-engine] Transport error:', formatErr(err));
    },
  }
);

let shuttingDown = false;
function shutdown(exitCode = 0) {
  if (shuttingDown) return;
  shuttingDown = true;
  const timer = setTimeout(() => process.exit(exitCode), 1500);
  timer.unref();
  void handle.close().finally(() => process.exit(exitCode));
}

process.on('SIGINT', () => shutdown(0));
process.on('SIGTERM', () => shutdown(0));
process.on('unhandledRejection', (err) => {
  console.error('[ui-design-engine] Unhandled rejection:', formatErr(err));
  shutdown(1);
});
process.on('uncaughtException', (err) => {
  console.error('[ui-design-engine] Uncaught exception:', formatErr(err));
  shutdown(1);
});

console.error(
  `[ui-design-engine] stdio MCP server ready (${index.dataset.styles.length} styles, ${index.dataset.palettes.length} palettes, ${index.dataset.fonts.length} fonts, ${index.dataset.blueprints.length} blueprints).`
);
