# Changelog — DesignList (UI Design Studio & MCP Engine)

All notable releases for [DesignList](https://github.com/CodeStrikerMayank/DesginList) ([Live Studio](https://desginlist.rexclave66.workers.dev/)), ordered from **latest (`v1.0.0`)** to **initial release (`v0.1.0`)**.

---

## [v1.0.0] — 2026-12-01 — Zero-Trust Security Audit & Production Release

Latest hardened production release closing vulnerabilities identified across a 4-front security audit (Edge Worker, MCP & Core Engine, Frontend & Client State, and Supply Chain & CI) while preserving the full interactive Studio experience.

### Security Hardening
- **Edge Worker & Transport (`worker/index.ts`, `wrangler.json`, `public/_headers`, `public/robots.txt`):**
  - Enforced `Host` header validation (`hostHeaderValidationResponse` + hostname allowlist check) and strict exact-origin `https:` CORS checks with localhost disabled by default (`ALLOW_LOCALHOST_ORIGINS: "false"`).
  - Locked `/mcp` strictly to `POST` and `OPTIONS` (returning `405` on `GET`), blocked encoded/trailing `/mcp` path variants, and added `API_ALLOWLIST_RE` plus `304` handling on `/api/v1/*`.
  - Moved sliding-window IP rate limiting (`MAX_RATE_BUCKETS = 2000`, IPv6 `/64` grouping) **before** authentication, used SHA-256 + `timingSafeEqual` with fail-closed `503` on missing/short Bearer tokens, and capped streaming bodies at `64 KB`.
  - Added `Cache-Control: no-store`, `Vary: Origin`, HSTS, `COOP`/`CORP`, strict `Content-Security-Policy`, and `Disallow: /mcp` in `robots.txt`.
- **MCP Server & Core Engine (`core/`, `server/src/index.ts`):**
  - Converted all Zod schemas, 11 tools, and 3 prompts to `z.strictObject(...)`, blocked prototype keys (`__proto__`, `constructor`, `prototype`), bounded RGB/HSL channels and finite numeric ranges, and froze `DEFAULT_DATASET` with `deepFreeze()`.
  - Fixed `formatTailwindConfig()` multi-word font quoting via `JSON.stringify` (`"-apple-system"`), eliminated dynamic `replaceAll` template edge cases, added UTF-8 byte-safe truncation, and scrubbed internal paths/stacks from MCP error responses.
  - Configured bounded `64 KB` stdio transport buffers and graceful signal/error shutdown in `server/src/index.ts`.
- **Frontend & State (`src/`):**
  - Tightened `parseSafeCustomCss()` to single-block declarations blocking `image-set()`, `-webkit-image-set()`, `cross-fade()`, `src()`, `var()`, `//`, `/*...*/`, quotes, and protected `--bg`/`--gap` tokens while capping blur (`<= 32px`) and shadow layers (`<= 3`).
  - Validated `localStorage` bucket entries against `ThemeSchema` (`64 KB` / `50` item limit) and prevented custom styles from shadowing built-in style IDs.
- **Supply Chain, Build Scripts & CI (`.npmrc`, `scripts/`, `.github/workflows/ci.yml`):**
  - Enabled `ignore-scripts=true` in root and `server/.npmrc`, pinned `esbuild`, added `check:server`, SHA-pinned GitHub Actions with minimal permissions, added symlink/path-containment checks in build/validation scripts, and removed duplicate legacy root HTML files.
  - Added regression test coverage (23/23 Vitest tests passing, 0 `npm audit` vulnerabilities).

---

## [v0.4.0] — 2026-12-01 — Dual-Face AI Platform, Remote `/mcp`, Static API & Creator Watermark

Turned DesignList into a dual-face platform serving both human designers in the browser and AI coding agents over local stdio MCP, remote Cloudflare Worker `/mcp`, OpenAPI 3.1, and `llms.txt`.

### Highlights
- **MCP Server (`core/mcpServer.ts`, `server/index.mjs`):** Implemented 11 read-only MCP tools (`search_styles`, `get_style`, `list_palettes`, `list_font_pairs`, `recommend_font_pairing`, `list_blueprints`, `compose_design_system`, `compose_bento`, `get_audit_rubric`, etc.), resources (`designlist://catalog`, `designlist://styles/{id}`), and 3 workflow prompts built cleanly on `@modelcontextprotocol/server`.
- **Cloudflare Worker Remote `/mcp` & Static JSON API (`worker/index.ts`, `scripts/generate-web-api.mjs`):** Deployed stateless Streamable HTTP `/mcp` alongside `/openapi.json`, `/llms.txt`, `/llms-full.txt`, and `/api/v1/*` JSON endpoints.
- **Creator Watermark & Multi-Device Docs (`CreatorSignature`, `SETUP.md`, `README.md`):** Added subtle creator bio watermark for Mayank and comprehensive setup instructions across Claude Code, Cursor, Claude Desktop, VS Code, Windsurf, ChatGPT/web MCP clients, CLI/cURL, and mobile browsers.
- **Verification Infrastructure:** Added initial Vitest test suites (`core-and-mcp`, `worker-and-security`, `website-smoke`), `SECURITY.md`, and GitHub Actions CI.

---

## [v0.3.0] — 2026-12-01 — Normalized Dataset & Deterministic Core Engine

Cleanly separated and validated the entire dataset and unified prompt/token composition into shared, browser-and-Node-safe TypeScript modules.

### Highlights
- **Data Cleanups Across 28 Styles & 4 Rubrics:** Normalized catalog JSON, audit rubrics, style JSON definitions, and blueprint font references to clean UTF-8 (no BOM) and LF endings, fixing malformed/spaced prompt template prefixes.
- **Strict Data Validation & Export (`core/schemas.ts`, `scripts/validate-data.ts`, `scripts/export-data.mjs`):** Added Zod schemas, 1-to-1 catalog/style cross-checks, and deterministic `esbuild`-backed `data/generated/*.json` export (`--check` verified).
- **Shared Core Composition (`core/compose.ts`, `core/search.ts`, `core/data.ts`):** Extracted tokenized search, design token resolution, CSS/Tailwind/JSON exporters, and URL parameter sync so both the React frontend and MCP endpoints share identical outputs.

---

## [v0.2.0] — 2026-11-11 — Mobile Polish, Chrome Emblem Intro & Initial Studio Security

Focused on responsive phone/tablet ergonomics, 60fps intro polish, Cloudflare Vite compatibility, and initial client-side safety guards.

### Highlights
- **Chrome Emblem Loader v2 & 60fps Polish (`fab465b`, `7a2f375`):** Completed Chrome Emblem animation refinements, removed debug panel overhead, and optimized mobile layout smoothness.
- **Responsive Modals & Controls (`2ca4699`, `e479fcc`):** Prevented prompt/export controls from overflowing narrow phone viewports and fixed Framer Motion centering inside export modals.
- **Initial Client Hardening & Docs (`9f7a093`, `f1b480b`):** Added initial CSP, CSS sanitization, schema validation, Cloudflare SPA `wrangler.json` routing fixes, Vite 6 upgrade, and system architecture blueprint (`data.md`).

---

## [v0.1.0] — 2026-11-10 — Foundation & Interactive 3-Column Coverflow Studio

Initial launch of **DesignList / StyleLab**: a complete interactive visual UI design library and live theme customizer.

### Highlights
- **Curated Design Library (`75db31a`, `f3506a9`):** Initialized 28 distinct UI design styles, 24 color palettes, 14 typography pairings, geometry presets, 4 senior UI audit rubrics, and the NexusAI Bento Grid demo.
- **Interactive Coverflow Workspace (`3f8c30b`, `d7cab46`, `163b338`):** Built the 3-column studio workspace (left stage rail, 3D stepped Coverflow Pick/Mix/Compare/Prototype views, right token inspector), persistent saved Bucket, side-by-side comparison, live simulation preview, and AI prompt/code export panel.
- **Cloudflare Hosting Bootstrap (`87a618e`):** Configured root SPA build for instant Cloudflare deployment.
