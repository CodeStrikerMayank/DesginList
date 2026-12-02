import {
  createMcpHandler,
  hostHeaderValidationResponse,
  localhostAllowedHostnames,
} from '@modelcontextprotocol/server';
import { getDefaultIndex } from '../core/data.js';
import { validateSafeBaseUrl } from '../core/compose.js';
import { createDesignListMcpServer } from '../core/mcpServer.js';

export interface Env {
  ASSETS: Fetcher;
  REQUIRE_AUTH?: string;
  MCP_AUTH_TOKEN?: string;
  ALLOWED_ORIGINS?: string;
  ALLOWED_HOSTS?: string;
  ALLOW_LOCALHOST_ORIGINS?: string;
  PUBLIC_ORIGIN?: string;
  RATE_LIMIT_MAX?: string;
}

const MAX_MCP_BODY_BYTES = 64 * 1024;
const RATE_WINDOW_MS = 60_000;
const DEFAULT_RATE_MAX = 60;
const MAX_RATE_BUCKETS = 2000;

const API_ALLOWLIST_RE =
  /^\/api\/v1\/(?:catalog|palettes|fonts|geometry|blueprints|motions|(?:styles|rubrics)\/[a-z0-9-]+)\.json$/;

// Best-effort per-isolate sliding-window timestamps capped at MAX_RATE_BUCKETS
const rateBuckets = new Map<string, number[]>();
const index = getDefaultIndex();
const encoder = new TextEncoder();

const BASE_SECURITY_HEADERS: Record<string, string> = {
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy':
    'accelerometer=(), camera=(), geolocation=(), gyroscope=(), magnetometer=(), microphone=(), payment=(), usb=()',
  'Strict-Transport-Security': 'max-age=31536000; includeSubDomains',
  'Content-Security-Policy': "default-src 'none'; frame-ancestors 'none'",
};

function parseCsvList(raw?: string): string[] {
  if (!raw) return [];
  return raw
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);
}

function getAllowedHosts(requestUrl: URL, env: Env): string[] {
  const configured = parseCsvList(env.ALLOWED_HOSTS).map((h) => h.toLowerCase());
  const hosts = new Set<string>(configured);

  if (env.PUBLIC_ORIGIN) {
    try {
      hosts.add(new URL(env.PUBLIC_ORIGIN).hostname.toLowerCase());
    } catch {
      // Ignore malformed PUBLIC_ORIGIN
    }
  }

  if (hosts.size === 0) {
    hosts.add(requestUrl.hostname.toLowerCase());
  }

  if (env.ALLOW_LOCALHOST_ORIGINS?.trim().toLowerCase() === 'true') {
    for (const lh of localhostAllowedHostnames()) {
      hosts.add(lh);
    }
  }
  return Array.from(hosts);
}

function getAllowedExactOrigins(requestUrl: URL, env: Env, allowedHosts: string[]): Set<string> {
  const origins = new Set<string>();

  if (env.PUBLIC_ORIGIN) {
    try {
      const pub = new URL(env.PUBLIC_ORIGIN);
      if (pub.protocol === 'https:') {
        origins.add(pub.origin);
      }
    } catch {
      // Ignore invalid PUBLIC_ORIGIN
    }
  }

  for (const host of allowedHosts) {
    if (host !== 'localhost' && host !== '127.0.0.1' && host !== '[::1]') {
      origins.add(`https://${host}`);
    }
  }

  if (origins.size === 0) {
    origins.add(requestUrl.origin);
  }

  for (const entry of parseCsvList(env.ALLOWED_ORIGINS)) {
    try {
      const normalized = entry.includes('://') ? new URL(entry) : new URL(`https://${entry}`);
      if (normalized.protocol === 'https:') {
        origins.add(normalized.origin);
      }
    } catch {
      // Ignore malformed ALLOWED_ORIGINS entry
    }
  }

  return origins;
}

function validateStrictOrigin(
  originHeader: string | null,
  allowedOrigins: Set<string>,
  allowLocalhost: boolean
): { ok: true; origin?: string } | { ok: false } {
  // Non-browser MCP clients do not send Origin
  if (originHeader === null) {
    return { ok: true };
  }
  const trimmed = originHeader.trim();
  if (!trimmed || trimmed.toLowerCase() === 'null') {
    return { ok: false };
  }

  let parsed: URL;
  try {
    parsed = new URL(trimmed);
  } catch {
    return { ok: false };
  }

  if (parsed.username || parsed.password || parsed.search || parsed.hash || parsed.pathname !== '/') {
    return { ok: false };
  }

  if (parsed.protocol === 'https:' && allowedOrigins.has(parsed.origin)) {
    return { ok: true, origin: parsed.origin };
  }

  if (
    allowLocalhost &&
    (parsed.protocol === 'http:' || parsed.protocol === 'https:') &&
    (parsed.hostname === 'localhost' || parsed.hostname === '127.0.0.1' || parsed.hostname === '[::1]')
  ) {
    return { ok: true, origin: parsed.origin };
  }

  return { ok: false };
}

async function timingSafeTokenEquals(candidate: string, expected: string): Promise<boolean> {
  const [candDigest, expDigest] = await Promise.all([
    crypto.subtle.digest('SHA-256', encoder.encode(candidate)),
    crypto.subtle.digest('SHA-256', encoder.encode(expected)),
  ]);
  // Compare fixed 32-byte SHA-256 digests so lengths never leak
  const subt = crypto.subtle as SubtleCrypto & {
    timingSafeEqual?: (a: ArrayBuffer, b: ArrayBuffer) => boolean;
  };
  if (typeof subt.timingSafeEqual === 'function') {
    return subt.timingSafeEqual(candDigest, expDigest);
  }
  const a = new Uint8Array(candDigest);
  const b = new Uint8Array(expDigest);
  let diff = 0;
  for (let i = 0; i < a.length; i++) {
    diff |= a[i] ^ b[i];
  }
  return diff === 0;
}

function expandIpv6ToHextets(ip: string): string[] {
  if (!ip.includes('::')) {
    return ip.split(':').map((g) => g.padStart(4, '0'));
  }
  const [head, tail] = ip.split('::');
  const headGroups = head ? head.split(':').filter(Boolean) : [];
  const tailGroups = tail ? tail.split(':').filter(Boolean) : [];
  const missing = Math.max(0, 8 - (headGroups.length + tailGroups.length));
  return [
    ...headGroups,
    ...Array.from({ length: missing }, () => '0'),
    ...tailGroups,
  ].map((g) => g.padStart(4, '0'));
}

function normalizeClientKey(rawIp: string | null): string {
  if (!rawIp) return 'anonymous';
  const ip = rawIp.trim().toLowerCase();
  if (!ip) return 'anonymous';
  // Collapse IPv6 clients to /64 prefix to limit rotation bypass
  if (ip.includes(':')) {
    const groups = expandIpv6ToHextets(ip).slice(0, 4);
    return `v6:${groups.join(':')}`;
  }
  return `v4:${ip}`;
}

function checkRateLimit(clientKey: string, maxRequests: number): { allowed: boolean; retryAfter: number } {
  const now = Date.now();
  const cutoff = now - RATE_WINDOW_MS;

  if (rateBuckets.size >= MAX_RATE_BUCKETS && !rateBuckets.has(clientKey)) {
    for (const [k, stamps] of rateBuckets) {
      if (stamps.length === 0 || stamps[stamps.length - 1] <= cutoff) {
        rateBuckets.delete(k);
      }
      if (rateBuckets.size < MAX_RATE_BUCKETS) break;
    }
    if (rateBuckets.size >= MAX_RATE_BUCKETS) {
      const oldestKey = rateBuckets.keys().next().value;
      if (oldestKey !== undefined) rateBuckets.delete(oldestKey);
    }
  }

  const prev = (rateBuckets.get(clientKey) ?? []).filter((ts) => ts > cutoff);
  if (prev.length >= maxRequests) {
    rateBuckets.set(clientKey, prev);
    const retryAfter = Math.max(1, Math.ceil((prev[0] + RATE_WINDOW_MS - now) / 1000));
    return { allowed: false, retryAfter };
  }

  prev.push(now);
  rateBuckets.set(clientKey, prev);
  return { allowed: true, retryAfter: 0 };
}

function buildMcpHeaders(validatedOrigin?: string): Record<string, string> {
  const headers: Record<string, string> = {
    ...BASE_SECURITY_HEADERS,
    'Cache-Control': 'no-store',
    Vary: 'Origin',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers':
      'Content-Type, Accept, Authorization, MCP-Protocol-Version, Mcp-Method, Mcp-Name',
    'Access-Control-Max-Age': '86400',
  };
  if (validatedOrigin) {
    headers['Access-Control-Allow-Origin'] = validatedOrigin;
  }
  return headers;
}

function withHeaders(response: Response, extra: Record<string, string>): Response {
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

function jsonError(status: number, message: string, extraHeaders: Record<string, string> = {}): Response {
  return new Response(JSON.stringify({ error: message }), {
    status,
    headers: {
      ...BASE_SECURITY_HEADERS,
      'Cache-Control': 'no-store',
      'Content-Type': 'application/json; charset=utf-8',
      ...extraHeaders,
    },
  });
}

async function readBoundedRequestBody(
  request: Request,
  maxBytes: number
): Promise<{ ok: true; bodyBytes: Uint8Array } | { ok: false; status: 400 | 413; message: string }> {
  const clHeader = request.headers.get('Content-Length');
  if (clHeader !== null) {
    if (!/^\d+$/.test(clHeader.trim())) {
      return { ok: false, status: 400, message: 'Invalid Content-Length header' };
    }
    if (Number(clHeader.trim()) > maxBytes) {
      return { ok: false, status: 413, message: 'Request payload too large' };
    }
  }

  if (!request.body) {
    return { ok: true, bodyBytes: new Uint8Array(0) };
  }

  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let total = 0;

  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      if (value) {
        total += value.byteLength;
        if (total > maxBytes) {
          await reader.cancel();
          return { ok: false, status: 413, message: 'Request payload too large' };
        }
        chunks.push(value);
      }
    }
  } catch {
    return { ok: false, status: 400, message: 'Malformed request body stream' };
  }

  const combined = new Uint8Array(total);
  let offset = 0;
  for (const c of chunks) {
    combined.set(c, offset);
    offset += c.byteLength;
  }
  return { ok: true, bodyBytes: combined };
}

function hasUnsafePathChars(rawPathname: string): boolean {
  return (
    rawPathname.includes('//') ||
    rawPathname.includes('..') ||
    rawPathname.includes('%') ||
    rawPathname.includes('\\')
  );
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    const rawPath = url.pathname;

    // 1. Remote stateless Streamable HTTP MCP endpoint (/mcp)
    let decodedPath = rawPath;
    try {
      decodedPath = decodeURIComponent(rawPath);
    } catch {
      decodedPath = rawPath;
    }
    const lowerDecodedPath = decodedPath.toLowerCase();
    if (
      rawPath === '/mcp' ||
      rawPath.startsWith('/mcp/') ||
      lowerDecodedPath === '/mcp' ||
      lowerDecodedPath.startsWith('/mcp/')
    ) {
      if (rawPath !== '/mcp' || hasUnsafePathChars(rawPath)) {
        return jsonError(404, 'MCP endpoint is /mcp', { Vary: 'Origin' });
      }

      const allowLocalhost = env.ALLOW_LOCALHOST_ORIGINS?.trim().toLowerCase() === 'true';
      const allowedHosts = getAllowedHosts(url, env);
      if (request.headers.get('host') !== null) {
        const hostRejected = hostHeaderValidationResponse(request, allowedHosts);
        if (hostRejected) {
          return jsonError(403, 'Forbidden host', { Vary: 'Origin' });
        }
      } else if (!allowedHosts.includes(url.hostname.toLowerCase())) {
        return jsonError(403, 'Forbidden host', { Vary: 'Origin' });
      }

      const allowedOrigins = getAllowedExactOrigins(url, env, allowedHosts);
      const originCheck = validateStrictOrigin(
        request.headers.get('Origin'),
        allowedOrigins,
        allowLocalhost
      );
      if (!originCheck.ok) {
        return jsonError(403, 'Forbidden origin', { Vary: 'Origin' });
      }

      const mcpHeaders = buildMcpHeaders(originCheck.origin);

      if (request.method === 'OPTIONS') {
        return new Response(null, { status: 204, headers: mcpHeaders });
      }

      if (request.method !== 'POST') {
        return jsonError(405, 'Method not allowed', {
          ...mcpHeaders,
          Allow: 'POST, OPTIONS',
        });
      }

      // Rate limit BEFORE authentication to throttle brute-force attempts
      const clientKey = normalizeClientKey(request.headers.get('CF-Connecting-IP'));
      const parsedMax = Number.parseInt(env.RATE_LIMIT_MAX ?? '', 10);
      const maxReqs = Number.isFinite(parsedMax) && parsedMax > 0 ? parsedMax : DEFAULT_RATE_MAX;
      const rl = checkRateLimit(clientKey, maxReqs);
      if (!rl.allowed) {
        return jsonError(429, 'Rate limit exceeded', {
          ...mcpHeaders,
          'Retry-After': String(rl.retryAfter),
        });
      }

      // Optional bearer auth switch (off by default, fail-closed on misconfiguration)
      const requireAuthFlag = (env.REQUIRE_AUTH ?? 'false').trim().toLowerCase();
      if (requireAuthFlag !== 'true' && requireAuthFlag !== 'false') {
        return jsonError(503, 'Server auth misconfigured', mcpHeaders);
      }
      if (requireAuthFlag === 'true') {
        const expected = env.MCP_AUTH_TOKEN ?? '';
        if (expected.length < 16) {
          return jsonError(503, 'Server auth token unavailable', mcpHeaders);
        }
        const auth = request.headers.get('Authorization')?.trim() ?? '';
        const match = auth.match(/^Bearer\s+(\S+)$/i);
        const token = match ? match[1] : '';
        if (!token || !(await timingSafeTokenEquals(token, expected))) {
          return jsonError(401, 'Unauthorized', {
            ...mcpHeaders,
            'WWW-Authenticate': 'Bearer realm="designlist-mcp"',
          });
        }
      }

      // Enforce hard streaming byte cap before passing to MCP handler
      const bounded = await readBoundedRequestBody(request, MAX_MCP_BODY_BYTES);
      if (!bounded.ok) {
        return jsonError(bounded.status, bounded.message, mcpHeaders);
      }

      const studioBaseUrl = validateSafeBaseUrl(env.PUBLIC_ORIGIN ?? url.origin);
      const boundedReq = new Request(request.url, {
        method: request.method,
        headers: request.headers,
        body: bounded.bodyBytes,
      });

      const handler = createMcpHandler(
        () => createDesignListMcpServer(index, { studioBaseUrl }),
        {
          legacy: 'stateless',
          responseMode: 'auto',
          maxRequestBodySize: MAX_MCP_BODY_BYTES,
          onerror: (err) => {
            console.error('[worker-mcp] error:', err.message);
          },
        }
      );

      const res = await handler.fetch(boundedReq);
      return withHeaders(res, mcpHeaders);
    }

    // 2. Public read-only static API (/api & /api/*)
    if (rawPath === '/api' || rawPath.startsWith('/api/') || hasUnsafePathChars(rawPath)) {
      const apiCorsHeaders: Record<string, string> = {
        ...BASE_SECURITY_HEADERS,
        'Cross-Origin-Resource-Policy': 'cross-origin',
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'GET, HEAD, OPTIONS',
        'Access-Control-Max-Age': '86400',
      };

      if (rawPath === '/api' || hasUnsafePathChars(rawPath)) {
        return jsonError(404, 'API resource not found', apiCorsHeaders);
      }

      if (request.method === 'OPTIONS') {
        return new Response(null, { status: 204, headers: apiCorsHeaders });
      }
      if (request.method !== 'GET' && request.method !== 'HEAD') {
        return jsonError(405, 'Method not allowed', {
          ...apiCorsHeaders,
          Allow: 'GET, HEAD, OPTIONS',
        });
      }
      if (!API_ALLOWLIST_RE.test(rawPath)) {
        return jsonError(404, 'API resource not found', apiCorsHeaders);
      }

      const assetRes = await env.ASSETS.fetch(request);
      if (assetRes.status === 304) {
        return withHeaders(assetRes, {
          ...apiCorsHeaders,
          'Cache-Control': 'public, max-age=300',
        });
      }
      const contentType = assetRes.headers.get('Content-Type') ?? '';
      if (!assetRes.ok || !contentType.includes('application/json')) {
        await assetRes.body?.cancel();
        return jsonError(404, 'API resource not found', apiCorsHeaders);
      }
      return withHeaders(assetRes, {
        ...apiCorsHeaders,
        'Cache-Control': 'public, max-age=300',
      });
    }

    // 3. Root entry: AI content negotiation + HTTP Link discovery headers for LLM fetchers
    if ((rawPath === '/' || rawPath === '/index.html') && (request.method === 'GET' || request.method === 'HEAD')) {
      const accept = (request.headers.get('Accept') ?? '').toLowerCase();
      const formatParam = url.searchParams.get('format')?.toLowerCase();
      const mdIdx = accept.indexOf('text/markdown');
      const txtIdx = accept.indexOf('text/plain');
      const htmlIdx = accept.indexOf('text/html');
      const prefersMarkdownOrText =
        (mdIdx !== -1 && (htmlIdx === -1 || mdIdx < htmlIdx)) ||
        (txtIdx !== -1 && htmlIdx === -1);
      const wantsMarkdownOrText =
        formatParam === 'llms' ||
        url.searchParams.get('ai') === '1' ||
        prefersMarkdownOrText;

      if (wantsMarkdownOrText) {
        const llmsReq = new Request(new URL('/llms-full.txt', url.origin), { method: request.method });
        const llmsRes = await env.ASSETS.fetch(llmsReq);
        if (llmsRes.ok) {
          return withHeaders(llmsRes, {
            ...BASE_SECURITY_HEADERS,
            'Content-Type': 'text/markdown; charset=utf-8',
            'Access-Control-Allow-Origin': '*',
            'Cross-Origin-Resource-Policy': 'cross-origin',
            Vary: 'Accept',
            'Cache-Control': 'public, max-age=300',
          });
        }
      }

      const spaRes = await env.ASSETS.fetch(request);
      return withHeaders(spaRes, {
        ...BASE_SECURITY_HEADERS,
        'Content-Security-Policy':
          "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; font-src 'self' data:; img-src 'self' data:; connect-src 'self'; object-src 'none'; base-uri 'self'; frame-ancestors 'none'; form-action 'self'; frame-src 'none'; child-src 'none'; worker-src 'none'; media-src 'none'; manifest-src 'none'; upgrade-insecure-requests;",
        'Cross-Origin-Opener-Policy': 'same-origin',
        'Cross-Origin-Resource-Policy': 'same-origin',
        Vary: 'Accept',
        Link: '</llms.txt>; rel="alternate"; type="text/plain", </llms-full.txt>; rel="alternate"; type="text/markdown", </openapi.json>; rel="service-desc"; type="application/json", </api/v1/catalog.json>; rel="collection", </api/v1/motions.json>; rel="collection", </mcp>; rel="mcp"',
      });
    }

    // 4. Static SPA & AI discovery files
    return env.ASSETS.fetch(request);
  },
};
