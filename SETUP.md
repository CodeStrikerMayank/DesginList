# Complete Setup Guide — All Devices & AI Clients

Connect your AI coding assistant, IDE, CLI, or browser to the **live DesignList / StyleLab Design Engine** in under 60 seconds — or run it locally / self-host on your own Cloudflare account.

**Live Production Endpoints (Public Read-Only):**
- **Interactive Design Studio (Humans):** https://desginlist.rexclave66.workers.dev/
- **Remote MCP Server (Streamable HTTP):** https://desginlist.rexclave66.workers.dev/mcp
- **LLM Discovery Index:** https://desginlist.rexclave66.workers.dev/llms.txt
- **Full AI Reference Dump:** https://desginlist.rexclave66.workers.dev/llms-full.txt
- **OpenAPI 3.1 Spec:** https://desginlist.rexclave66.workers.dev/openapi.json
- **Static JSON Catalog:** https://desginlist.rexclave66.workers.dev/api/v1/catalog.json

---

## Quick Decision Matrix

| Your Setup | Recommended Method | Zero Clone? | Works Offline? |
| :--- | :--- | :---: | :---: |
| **Antigravity / Cursor / Windsurf / VS Code / Claude Code** | [Path 1: Live Remote MCP (`/mcp`)](#path-1-live-remote-mcp-recommended--zero-install) | Yes | No |
| **Claude Desktop (Windows / macOS) without remote URL support** | [Path 1B: Remote MCP via `mcp-remote`](#claude-desktop-windows--macos--via-mcp-remote) | Yes | No |
| **Air-gapped / Local Laptop / Custom Edits** | [Path 2: Local stdio MCP (`server/index.mjs`)](#path-2-local-stdio-mcp-server-offline--all-oses) | No (clone) | Yes |
| **Skill-based Agents (Antigravity / Claude Code / Codex)** | [Path 3: Agent Skill Drop-In](#path-3-agent-skill-zero-server) | No (copy folder) | Yes |
| **ChatGPT / Mobile / Web Fetch Bots** | [Path 4: AI-Readable Web Endpoints](#path-4-web--mobile--chatgpt--fetch-agents) | Yes | No |

---

## Path 1: Live Remote MCP (Recommended — Zero Install)

Works on **Windows, macOS, and Linux** with zero cloning, zero `node_modules`, and automatic updates.

### 1. Antigravity IDE & CLI
- **Windows:** `%USERPROFILE%\.gemini\antigravity\mcp_config.json` (or `.agy\mcp.json` in your project)
- **macOS / Linux:** `~/.gemini/antigravity/mcp_config.json` (or `.agy/mcp.json` in your project)

```json
{
  "mcpServers": {
    "ui-design-engine": {
      "url": "https://desginlist.rexclave66.workers.dev/mcp"
    }
  }
}
```

### 2. Cursor
- **Windows:** `%USERPROFILE%\.cursor\mcp.json`
- **macOS / Linux:** `~/.cursor/mcp.json` (or `.cursor/mcp.json` per workspace)

```json
{
  "mcpServers": {
    "ui-design-engine": {
      "url": "https://desginlist.rexclave66.workers.dev/mcp"
    }
  }
}
```

### 3. Windsurf
- **Windows:** `%USERPROFILE%\.codeium\windsurf\mcp_config.json`
- **macOS / Linux:** `~/.codeium/windsurf/mcp_config.json`

```json
{
  "mcpServers": {
    "ui-design-engine": {
      "serverUrl": "https://desginlist.rexclave66.workers.dev/mcp"
    }
  }
}
```

### 4. VS Code (GitHub Copilot / MCP)
Create `.vscode/mcp.json` in your workspace (works identically on Windows, macOS, and Linux):

```json
{
  "servers": {
    "ui-design-engine": {
      "type": "http",
      "url": "https://desginlist.rexclave66.workers.dev/mcp"
    }
  }
}
```

### 5. Claude Code (CLI — Windows, macOS, Linux)
Run one command in your terminal:

```bash
claude mcp add --transport http ui-design-engine https://desginlist.rexclave66.workers.dev/mcp
```

### 6. Gemini CLI
Edit `~/.gemini/settings.json` (Windows: `%USERPROFILE%\.gemini\settings.json`):

```json
{
  "mcpServers": {
    "ui-design-engine": {
      "httpUrl": "https://desginlist.rexclave66.workers.dev/mcp"
    }
  }
}
```

### 7. Claude Desktop (Windows & macOS) — via `mcp-remote`
If your version of Claude Desktop expects a local `command` instead of a direct `url`, use `mcp-remote` (requires Node.js 20+):

- **Windows:** `%APPDATA%\Claude\claude_desktop_config.json`
- **macOS:** `~/Library/Application Support/Claude/claude_desktop_config.json`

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
> **Windows PowerShell tip:** If running `npx` directly in PowerShell shows `running scripts is disabled`, use `npx.cmd` or run `Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned` once.

---

## Path 2: Local stdio MCP Server (Offline / All OSes)

Run the MCP server completely locally over `stdio` with zero network calls.

### Step 1: Clone & Install (Windows, macOS, Linux)

```bash
git clone https://github.com/CodeStrikerMayank/DesginList.git
cd DesginList
npm ci --ignore-scripts
npm --prefix server ci --ignore-scripts
```
*(Windows PowerShell without changing ExecutionPolicy: use `npm.cmd` instead of `npm`.)*

### Step 2: Point Your Client to `server/index.mjs`

- **Windows** (`%APPDATA%\Claude\claude_desktop_config.json`, `%USERPROFILE%\.gemini\antigravity\mcp_config.json`, or `%USERPROFILE%\.cursor\mcp.json`):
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

- **macOS** (`~/Library/Application Support/Claude/claude_desktop_config.json`, `~/.gemini/antigravity/mcp_config.json`, or `~/.cursor/mcp.json`):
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

- **Linux** (`~/.gemini/antigravity/mcp_config.json` or `~/.cursor/mcp.json`):
  ```json
  {
    "mcpServers": {
      "ui-design-engine": {
        "command": "node",
        "args": ["/home/youruser/DesginList/server/index.mjs"]
      }
    }
  }
  ```

### Step 3: Verify Locally with MCP Inspector

```bash
npx -y @modelcontextprotocol/inspector --cli node server/index.mjs --method tools/list
```

---

## Path 3: Agent Skill (Zero-Server)

Drop `skills/ui-design-engine` into your agent's skills directory so it discovers the 28 core styles, 32 palettes, 14 blueprints, 96 motion effects, and 4 audit rubrics natively:

- **Windows (PowerShell):**
  ```powershell
  Copy-Item -Recurse -Force ".\skills\ui-design-engine" "$HOME\.gemini\config\skills\ui-design-engine"
  ```
- **macOS / Linux:**
  ```bash
  cp -r ./skills/ui-design-engine ~/.gemini/config/skills/ui-design-engine
  ```
*(For Claude Code skills, copy into `~/.claude/skills/ui-design-engine`.)*

---

## Path 4: Web / Mobile / ChatGPT / Fetch Agents

Any browser-based assistant or mobile app that can read URLs (ChatGPT, Claude Web, Perplexity, etc.) can explore the library directly without MCP:

1. Point the agent to **`https://desginlist.rexclave66.workers.dev/llms.txt`** (compact index of styles, blueprints, motions, and API paths) or **`https://desginlist.rexclave66.workers.dev/llms-full.txt`** (complete prompt templates, tokens, and audit rubrics).
2. Or import **`https://desginlist.rexclave66.workers.dev/openapi.json`** (or **`/.well-known/mcp.json`**) as a read-only REST tool/Action:
   - `GET /api/v1/catalog.json`
   - `GET /api/v1/styles/{id}.json` (e.g. `minimalism.json`, `bento-grid.json`, `cyberpunk.json`)
   - `GET /api/v1/palettes.json`
   - `GET /api/v1/fonts.json`
   - `GET /api/v1/geometry.json`
   - `GET /api/v1/blueprints.json`
   - `GET /api/v1/motions.json`
   - `GET /api/v1/rubrics/{id}.json` (`better-interface`, `accessibility-review`, `find-animation-opportunities`, `bento-board-ui`)

---

## First Prompts to Try After Setup

Once connected, paste any of these into your AI agent:
1. *"Use `search_styles` for a fintech analytics dashboard, then call `compose_design_system` and give me the CSS variables, Tailwind config, and Studio link."*
2. *"Use `compose_bento` with the `bento-grid` style and `obsidian-gold` palette for a 5-card SaaS hero."*
3. *"Call `get_audit_rubric` for `accessibility-review` and audit my current React component."*
4. *"Use `open_in_studio` with `cyberpunk` and `jetbrains-terminal` so I can tweak it visually in my browser."*

---

## Self-Hosting on Your Own Cloudflare Workers Account

1. Authenticate Wrangler once:
   ```bash
   npx wrangler login
   ```
   *(Windows PowerShell without RemoteSigned enabled: use `npx.cmd -y wrangler login`.)*
2. Build the website + `/api/v1/*` + `/llms*.txt` + `/openapi.json` and deploy:
   ```bash
   npm run build
   npx wrangler deploy
   ```
3. **Optional Auth Switch (Off by Default):**
   - Set `"REQUIRE_AUTH": "true"` in `wrangler.json` and run `npx wrangler secret put MCP_AUTH_TOKEN`.
   - Clients then send `"headers": { "Authorization": "Bearer <your-token>" }`.
   - Optional env vars: `ALLOWED_ORIGINS` (comma-separated origin hostnames) and `RATE_LIMIT_MAX` (default `60` requests/60s per IP).
