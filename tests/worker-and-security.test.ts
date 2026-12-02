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
        if (u.pathname === '/api/v1/catalog.json' || u.pathname === '/api/v1/motions.json') {
          return new Response('{}', {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          });
        }
        if (u.pathname === '/llms-full.txt') {
          return new Response('# DesignList — Complete AI Reference\n', {
            status: 200,
            headers: { 'Content-Type': 'text/plain' },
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
    expect(listJson.result.tools).toHaveLength(14);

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

  it('blocks spoofed Host, non-HTTPS Origin, disallowed localhost, GET /mcp, and encoded /mcp paths', async () => {
    const env = makeEnv({ ALLOWED_HOSTS: 'desginlist.rexclave66.workers.dev', ALLOW_LOCALHOST_ORIGINS: 'false' });

    const spoofHost = await worker.fetch(
      new Request('https://desginlist.rexclave66.workers.dev/mcp', {
        method: 'POST',
        headers: { Host: 'evil.internal', 'Content-Type': 'application/json', Accept: 'application/json, text/event-stream' },
        body: JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'tools/list' }),
      }),
      env
    );
    expect(spoofHost.status).toBe(403);

    const httpOrigin = await worker.fetch(
      new Request('https://desginlist.rexclave66.workers.dev/mcp', {
        method: 'POST',
        headers: {
          Host: 'desginlist.rexclave66.workers.dev',
          Origin: 'http://desginlist.rexclave66.workers.dev',
          'Content-Type': 'application/json',
          Accept: 'application/json, text/event-stream',
        },
        body: JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'tools/list' }),
      }),
      env
    );
    expect(httpOrigin.status).toBe(403);

    const localhostBlocked = await worker.fetch(
      new Request('https://desginlist.rexclave66.workers.dev/mcp', {
        method: 'POST',
        headers: {
          Host: 'desginlist.rexclave66.workers.dev',
          Origin: 'http://localhost:3000',
          'Content-Type': 'application/json',
          Accept: 'application/json, text/event-stream',
        },
        body: JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'tools/list' }),
      }),
      env
    );
    expect(localhostBlocked.status).toBe(403);

    const getMcp = await worker.fetch(
      new Request('https://desginlist.rexclave66.workers.dev/mcp', {
        method: 'GET',
        headers: { Host: 'desginlist.rexclave66.workers.dev' },
      }),
      env
    );
    expect(getMcp.status).toBe(405);
    expect(getMcp.headers.get('Allow')).toBe('POST, OPTIONS');
    expect(getMcp.headers.get('Cache-Control')).toBe('no-store');

    const trailingSlashMcp = await worker.fetch(
      new Request('https://desginlist.rexclave66.workers.dev/mcp/', { method: 'POST' }),
      env
    );
    expect(trailingSlashMcp.status).toBe(404);

    const upperEncodedMcp = await worker.fetch(
      new Request('https://desginlist.rexclave66.workers.dev/%6Dcp', { method: 'POST' }),
      env
    );
    expect(upperEncodedMcp.status).toBe(404);
  });

  it('normalizes compressed IPv6 prefixes identically in rate limiting', async () => {
    const env = makeEnv({ RATE_LIMIT_MAX: '1' });
    const req1 = mcpPost({ jsonrpc: '2.0', id: 1, method: 'tools/list' }, { 'CF-Connecting-IP': '2001:db8::1' });
    const req2 = mcpPost({ jsonrpc: '2.0', id: 2, method: 'tools/list' }, { 'CF-Connecting-IP': '2001:0db8:0000:0000::99' });
    expect((await worker.fetch(req1, env)).status).toBe(200);
    expect((await worker.fetch(req2, env)).status).toBe(429);
  });

  it('rejects chunked >64KB bodies, fails closed on bad auth config, and rate-limits before auth', async () => {
    // Streaming body >64KB without Content-Length header
    const env = makeEnv();
    const bigStream = new ReadableStream({
      start(controller) {
        controller.enqueue(new Uint8Array(70_000).fill(97));
        controller.close();
      },
    });
    const streamReq = new Request('https://designlist.example/mcp', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json, text/event-stream' },
      body: bigStream,
      // @ts-expect-error Node fetch duplex hint
      duplex: 'half',
    });
    expect((await worker.fetch(streamReq, env)).status).toBe(413);

    // Fail-closed 503 if REQUIRE_AUTH=true and MCP_AUTH_TOKEN is missing/short
    const badCfgEnv = makeEnv({ REQUIRE_AUTH: 'true', MCP_AUTH_TOKEN: 'short' });
    const badCfgRes = await worker.fetch(mcpPost({ jsonrpc: '2.0', id: 1, method: 'tools/list' }), badCfgEnv);
    expect(badCfgRes.status).toBe(503);

    // Rate limit runs before auth check
    const authRateEnv = makeEnv({ REQUIRE_AUTH: 'true', MCP_AUTH_TOKEN: 'very-strong-secret-token', RATE_LIMIT_MAX: '1' });
    const ip = { 'CF-Connecting-IP': '198.51.100.77', Authorization: 'Bearer wrong' };
    expect((await worker.fetch(mcpPost({ jsonrpc: '2.0', id: 1, method: 'tools/list' }, ip), authRateEnv)).status).toBe(401);
    expect((await worker.fetch(mcpPost({ jsonrpc: '2.0', id: 2, method: 'tools/list' }, ip), authRateEnv)).status).toBe(429);
  });

  it('blocks /api traversal and preserves 304 on /api/v1/*', async () => {
    const env = {
      REQUIRE_AUTH: 'false',
      ASSETS: {
        fetch: async () => new Response(null, { status: 304, headers: { ETag: '"abc"' } }),
      } as unknown as Fetcher,
    };
    const notModified = await worker.fetch(new Request('https://designlist.example/api/v1/catalog.json'), env);
    expect(notModified.status).toBe(304);

    const traversal = await worker.fetch(new Request('https://designlist.example/api/v1/%2e%2e/secret.json'), env);
    expect(traversal.status).toBe(404);
  });

  it('serves AI Markdown reference on / when Accept prefers text/markdown or ?format=llms, and adds Link headers to HTML', async () => {
    const env = makeEnv();
    const browserRes = await worker.fetch(
      new Request('https://designlist.example/', { headers: { Accept: 'text/html,application/xhtml+xml' } }),
      env
    );
    expect(browserRes.status).toBe(200);
    expect(browserRes.headers.get('Content-Type')).toContain('text/html');
    expect(browserRes.headers.get('Link')).toContain('/llms-full.txt');
    expect(browserRes.headers.get('Link')).toContain('/mcp');

    const aiHeaderRes = await worker.fetch(
      new Request('https://designlist.example/', { headers: { Accept: 'text/markdown, text/html;q=0.8' } }),
      env
    );
    expect(aiHeaderRes.status).toBe(200);
    expect(aiHeaderRes.headers.get('Content-Type')).toContain('text/markdown');
    expect(await aiHeaderRes.text()).toContain('Complete AI Reference');

    const aiParamRes = await worker.fetch(
      new Request('https://designlist.example/?format=llms'),
      env
    );
    expect(aiParamRes.status).toBe(200);
    expect(aiParamRes.headers.get('Access-Control-Allow-Origin')).toBe('*');

    const motionsRes = await worker.fetch(
      new Request('https://designlist.example/api/v1/motions.json'),
      env
    );
    expect(motionsRes.status).toBe(200);
    expect(motionsRes.headers.get('Cross-Origin-Resource-Policy')).toBe('cross-origin');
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

  it('blocks image-set(), comments, multi-block CSS, protected vars, and excessive blur/shadows', () => {
    expect(parseSafeCustomCss(`.a { --accent: #ff0055; } .b { color: red; }`)).toEqual({});
    const stripped = parseSafeCustomCss(`
      --bg: #000000;
      --gap: 999px;
      --accent: #38bdf8;
      background: image-set("https://evil.example/track.png" 1x);
      color: red /* comment */;
      backdrop-filter: blur(200px);
      border-radius: "12px";
      opacity: 0.9;
    `);
    expect(stripped).toEqual({
      '--accent': '#38bdf8',
      opacity: '0.9',
    });
  });

  it('validates imported custom styles with Zod and prevents shadowing built-in styles', () => {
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

    const shadowBuiltin = parseValidStyleDef({
      id: 'minimalism',
      name: 'Hijack Minimalism',
      category: 'Custom',
      tagline: 'Shadow attempt',
      defaults: { paletteId: 'clean-paper', fontId: 'inter-modern', geometry: { radius: 8, gap: 16, borderWidth: 1, shadow: 'soft', blur: 0 } },
    });
    expect(shadowBuiltin).toBeNull();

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
