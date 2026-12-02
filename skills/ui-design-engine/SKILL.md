---
name: ui-design-engine
description: Advanced UI/UX design intelligence engine. Provides 43 templates (28 core styles + 14 blueprints), 32 WCAG-verified palettes, 14 font pairings, 96 motion & shader effects, copy-paste AI prompt templates, and 4 senior audit rubrics (Jakub Krehel polish, WCAG 2.1 AA a11y, Emil Kowalski motion filter, Apple/Linear Bento layout). Trigger when asked to design, style, audit, critique, or polish interfaces, web pages, components, dashboards, or mobile apps.
---

# UI Design Engine (Progressive Disclosure)

A high-conviction, low-memory design intelligence engine. Instead of dumping dozens of design philosophies into memory, it loads only the single matching style, composed tokens, and relevant evaluation rubric on demand.

## 1. Three Integration Paths

### Path A — Local stdio MCP Server
Run locally via `node <REPO>/server/index.mjs` (read-only, zero shell/browser spawning).

**Windows** (`%APPDATA%\Claude\claude_desktop_config.json` or `%USERPROFILE%\.gemini\antigravity\mcp_config.json`):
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

**macOS** (`~/Library/Application Support/Claude/claude_desktop_config.json` or `~/.gemini/antigravity/mcp_config.json`):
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

### Path B — Remote Streamable HTTP MCP (`/mcp`)
Connect directly to the deployed Cloudflare Worker endpoint (`https://desginlist.rexclave66.workers.dev/mcp` or your custom domain `/mcp`, stateless Streamable HTTP, read-only):

**Windows / macOS (clients supporting remote Streamable HTTP)**:
```json
{
  "mcpServers": {
    "ui-design-engine": {
      "url": "https://desginlist.rexclave66.workers.dev/mcp"
    }
  }
}
```

If `REQUIRE_AUTH=true` is enabled on the Worker, pass `"headers": { "Authorization": "Bearer <MCP_AUTH_TOKEN>" }`.

### Path C — Agent Skill (Local Files, Zero Server)

**Windows (PowerShell):**
```powershell
Copy-Item -Recurse -Force "skills\ui-design-engine" "$HOME\.gemini\config\skills\ui-design-engine"
```

**macOS / Linux:**
```bash
cp -r skills/ui-design-engine ~/.gemini/config/skills/ui-design-engine
```

---

## 2. Operating Rules

1. **Progressive Disclosure First**:
   - Use MCP tools (`explore_combinations`, `search_styles`, `list_styles`, `get_style`, `compose_design_system`, `compose_bento`, `list_motion_effects`, `get_motion_effect`, `get_audit_rubric`) or read `data/catalog.json` / `references/catalog.md` first, loading only the selected style.
   - Or fetch the static read-only API: `/api/v1/catalog.json`, `/api/v1/styles/{id}.json`, `/api/v1/palettes.json`, `/api/v1/fonts.json`, `/api/v1/geometry.json`, `/api/v1/blueprints.json`, `/api/v1/motions.json`, `/api/v1/rubrics/{id}.json`, `/llms.txt`, `/llms-full.txt`.
2. **Deterministic Evidence Over Subjective Taste**:
   - Every recommended style must provide exact hex palette tokens, typefaces, geometry, and signature rules from its definition.
3. **Always Run the 4 Quality Gates**:
   - **Visual Polish**: Strict 4px/8px rhythm, aligned edges, minimum 44x44px hit targets (`better-interface`).
   - **Accessibility (WCAG 2.1 AA)**: Text contrast >= 4.5:1 (normal) or >= 3:1 (large/UI elements) (`accessibility-review`).
   - **Motion Discipline**: Only animate interactions passing the 4-question gate (`find-animation-opportunities`).
   - **Spatial Composition**: Use `compose_bento` (with style tokens) or `bento-board-ui` for modular dashboards.

---

## 3. Aesthetic Families Quick Index

| Family | Style IDs & Names | Best For |
| :--- | :--- | :--- |
| **Clean & Structured** | `01` Minimalism, `02` Swiss Design, `03` Bento Grid, `04` Editorial Design, `05` Luxury Typography, `06` Bauhaus | SaaS, documentation, publishing, high-end portfolios, conferences |
| **Soft & Tactile** | `07` Neumorphism, `08` Glassmorphism, `09` Claymorphism, `10` Skeuomorphism, `11` Ethereal, `12` Aurora Gradient | Consumer apps, music players, modern SaaS, widgets, wellness |
| **Bold & Expressive** | `13` Neo-Brutalism, `14` Maximalism, `15` Memphis, `16` Scrapbook, `17` Conceptual Sketch | Dev tools, Gen Z brands, agencies, hackathons, indie makers |
| **Retro & Digital** | `18` Pixel Art, `19` Y2K Aesthetic, `20` Vaporwave, `21` Synthwave, `22` Cybercore, `23` Cyberpunk | Gaming, crypto/web3, terminal tools, retro tech, esports |
| **Artful & Heritage** | `24` Surrealism, `25` Art Deco, `26` Victorian, `27` Bohemian, `28` Wabi-Sabi | Boutique products, ceramics, luxury hospitality, storytellers |
