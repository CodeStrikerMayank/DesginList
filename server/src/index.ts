#!/usr/bin/env node
import { serveStdio } from '@modelcontextprotocol/server/stdio';
import { getDefaultIndex } from '../../core/data.js';
import { createDesignListMcpServer } from '../../core/mcpServer.js';

function getStudioBaseUrl(): string {
  const raw = process.env.DESIGNLIST_STUDIO_URL;
  if (!raw) return 'https://stylelab.pages.dev/';
  try {
    const parsed = new URL(raw);
    if (parsed.protocol === 'https:' || (parsed.protocol === 'http:' && parsed.hostname === 'localhost')) {
      return parsed.toString();
    }
  } catch {
    // Fall through to default safe URL
  }
  console.error('Invalid DESIGNLIST_STUDIO_URL ignored; using default Studio URL.');
  return 'https://stylelab.pages.dev/';
}

// Build index once at startup from pre-generated validated data
const index = getDefaultIndex();
const studioBaseUrl = getStudioBaseUrl();

const handle = serveStdio(
  () => createDesignListMcpServer(index, { studioBaseUrl }),
  {
    onerror: (err) => {
      console.error('[ui-design-engine] Transport error:', err.message);
    },
  }
);

function shutdown() {
  void handle.close().finally(() => process.exit(0));
}

process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);

console.error(
  `[ui-design-engine] stdio MCP server ready (${index.dataset.styles.length} styles, ${index.dataset.palettes.length} palettes, ${index.dataset.fonts.length} fonts, ${index.dataset.blueprints.length} blueprints).`
);
