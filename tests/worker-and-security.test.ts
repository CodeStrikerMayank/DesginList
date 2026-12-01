import { describe, expect, it } from 'vitest';
import worker from '../worker/index.js';
import { parseSafeCustomCss } from '../src/theme/sanitize';
import { parseValidStyleDef } from '../src/data/styleRegistry';

function makeEnv(overrides: Record<string, string> = {}) {
  return {
    REQUIRE_AUTH: 'false',
    ...overrides,
    ASSETS: {
      fetch: async (req: Request) => {
        const u = new URL(req.url);
        if (u.pathname === '/api/v1/catalog.json') {
          return new Response('[]', {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          });
        }
        return new Response('<html>SPA</html>', {
          status: 200,
          headers: { 'Content-Type': 'text/html' },
        });
      },
    } as unknown as Fetcher,
  };
}

function mcpPost(body: unknown, headers: Record<string, string> = {}) {
  return new Request('https://designlist.example/mcp', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json, text/event-stream',
      ...headers,
    },
    body: typeof body === 'string' ? body : JSON.stringify(body),
  });
}

async function parseMcpResponse(res: Response) {
  const ct = res.headers.get('Content-Type') ?? '';
  const text = await res.text();
  if (ct.includes('text/event-stream')) {
    const dataLine = text
      .split('\n')
      .find((l) => l.startsWith('data: '));
    if (!dataLine) throw new Error(`No SSE data line in: ${text}`);
    return JSON.parse(dataLine.slice(6));
  }
  return JSON.parse(text);
}

describe('Cloudflare Worker remote /mcp and /api hardening', () => {
  it('handles stateless Streamable HTTP tools/list and tools/call', async () => {
    const env = makeEnv();
    const listReq = mcpPost({ jsonrpc: '2.0', id: 1, method: 'tools/list' });
    const listRes = await worker.fetch(listReq, env);
    expect(listRes.status).toBe(200);
    const listJson = (await parseMcpResponse(listRes)) as any;
    expect(listJson.result.tools).toHaveLength(11);

    const callReq = mcpPost({
      jsonrpc: '2.0',
      id: 2,
      method: 'tools/call',
      params: { name: 'get_style', arguments: { id: 'minimalism' } },
    });
    const callRes = await worker.fetch(callReq, env);
    expect(callRes.status).toBe(200);
    const callJson = (await parseMcpResponse(callRes)) as any;
    const style = JSON.parse(callJson.result.content[0].text);
    expect(style.id).toBe('minimalism');
  });

  it('validates Origin and restricts CORS', async () => {
    const env = makeEnv();
    const badOrigin = await worker.fetch(
      mcpPost({ jsonrpc: '2.0', id: 1, method: 'tools/list' }, { Origin: 'https://evil.attacker' }),
      env
    );
    expect(badOrigin.status).toBe(403);

    const nullOrigin = await worker.fetch(
      mcpPost({ jsonrpc: '2.0', id: 1, method: 'tools/list' }, { Origin: 'null' }),
      env
    );
    expect(nullOrigin.status).toBe(403);

    const sameOrigin = await worker.fetch(
      mcpPost({ jsonrpc: '2.0', id: 1, method: 'tools/list' }, { Origin: 'https://designlist.example' }),
      env
    );
    expect(sameOrigin.status).toBe(200);
    expect(sameOrigin.headers.get('Access-Control-Allow-Origin')).toBe('https://designlist.example');
  });

  it('rejects oversized MCP payloads with 413', async () => {
    const env = makeEnv();
    const bigBody = JSON.stringify({
      jsonrpc: '2.0',
      id: 1,
      method: 'tools/call',
      params: { name: 'search_styles', arguments: { query: 'x'.repeat(70_000) } },
    });
    const res = await worker.fetch(mcpPost(bigBody), env);
    expect(res.status).toBe(413);
  });

  it('enforces optional Bearer auth when REQUIRE_AUTH=true', async () => {
    const env = makeEnv({ REQUIRE_AUTH: 'true', MCP_AUTH_TOKEN: 'top-secret-token' });

    const noAuth = await worker.fetch(mcpPost({ jsonrpc: '2.0', id: 1, method: 'tools/list' }), env);
    expect(noAuth.status).toBe(401);

    const badAuth = await worker.fetch(
      mcpPost({ jsonrpc: '2.0', id: 1, method: 'tools/list' }, { Authorization: 'Bearer wrong' }),
      env
    );
    expect(badAuth.status).toBe(401);

    const goodAuth = await worker.fetch(
      mcpPost(
        { jsonrpc: '2.0', id: 1, method: 'tools/list' },
        { Authorization: 'Bearer top-secret-token' }
      ),
      env
    );
    expect(goodAuth.status).toBe(200);
  });

  it('rate limits excessive requests per IP with 429', async () => {
    const env = makeEnv({ RATE_LIMIT_MAX: '2' });
    const ip = { 'CF-Connecting-IP': '198.51.100.42' };

    expect((await worker.fetch(mcpPost({ jsonrpc: '2.0', id: 1, method: 'tools/list' }, ip), env)).status).toBe(200);
    expect((await worker.fetch(mcpPost({ jsonrpc: '2.0', id: 2, method: 'tools/list' }, ip), env)).status).toBe(200);
    const limited = await worker.fetch(mcpPost({ jsonrpc: '2.0', id: 3, method: 'tools/list' }, ip), env);
    expect(limited.status).toBe(429);
  });

  it('returns 404 JSON instead of SPA HTML for unknown /api paths', async () => {
    const env = makeEnv();
    const res = await worker.fetch(new Request('https://designlist.example/api/v1/styles/missing.json'), env);
    expect(res.status).toBe(404);
    expect(res.headers.get('Content-Type')).toContain('application/json');
  });
});

describe('Website CSS allowlist & Zod style import hardening', () => {
  it('allows safe visual properties and strips url(), @import, and XSS', () => {
    const parsed = parseSafeCustomCss(`
      .theme-scope {
        --accent: #ff0055;
        border-radius: 12px;
        background-image: url(https://evil.com/x.png);
        color: expression(alert(1));
        position: fixed;
      }
      @import url("https://evil.com/a.css");
      </style><script>alert(1)</script>
    `);
    expect(parsed).toEqual({
      '--accent': '#ff0055',
      borderRadius: '12px',
    });
  });

  it('validates imported custom styles with Zod', () => {
    const valid = parseValidStyleDef({
      name: 'Solar Glass',
      category: 'Custom',
      tagline: 'Warm frosted cards',
      defaults: {
        paletteId: 'bento-midnight',
        fontId: 'inter-modern',
        geometry: { radius: 16, gap: 16, borderWidth: 1, shadow: 'soft', blur: 8 },
      },
      customCss: '--accent: #38bdf8; background-image: url(https://evil.example/a);',
    });
    expect(valid).not.toBeNull();
    expect(valid!.id).toBe('solar-glass');
    expect(valid!.customCss).toBe('--accent: #38bdf8;');

    const invalid = parseValidStyleDef({
      id: '../bad',
      name: 'Bad',
      category: 'Custom',
      tagline: 'Bad',
      defaults: { paletteId: 'clean-paper', fontId: 'inter-modern', geometry: { radius: 9999, gap: 16, borderWidth: 1, shadow: 'soft', blur: 0 } },
    });
    expect(invalid).toBeNull();
  });
});
