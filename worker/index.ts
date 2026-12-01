import { createMcpHandler, localhostAllowedOrigins, validateOriginHeader } from '@modelcontextprotocol/server';
import { getDefaultIndex } from '../core/data.js';
import { createDesignListMcpServer } from '../core/mcpServer.js';

export interface Env {
  ASSETS: Fetcher;
  REQUIRE_AUTH?: string;
  MCP_AUTH_TOKEN?: string;
  ALLOWED_ORIGINS?: string;
  RATE_LIMIT_MAX?: string;
}

const MAX_MCP_BODY_BYTES = 64 * 1024;
const RATE_WINDOW_MS = 60_000;
const DEFAULT_RATE_MAX = 60;

// Best-effort per-isolate sliding window rate limiter
const rateBuckets = new Map<string, { count: number; resetAt: number }>();

const index = getDefaultIndex();

function getAllowedOriginHosts(requestUrl: URL, env: Env): string[] {
  const hosts = new Set<string>([requestUrl.hostname, ...localhostAllowedOrigins()]);
  if (env.ALLOWED_ORIGINS) {
    for (const raw of env.ALLOWED_ORIGINS.split(',')) {
      const trimmed = raw.trim().toLowerCase();
      if (trimmed) hosts.add(trimmed);
    }
  }
  return Array.from(hosts);
}

function timingSafeEqualStr(a: string, b: string): boolean {
  const enc = new TextEncoder();
  const ab = enc.encode(a);
  const bb = enc.encode(b);
  if (ab.length !== bb.length) return false;
  let diff = 0;
  for (let i = 0; i < ab.length; i++) {
    diff |= ab[i] ^ bb[i];
  }
  return diff === 0;
}

function checkRateLimit(clientKey: string, maxRequests: number): { allowed: boolean; retryAfter: number } {
  const now = Date.now();
  if (rateBuckets.size > 2000) {
    for (const [k, v] of rateBuckets) {
      if (v.resetAt <= now) rateBuckets.delete(k);
    }
  }
  const existing = rateBuckets.get(clientKey);
  if (!existing || existing.resetAt <= now) {
    rateBuckets.set(clientKey, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return { allowed: true, retryAfter: 0 };
  }
  if (existing.count >= maxRequests) {
    return { allowed: false, retryAfter: Math.max(1, Math.ceil((existing.resetAt - now) / 1000)) };
  }
  existing.count += 1;
  return { allowed: true, retryAfter: 0 };
}

function buildCorsHeaders(origin: string | null, allowedHosts: string[], methods: string): HeadersInit {
  const headers: Record<string, string> = {
    'Access-Control-Allow-Methods': methods,
    'Access-Control-Allow-Headers': 'Content-Type, Accept, Authorization, MCP-Protocol-Version',
    'Access-Control-Max-Age': '86400',
    'X-Content-Type-Options': 'nosniff',
  };
  if (origin) {
    const check = validateOriginHeader(origin, allowedHosts);
    if (check.ok && check.origin) {
      headers['Access-Control-Allow-Origin'] = check.origin;
      headers['Vary'] = 'Origin';
    }
  }
  return headers;
}

function withHeaders(response: Response, extra: HeadersInit): Response {
  const merged = new Headers(response.headers);
  for (const [k, v] of Object.entries(extra)) {
    merged.set(k, v);
  }
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers: merged,
  });
}

function jsonError(status: number, message: string, extraHeaders: HeadersInit = {}): Response {
  return new Response(JSON.stringify({ error: message }), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'X-Content-Type-Options': 'nosniff',
      ...extraHeaders,
    },
  });
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    // 1. Remote stateless Streamable HTTP MCP endpoint (/mcp)
    if (url.pathname === '/mcp') {
      const originHeader = request.headers.get('Origin');
      const allowedHosts = getAllowedOriginHosts(url, env);
      const originCheck = validateOriginHeader(originHeader, allowedHosts);

      if (!originCheck.ok) {
        return jsonError(403, 'Forbidden origin');
      }

      const corsHeaders = buildCorsHeaders(originHeader, allowedHosts, 'GET, POST, OPTIONS');

      if (request.method === 'OPTIONS') {
        return new Response(null, { status: 204, headers: corsHeaders });
      }

      if (request.method !== 'POST' && request.method !== 'GET') {
        return jsonError(405, 'Method not allowed', { ...corsHeaders, Allow: 'GET, POST, OPTIONS' });
      }

      // Optional bearer auth switch (off by default)
      if (env.REQUIRE_AUTH === 'true') {
        const expected = env.MCP_AUTH_TOKEN ?? '';
        const auth = request.headers.get('Authorization') ?? '';
        const token = auth.startsWith('Bearer ') ? auth.slice(7) : '';
        if (!expected || !token || !timingSafeEqualStr(token, expected)) {
          return jsonError(401, 'Unauthorized', {
            ...corsHeaders,
            'WWW-Authenticate': 'Bearer realm="designlist-mcp"',
          });
        }
      }

      // Rate limiting
      const clientIp = request.headers.get('CF-Connecting-IP') ?? 'unknown';
      const parsedMax = Number.parseInt(env.RATE_LIMIT_MAX ?? '', 10);
      const maxReqs = Number.isFinite(parsedMax) && parsedMax > 0 ? parsedMax : DEFAULT_RATE_MAX;
      const rl = checkRateLimit(clientIp, maxReqs);
      if (!rl.allowed) {
        return jsonError(429, 'Rate limit exceeded', {
          ...corsHeaders,
          'Retry-After': String(rl.retryAfter),
        });
      }

      // Request body size pre-check
      const contentLength = Number.parseInt(request.headers.get('Content-Length') ?? '', 10);
      if (Number.isFinite(contentLength) && contentLength > MAX_MCP_BODY_BYTES) {
        return jsonError(413, 'Request payload too large', corsHeaders);
      }

      const handler = createMcpHandler(
        () => createDesignListMcpServer(index, { studioBaseUrl: `${url.origin}/` }),
        {
          legacy: 'stateless',
          responseMode: 'auto',
          maxRequestBodySize: MAX_MCP_BODY_BYTES,
          onerror: (err) => {
            console.error('[worker-mcp] error:', err.message);
          },
        }
      );

      const res = await handler.fetch(request);
      return withHeaders(res, corsHeaders);
    }

    // 2. Public read-only static API (/api/*) — prevent SPA HTML fallback for missing API paths
    if (url.pathname.startsWith('/api/')) {
      if (request.method === 'OPTIONS') {
        return new Response(null, {
          status: 204,
          headers: {
            'Access-Control-Allow-Origin': '*',
            'Access-Control-Allow-Methods': 'GET, HEAD, OPTIONS',
            'Access-Control-Max-Age': '86400',
          },
        });
      }
      if (request.method !== 'GET' && request.method !== 'HEAD') {
        return jsonError(405, 'Method not allowed', { Allow: 'GET, HEAD, OPTIONS' });
      }
      if (!url.pathname.startsWith('/api/v1/') || !url.pathname.endsWith('.json')) {
        return jsonError(404, 'API resource not found');
      }

      const assetRes = await env.ASSETS.fetch(request);
      const contentType = assetRes.headers.get('Content-Type') ?? '';
      if (!assetRes.ok || !contentType.includes('application/json')) {
        return jsonError(404, 'API resource not found');
      }
      return withHeaders(assetRes, {
        'Access-Control-Allow-Origin': '*',
        'Cache-Control': 'public, max-age=300',
        'X-Content-Type-Options': 'nosniff',
      });
    }

    // 3. Static SPA & AI discovery files (/llms.txt, /llms-full.txt, /openapi.json, /robots.txt, website)
    return env.ASSETS.fetch(request);
  },
};
