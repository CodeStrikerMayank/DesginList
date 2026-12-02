# DesignList (StyleLab) — Interactive Design Studio & AI Design Engine

> **One product with two faces:** an interactive React/Vite Design Studio for humans, and a read-only MCP server + static JSON API (`/api/v1/*`, `/llms.txt`, `/openapi.json`, `/mcp`) for AI coding agents — powered by one shared `core/` engine.  
> **Crafted by [Mayank](https://github.com/CodeStrikerMayank/DesginList).**

**Live Deployment:**
- **Design Studio UI:** https://desginlist.rexclave66.workers.dev/
- **Remote MCP Endpoint:** https://desginlist.rexclave66.workers.dev/mcp
- **AI Discovery & API:** [`/llms.txt`](https://desginlist.rexclave66.workers.dev/llms.txt) · [`/llms-full.txt`](https://desginlist.rexclave66.workers.dev/llms-full.txt) · [`/openapi.json`](https://desginlist.rexclave66.workers.dev/openapi.json) · [`/.well-known/mcp.json`](https://desginlist.rexclave66.workers.dev/.well-known/mcp.json) · [`/api/v1/catalog.json`](https://desginlist.rexclave66.workers.dev/api/v1/catalog.json)
- **Full Multi-Device & Multi-Client Setup Guide:** **[SETUP.md](SETUP.md)**

---

## Demo Video

<div align="center">
  <a href="assets/stylelab-demo.mp4">
    <img src="assets/stylelab-demo.gif" alt="StyleLab v1.5.0 Desktop Studio & AI MCP Demo" width="320" />
  </a>
  <p>
    <a href="assets/stylelab-demo.mp4"><strong>▶ Watch Full 32s Demo Reel (MP4 with Audio)</strong></a>
  </p>
</div>

---

## Quick Live Setup (All Devices & Clients)

> For full step-by-step instructions (Antigravity, Cursor, Windsurf, VS Code, Claude Desktop, Claude Code, Gemini CLI, ChatGPT/Web/Mobile, Linux, macOS, Windows, and Self-Hosting), see **[SETUP.md](SETUP.md)**.

### 1. Live Remote MCP (Windows / macOS / Linux — Zero Install)

For **Antigravity** (`~/.gemini/antigravity/mcp_config.json` or `%USERPROFILE%\.gemini\antigravity\mcp_config.json`), **Cursor** (`~/.cursor/mcp.json`), or any Streamable HTTP client:
```json
{
  "mcpServers": {
    "ui-design-engine": {
      "url": "https://desginlist.rexclave66.workers.dev/mcp"
    }
  }
}
```

For **Claude Code CLI**:
```bash
claude mcp add --transport http ui-design-engine https://desginlist.rexclave66.workers.dev/mcp
```

For **Claude Desktop (Windows & macOS)** via `mcp-remote`:
```json
{
  "mcpServers": {
    "ui-design-engine": {
      "command": "npx",
      "args": ["-y", "mcp-remote", "https://desginlist.rexclave66.workers.dev/mcp"]
    }
  }
}
```

### 2. Local stdio MCP Server (Offline / Self-Hosted)

Install dependencies once (`npm ci --ignore-scripts` and `npm --prefix server ci --ignore-scripts`; on Windows PowerShell use `npm.cmd` or enable `RemoteSigned`):

- **Windows** (`%APPDATA%\Claude\claude_desktop_config.json` or `%USERPROFILE%\.gemini\antigravity\mcp_config.json`):
  ```json
  {
    "mcpServers": {
      "ui-design-engine": {
        "command": "node",
        "args": ["C:\\path\\to\\DesginList\\server\\index.mjs"]
      }
    }
  }
  ```

- **macOS / Linux** (`~/Library/Application Support/Claude/claude_desktop_config.json` or `~/.gemini/antigravity/mcp_config.json`):
  ```json
  {
    "mcpServers": {
      "ui-design-engine": {
        "command": "node",
        "args": ["/path/to/DesginList/server/index.mjs"]
      }
    }
  }
  ```

### 3. Agent Skill (Zero-Server File Drop-In)

- **Windows (PowerShell):** `Copy-Item -Recurse -Force ".\skills\ui-design-engine" "$HOME\.gemini\config\skills\ui-design-engine"`
- **macOS / Linux:** `cp -r ./skills/ui-design-engine ~/.gemini/config/skills/ui-design-engine`

---

## Key Features

- **43 Interactive Studio Templates**: `28` core aesthetic styles across 5 families (*Clean & Structured*, *Soft & Tactile*, *Bold & Expressive*, *Retro & Digital*, *Artful & Heritage*), `1` code-custom style (`Solarpunk Utopia`), and `14` art-directed interactive blueprints.
- **32 Curated WCAG-Verified Palettes, 14 Self-Hosted Font Pairings, 5 Geometry Presets** (including `Pill 999px`), and a **96-Effect Motion & Shader Playground**.
- **4 Senior UI Audit Rubrics**:
  - `better-interface`: Polish, edge alignment, spacing rhythm, and severity ladder.
  - `accessibility-review`: WCAG 2.1 AA compliance (contrast >= 4.5:1, 44x44px hit targets, keyboard focus).
  - `find-animation-opportunities`: 4-question motion gate (<300ms speed budgets).
  - `bento-board-ui`: Asymmetric modular grid rules (`1x1`, `2x1`, `1x2`, `2x2`).
- **Single Source of Truth**: `src/data/*.ts` + `data/*.json` export deterministically into `data/generated/*.json`, consumed identically by the React UI, stdio MCP server, and Cloudflare Worker `/mcp`.

---

## Architecture

```text
DesginList/
├── core/                  # Pure TS (no DOM/React): schemas, data index, search, compose, MCP server
├── src/                   # React + Vite Interactive Design Studio
├── server/                # Local stdio MCP server (@modelcontextprotocol/server@2.4.0)
├── worker/                # Cloudflare Worker: stateless Streamable HTTP /mcp + /api/* guard
├── data/
│   ├── catalog.json       # Master 28-style index (UTF-8, LF)
│   ├── styles/            # 28 core style definitions
│   ├── audit-rubrics/     # 4 senior audit rubrics
│   └── generated/         # Deterministic export (styles, palettes, fonts, geometry, blueprints, motions)
├── scripts/               # validate-data.ts, export-data.mjs, build-server.mjs, generate-web-api.mjs
├── skills/                # Agent Skill (SKILL.md + catalog reference)
├── assets/                # README demo preview media (stylelab-demo.mp4 & stylelab-demo.gif)
├── public/                # Static headers (CSP) & robots.txt
├── SETUP.md               # Complete multi-device & multi-client setup guide
└── SECURITY.md            # Threat model and third-party rubric attribution
```

---

## MCP Surface (14 Read-Only Tools, 3 Resources, 3 Prompts)

| Tool | Purpose |
| :--- | :--- |
| `open_in_studio` | Builds a validated Studio deep-link URL (`?s=&p=&f=&r=&m=&b=`). Never launches processes. |
| `list_styles` | Lists all 28 core styles with optional `family` filter. |
| `get_style` | Returns full style tokens, rules, and prompt template by ID or slug. |
| `search_styles` | Tokenized scored search (`limit <= 10`); returns empty list + hint on no match. |
| `list_palettes` | Lists all 32 curated semantic color palettes. |
| `list_font_pairs` | Lists all 14 typography pairings. |
| `suggest_font_pairings` | Suggests typography pairings by style ID or mood keywords. |
| `list_blueprints` | Lists all 14 real-world interactive UI blueprints. |
| `compose_design_system` | Composes tokens JSON, CSS variables, Tailwind config, AI prompt, and Studio deep link. |
| `compose_bento` | Composes an asymmetric Bento grid using the chosen style and palette tokens. |
| `get_audit_rubric` | Loads one of the 4 senior UI audit rubrics. |
| `list_motion_effects` | Filters all 96 motion & shader effects by category or query. |
| `get_motion_effect` | Returns full CSS/JS implementation details for a specific motion effect ID. |
| `explore_combinations` | Recommends modular non-compulsory style, palette, font, blueprint, and motion mixes for a goal. |

- **Resources**: `designlist://catalog`, `designlist://styles/{id}`, `designlist://motions`
- **Prompts**: `build-dashboard-in-style`, `build-landing-page-in-style`, `audit-ui-with-rubric`

---

## AI-Readable Static Web API

Built into `dist/` by `npm run build` and served live at `https://desginlist.rexclave66.workers.dev`:
- `/api/v1/catalog.json`
- `/api/v1/styles/{id}.json`
- `/api/v1/palettes.json`
- `/api/v1/fonts.json`
- `/api/v1/geometry.json`
- `/api/v1/blueprints.json`
- `/api/v1/motions.json`
- `/api/v1/rubrics/{id}.json`
- `/openapi.json`, `/.well-known/mcp.json`, `/llms.txt`, `/llms-full.txt`, `/robots.txt`

---

## Development, Deployment & Verification Scripts

```bash
npm run validate:data      # Zod + cross-reference validation (catalog <-> styles <-> TS)
npm run export:data        # Regenerate data/generated/*.json deterministically
npm run check:data         # Fails if data/generated/*.json is stale
npm run build:server       # Bundle server/src/index.ts -> server/index.mjs
npm run check:server       # Fails if server/index.mjs is stale
npm run typecheck:worker   # Type-check Cloudflare Worker
npm run build              # tsc + vite build + generate /api/v1/*, /llms*.txt, /openapi.json
npm test                   # Run Vitest security, parity, website smoke, and MCP tool suite
npx wrangler deploy        # Deploy Worker (/mcp + dist/ static assets) to Cloudflare
```

---

## License

MIT License (application code). See [SECURITY.md](SECURITY.md) for threat model and third-party rubric/asset attribution notes.
