# Security Policy & Threat Model

## Scope

DesignList is a **read-only** design intelligence platform with two interfaces backed by one pure TypeScript `core/` engine:
1. **Static React/Vite Studio** served via Cloudflare Workers Static Assets.
2. **Read-Only MCP Server** over local stdio (`server/index.mjs`) and remote stateless Streamable HTTP (`/mcp` via `worker/index.ts`), plus static JSON endpoints (`/api/v1/*`, `/llms.txt`, `/llms-full.txt`, `/openapi.json`).

---

## Deliberate Exclusions (Attack Surface Minimized)

- **No filesystem writes or mutations**: All data is pre-generated at build time (`data/generated/*.json`) and indexed in memory at startup.
- **No process spawning / shell execution**: `child_process` (`exec`, `spawn`, `execFile`) is never imported or called in `core/`, `server/`, or `worker/`. `open_in_studio` returns a validated deep-link URL instead of launching a browser.
- **No dynamic file path construction from user input**: Tools and `designlist://styles/{id}` resources perform `Map` lookups against startup-validated data (`^[a-z0-9-]+$`). Path traversal sequences (`../`, `%2e%2e`, absolute paths, null bytes) are rejected at schema validation.
- **No outbound network calls or SSRF**: Neither the stdio MCP server nor the Worker `/mcp` handler fetches URLs or accepts user-supplied URLs to fetch.
- **No stateful sessions or persistent user database**: Remote `/mcp` uses stateless Streamable HTTP (`legacy: 'stateless'`), with no Durable Objects, cookies, or session tokens.
- **No `eval` / `Function` / HTML injection**: Build scripts use `esbuild` AST bundling; the Studio applies custom CSS only via an allowlist property/value parser (`parseSafeCustomCss`) directly onto React inline `style` props (zero `dangerouslySetInnerHTML`, zero `<style>` injection).

---

## Threat Model & Mitigations

| Threat | Surface | Mitigation |
| :--- | :--- | :--- |
| **CSS / XSS Injection via Custom Styles** | Studio (`AddDesignModal`, `localStorage` import) | Strict Zod validation (`StyleDefSchema`) on import & storage load; allowlisted CSS property/value parser (`parseSafeCustomCss`) rejecting `url()`, `@import`, `expression()`, `<`, `>`; zero `dangerouslySetInnerHTML`. |
| **Inline Script / Third-Party Asset Injection** | Cloudflare Pages / Workers HTTP headers | Tightened CSP in `public/_headers`: `script-src 'self'` (no `'unsafe-inline'`), self-hosted `@fontsource` fonts (no Google Fonts origins), `img-src 'self' data:`, `object-src 'none'`, `frame-ancestors 'none'`. |
| **DNS Rebinding / Cross-Site Request Forgery** | Remote `/mcp` Worker | Strict `Origin` validation via `validateOriginHeader` (allows same host, localhost, and configured `ALLOWED_ORIGINS`; rejects `null` or unknown origins with `403`). Restricted CORS headers (`Vary: Origin`). |
| **Payload Exhaustion / DoS** | Remote `/mcp` & stdio MCP | `maxRequestBodySize` capped at `64 KB` (`413`), MCP tool responses capped at `~48 KB` with explicit truncation notice, Zod `.max()` bounds on all strings/arrays, numeric limits clamped, and per-IP sliding-window rate limiting (`429`, configurable via `RATE_LIMIT_MAX`). |
| **Error / Path Disclosure** | MCP tools & Worker API | Errors return `isError: true` or JSON `{ error }` with sanitized messages — no stack traces or filesystem paths. `/api/*` misses return JSON `404` instead of SPA HTML. |
| **Supply-Chain Tampering** | npm dependencies | Exact versions pinned in `package.json` and `server/package.json`; `package-lock.json` committed; `npm ci --ignore-scripts` enforced in CI; no custom `postinstall` scripts. |

---

## Optional Authentication (Remote `/mcp`)

Public read-only access is enabled by default (`REQUIRE_AUTH = "false"` in `wrangler.json`). To require Bearer authentication on `/mcp`:
1. Set `"REQUIRE_AUTH": "true"` in `wrangler.json`.
2. Provision the secret in Cloudflare: `wrangler secret put MCP_AUTH_TOKEN`.
3. Requests without a matching `Authorization: Bearer <token>` (verified with constant-time comparison) receive `401 Unauthorized`.

---

## Third-Party Attribution & Licensing Notice

Before public hosting, please verify licensing and attribution terms for:
1. **Audit rubrics (`data/audit-rubrics/*.json`)**:
   - `better-interface.json` (attributed to **Jakub Krehel**)
   - `find-animation-opportunities.json` (attributed to **Emil Kowalski**)
   - `accessibility-review.json` and `bento-board-ui.json` (derived from Figma community/agent skill rubrics)
2. **Derived style & skill metadata**:
   - Style token definitions (`data/styles/*.json`) and Figma community skill derivatives (`data/audit-rubrics/*.json`).

Original DesignList application code is MIT-licensed; third-party rubric content and Figma community skill derivatives retain their respective authors' attribution and terms.
