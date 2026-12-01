# Changelog — DesignList (UI Design Studio & MCP Engine)

All notable releases for [DesignList](https://github.com/CodeStrikerMayank/DesginList) ([Live Studio](https://desginlist.rexclave66.workers.dev/)), ordered from **latest (`v1.5.0`)** to **initial release (`v0.1.0`)**.

---

## [v1.5.0] — 2026-12-02 — 6-Library 3D Research Extraction (Templates 42–43, 32 Palettes, 96 Effects)

Completed live cross-library inspection across **Supernaimate**, **TattvaAI/prompt-library**, **Vivvidai/vividsites**, **Clairsy**, **MotionSites**, and **BuildMotions**, writing the verified archive under `3D_Website_Research/` and extracting its best visual systems, shaders, palettes, and scroll-film patterns into DesignList.

### Highlights
- **3D & Animated Website Research Archive (`3D_Website_Research/`):**
  - Per-source verified audit files (`01_Supernaimate` through `06_MotionSites`) + `07_Combined_Research/` synthesis guides covering GLSL anti-aliasing (`fwidth`), Keplerian physics, halftone area math, reduced-motion guardrails, and prompt structure frameworks.
- **Templates 42 & 43 (`14` Blueprints, `43` Total Registered Templates):**
  - **42nd — `vivid-shader-foundry` (`ShaderFoundryShowcase.tsx`, `shaderFoundryConfig.ts`):** Interactive 4-mode procedural Canvas shader studio (`60° Halftone Ink Well`, `Infinite Perspective Lattice`, `Keplerian Observatory Orbitals`, `Arctic 22° Solar Halo`) with a live *"Silent Failure Guards"* math debugger toggle.
  - **43rd — `cinematic-scroll-film` (`CinematicScrollFilmShowcase.tsx`, `scrollFilmConfig.ts`):** Six-act spatial scroll film (`ACT I Signal Zero` → `ACT VI Finale Ignition`) with timeline scrubber, chapter shifting lighting, and `1–6` keyboard controls.
- **4 Researched Palettes (`32` total) & 4 Live Motion Effects (`96` total):**
  - Added `arctic-halo-solstice`, `velvet-indigo-core`, `mossy-jade-zenith`, and `celestial-orrery-abyss` to `src/data/palettes.ts`.
  - Added `halftone-swell`, `perspective-lattice`, `kepler-orrery`, and `grain-morph-switch` to `motionPlaybook.ts` & `EffectSandbox.tsx`.

---

## [v1.4.0] — 2026-12-01 — Art-Directed Studio Triad (Templates 39–41) & Execution Protocol

Added three flagship art-directed interactive Blueprints (**`sublevel-studio`**, **`airform-one`**, **`ruth-heasman-bookshop`**), matching palettes (**`sublevel-monochrome`**, **`airform-swiss-stone`**, **`ruth-sky-paper`**), upgraded the **5 TEN (`spatial-led-systems`)** interactive project dossier overlay, and embedded the **Creative Development Execution Protocol** into all Blueprint prompts.

### New Templates (39th, 40th & 41st)
- **39th — Sublevel Monochrome OS (`src/components/blueprints/SublevelStudioShowcase.tsx`, `src/data/sublevelConfig.ts`):**
  - Paper White (`#F5F5F3`) & Ink Black (`#0A0A0A`) tactile computing studio with optional bypassable init sequence, live cursor coordinate header, utility command dock, interactive 3D wireframe canvas sculpture, asymmetric project workspace windows, diagnostic capabilities, principal directory, shader/typography lab, and validated terminal contact form.
- **40th — Airform One Architectural (`src/components/blueprints/AirformOneShowcase.tsx`, `src/data/airformConfig.ts`):**
  - Swiss industrial heat-pump experience featuring Residential/Multihome + EN/DE toggles, pointer-responsive procedural unit silhouette, 5-layer manual exploded engineering cutaway scrubber, sealed hydronic flow preview, dark charcoal (`#121315`) interactive thermostat dial demo, material finish swatches, and editable specification schedule.
- **41st — Ruth Heasman Bookshop (`src/components/blueprints/RuthHeasmanShowcase.tsx`, `src/data/ruthHeasmanConfig.ts`):**
  - Floating cerulean-sky (`#9BC9E8`) & Warm Paper (`#FAF6EE`) independent bookshop with pointer-tilted hardcover spines, interactive Natural Oak shelf lifting selected books into an editorial spread reader, Listening Room turntable player (zero autoplay, play/pause, scrubber, volume), Computer Room archive, and Warm Paper letter ending.
- **Prompt Engine & 5 TEN Upgrade (`core/promptBlocks.ts`, `core/compose.ts`, `SpatialLedShowcase.tsx`):**
  - Added `BLOCK_F_CREATIVE_EXECUTION_PROTOCOL` so exported & MCP blueprint prompts instruct distinct motion personalities (**Tactile**, **Precise**, **Literary**, **Spatial**) plus multi-pass quality verification; added an interactive project dossier modal to 5 TEN installations.

---

## [v1.3.0] — 2026-12-01 — 5 TEN Spatial LED Systems (38th Template)

Added the 38th template & 9th real-world interactive Blueprint (**`spatial-led-systems`**) plus a dedicated **Spatial LED Obsidian** (`#08090B` / `#1EE3CF` / `#FF2A85`) palette, inspired by 3D spatial dark-canvas LED architectural studios.

### New 38th Template & Centralized Spatial Engine
- **5 TEN — Immersive LED Systems (`src/components/blueprints/SpatialLedShowcase.tsx`, `src/data/spatialLedConfig.ts`):**
  - **Luminous Point-Cloud Tunnel Hero:** Real WebGL `gl.POINTS` GLSL bokeh & depth-haze tunnel (with 2D perspective fallback), DPR capped at `<= 2`, reduced mobile particle count, interactive scroll depth scrubber, keyboard section navigation (`1–5`, `↑`/`↓`), and `prefers-reduced-motion` static fallback.
  - **Three-Stage Process Narrative (`01 Consulting`, `02 Design Engineering`, `03 Execution & Installation`):** Oversized numerals paired with interactive wireframe CAD schematics and light angle sweeps.
  - **Featured LED Installations & BNY Studio Panel:** Interactive inspection rows for *Virginia Capitol (Interactive LED Table)*, *New Year's Eve Ball (Times Square)*, *The Strauch Hypercube*, and *AMANT (Brooklyn, NY)*, custom capabilities, Brooklyn Navy Yard calibration film frame, and a 4-field minimal inquiry form.
- **Registry, Palette & MCP Integration (`src/data/blueprints.ts`, `src/data/palettes.ts`, `BlueprintRenderer.tsx`):**
  - Added palette #25 (`spatial-led-obsidian`) and Blueprint #9 (`spatial-led-systems`), bringing total pickable studio templates to `38` across HeroCarousel, Mix, Compare, Prototype, `/api/v1/blueprints.json`, `/llms-full.txt`, and `list_blueprints` MCP tool.

---

## [v1.2.2] — 2026-12-01 — Share URL Modular Overrides & Lazy-Loaded Studio Chunks

Completed modular share-link serialization across URLs and code-split stage & vendor bundles for faster initial Studio loads.

### Share URL & Performance Polish
- **Modular Override URL Round-Trip (`core/compose.ts`, `src/state/urlSync.ts`, `src/state/store.ts`, `src/theme/exporters.ts`):**
  - Studio share links and MCP `compose_design_system` deep links now serialize custom hex overrides (`po`), typography weights/tracking (`hw`, `bw`, `tr`), geometry overrides (`sh`, `bl`, `gp`, `bdw`), and Bento modular columns/upgrades (`bc`, `bu`) with strict schema/regex validation on restore.
- **Stage Code-Splitting & Vendor Chunking (`src/App.tsx`, `vite.config.ts`):**
  - Converted secondary stages (`MixStage`, `CompareStage`, `PrototypeStage`, `MotionStage`, `AiAccessModal`) to on-demand `React.lazy` chunks with dedicated `vendor-react`, `vendor-motion`, and `vendor-icons` bundles, shrinking the initial entry chunk and syncing dynamic `{MOTION_EFFECTS.length}` footer count.

---

## [v1.2.1] — 2026-12-01 — Single-URL Gemini & AI Chatbot Catalog Exploration

Enhanced root URL rendering and content negotiation so pasting `https://desginlist.rexclave66.workers.dev/` directly into Gemini, ChatGPT, Claude, or Perplexity exposes the entire modular library in one fetch.

### AI & Chatbot URL Exploration
- **Complete Self-Contained `<noscript>` Catalog (`scripts/generate-web-api.mjs`, `index.html`):**
  - Expanded root HTML `<noscript>` fallback with all `28` styles + defaults, all `24` palettes with hex tokens, all `14` font stacks, all `8` blueprints, all `92` motion & buffering effects, all `14` MCP tools (including `explore_combinations`), URL builder syntax, and explicit non-compulsory modular rules.
- **Improved `Accept` Header Content Negotiation (`worker/index.ts`, `tests/worker-and-security.test.ts`):**
  - Root `/` now serves `/llms-full.txt` (`text/markdown`) cleanly whenever `text/markdown` is preferred ahead of `text/html` (e.g., `Accept: text/markdown, text/html;q=0.8`), while standard browsers receive HTML + `<noscript>` + HTTP `Link` discovery headers.

---

## [v1.2.0] — 2026-12-01 — Pure Modular Design Engine, Combination Explorer & Live Bento Upgrades

Major modularity upgrade turning every style, palette, font, blueprint, and Bento board into a non-compulsory starting baseline that both humans and AI agents can freely customize, remix, and extend.

### Pure Modular Engine & AI Exploration (`14 MCP Tools`)
- **New `explore_combinations` MCP Tool (`core/compose.ts`, `core/mcpServer.ts`):**
  - Ranks tailored multi-slot combinations (style + palette + typography + blueprint + motion roles + concrete upgrade ideas) from natural-language product goals so AI can explore best combinations without lock-in.
- **Modular Overrides on `compose_design_system` & `compose_bento` (`core/types.ts`, `core/schemas.ts`, `core/compose.ts`):**
  - Added optional hex `paletteOverrides`, `geometryOverrides`, `fontOverrides`, `upgrades`, and `customInstructions` on `compose_design_system`.
  - Upgraded `compose_bento` with dynamic `columns` (`2–6`), `rowHeight` (`100–320px`), per-card `colSpan`/`rowSpan`/`interactive`/`badge`/`motionHint`, `paletteOverrides`, and `upgrades`.
  - Updated prompt generation & `/llms.txt` (`scripts/generate-web-api.mjs`, `AiAccessModal.tsx`) so AI explicitly treats every preset as a remixable starting recipe rather than fixed constraints.

### Studio UI Modularity & Live Bento Customizer
- **Modular Token Mixer (`src/components/mix/AdvancedDrawer.tsx`, `src/theme/applyTheme.ts`, `src/state/store.ts`):**
  - Added live hex color pickers (`bg`, `surface`, `accent`, `accent2`, `text`, `border`), shadow depth selector (`none`, `soft`, `hard`, `glow`), surface glass blur slider (`0–32px`), heading weight/tracking controls, and one-click override reset.
- **Live Bento Grid Upgrader (`src/components/blueprints/BentoFeatures.tsx`, `src/components/prototype/ExportPanel.tsx`):**
  - Added live `2 / 3 / 4`-column layout switching and toggleable modular upgrade cards (`⌘K Command Bar`, `AI Stream Buffer`, `Multi-Region Edge Status`) directly inside the Bento board plus customizable remix upgrade chips and free-form instructions in `ExportPanel`.

---

## [v1.1.1] — 2026-12-01 — Automatic Push-to-Release Workflow & OpenAPI Version Sync

Release automation upgrade ensuring every version bump or changelog update pushed to `main` automatically tags and publishes/updates the corresponding GitHub Release with detailed notes.

### Release Automation & Versioning
- **Automatic GitHub Releases on `push` to `main` (`.github/workflows/release.yml`):**
  - Expanded `.github/workflows/release.yml` to run on `push` to `main` in addition to `v*` tag pushes.
  - Resolves `v<package.json version>` (with strict semver validation), extracts rich release notes and titles directly from `CHANGELOG.md` (with automatic `--generate-notes` fallback when no `CHANGELOG.md` section exists yet), and idempotently creates or updates the GitHub Release via `gh release create/edit` using least-privilege `contents: write` permissions and `persist-credentials: false`.
- **OpenAPI Spec & Package Version Sync (`package.json`, `package-lock.json`, `scripts/generate-web-api.mjs`):**
  - Bumped package & live OpenAPI `/openapi.json` version to `1.1.1` so Studio web API metadata stays synchronized with GitHub Releases on every push.

---

## [v1.1.0] — 2026-12-01 — 92-Effect Motion & Buffering Playground, AI Negotiation & Studio UI Upgrade

Major feature release introducing an auto-looping 92-effect Animation, Buffering & Transition Playground wired into Prototype & Mix presets, zero-config AI chat URL negotiation (`/?format=llms`, `.well-known/mcp.json`), and a studio-wide UI craft refinement.

### Motion, Buffering & Transition Playground (`92 Live Effects`)
- **Dedicated `Buffering` Category — 16 Auto-Looping Loader Patterns (`src/data/motionPlaybook.ts`, `src/components/motion/EffectSandbox.tsx`, `src/styles/motion-demos.css`):**
  - Added concentric dual counter-spinning rings (`dual-ring-buffer`), iOS/macOS 12-blade radial spinner (`ios-spinner-blade`), Material elastic stroke-dash arc (`material-dash-arc`), 3D gyroscopic atom rings (`orbital-atom-spinner`), video player seek/buffer track (`youtube-buffer-bar`), streaming sonar pulse (`netflix-pulse-ring`), multi-bone feed skeleton (`shimmer-card-skeleton`), AI typing bubble (`typing-chat-bubble`), Newton cradle momentum (`newton-cradle-dots`), coalescing blobs (`gooey-metaball-merge`), SVG infinity ribbon (`infinity-path-loop`), indeterminate viewport rail (`indeterminate-rail`), Bauhaus 3D folding tile (`hour-sand-flip`), DNA sine strand (`dna-helix-wave`), solar dual orbits (`orbiting-planets-loader`), and CLI block/braille bar (`stepped-terminal-spinner`).
- **26 Internet-Wide Animations & Transitions + Continuous Auto-Loop (`05cd141`, `44d1f12`):**
  - Added View Transitions API shared morph (`view-transition-morph`), split-screen curtain reveal (`curtain-split-reveal`), Venetian diagonal shutters (`iris-shutter-wipe`), mosaic pixel dissolve (`pixel-dissolve-grid`), iOS bottom sheet (`drawer-sheet-slide`), `⌘K` command palette spotlight (`command-palette-pop`), elastic segmented pill tabs (`pill-elastic-tabs`), social heart burst (`confetti-like-heart`), holographic prism foil (`holographic-foil-card`), soft neomorphic press (`neomorphic-soft-press`), unread badge spring (`magnetic-dock-bounce`), 3-layer Z-depth parallax (`parallax-layers-depth`), Ken Burns zoom (`ken-burns-zoom`), 3D CoverFlow stack (`carousel-coverflow-3d`), shrinking glass navbar (`sticky-shrink-navbar`), dynamic Bento grid morph (`masonry-bento-shift`), RGB slice glitch (`glitch-cyber-slice`), rolling odometer ticker (`counter-odometer`), AI stream blur-word reveal (`blur-word-stagger`), pull-to-refresh (`pull-to-refresh`), chunked file upload progress (`upload-dropzone-progress`), cross-tilted double marquee (`kinetic-marquee-tilt`), flowing fluid mesh canvas (`mesh-lava-canvas`), conic telemetry radar sweep (`sonar-radar-sweep`), refractive glass specular rim (`breathing-glass-card`), and dual stage spotlights (`spotlight-beam-hero`).
  - Replaced manual replay clutter with continuous autonomous playback loops, variable playback speed (`0.5x`, `1x`, `1.75x`), and `prefers-reduced-motion` toggle simulation.
- **5-Slot Motion Role Assigner (`MotionRoleTuner.tsx`, `PrototypeStage.tsx`):**
  - Expanded card hover (`holo-foil`), ambient background (`mesh-lava`, `radar-grid`), and blueprint/view transitions (`view-morph`, `curtain-split`), seamlessly integrated into live previews and exported CSS/Tailwind/AI build prompts.

### AI Chat Accessibility, MCP & API Expansion
- **URL Paste Compatibility & Content Negotiation (`worker/index.ts`, `AiAccessModal.tsx`, `scripts/generate-web-api.mjs`):**
  - Added root content negotiation serving clean markdown specs for AI fetchers (`Accept: text/markdown` or `/?format=llms`), published `/.well-known/mcp.json`, and updated `AiAccessModal` with 1-click prompt, Remote MCP, and API discovery copy tabs.
- **Expanded MCP Tools & Motion Catalog (`core/mcpServer.ts`, `core/data.ts`):**
  - Added `list_motion_effects` (up to `limit: 150`), `get_motion_effect`, `designlist://motions` resource (`128 KiB` compact JSON cap), and `/api/v1/motions.json` exporting all `92` effects, easings, and studio recipes.

### Studio UI Craft & Release Automation
- **Anti-AI-Slop Visual & Copy Audit (`4b5fe91`):**
  - Replaced generic gradient/indigo logo badges and competing CTAs across studio toolbars with a geometric dual-square SVG emblem synced to `--active-accent`, crisp obsidian `border-white/12` surfaces, monochrome primary actions, and authentic design-system specimen copy (`LandingTemplate.tsx`, `Specimen.tsx`).
- **Automated Tag-to-Release Workflow (`.github/workflows/release.yml`):**
  - Added SHA-pinned GitHub Actions release workflow that automatically generates GitHub Releases from `CHANGELOG.md` whenever a `v*` tag is pushed.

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
