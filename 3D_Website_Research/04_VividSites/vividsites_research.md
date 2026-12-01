# 04 — VividSites (`Vivvidai/vividsites`) Experimental 3D & WebGL Research

- **Source URL:** `https://github.com/Vivvidai/vividsites` (`catalog.json` + `31` `prompt.md` files)
- **Verification Scope:** Full inspection of all `31` entries in `catalog.json` and verbatim technical specs for `halftone`, `lattice`, `orrery`, `solstice`, `morpho`, `blockhaus`, and `foldworld`.

---

## 1. Library Architecture (Verified: 31 Open-Source Prompts)
Every prompt ships in `prompts/<category>/<slug>/prompt.md` plus a WebP preview in `assets/previews/<slug>.webp` and metadata in `catalog.json`:
- **Templates (`1`):** `foldworld` (Pop-Up Paper Diorama in Three.js)
- **Landing Pages (`7`):** `blockhaus` (62 live Three.js toy physics blocks), `orrery` (90,000 WebGL2 bodies on Kepler orbits), `brandnewday` (Six-act `2200vh` React Three Fiber scroll film), `graven`, `ascent`, `chalk`, `prisma`
- **3D & Interactive (`4`):** `halftone`, `lattice`, `morpho`, `strato`
- **Hero Sections (`19`):** `solstice` (WebGL2 Arctic Halo Optics), `deepfield`, `koi`, `hourglass`, `plume`, `sonor`, `verdant`, `sub2`, `knead`, `cinematic`, `frost`, `stillwater`, `rove`, `ascend`, `haven`, `terra`, `drift`, `flux`, `helio`

---

## 2. Signature Technique Breakthrough: "THE SILENT FAILURES" Guardrail Pattern
The single highest-value engineering innovation in VividSites is starting every WebGL/3D prompt with an explicit numbered list of **"SILENT FAILURES"** — mathematical mistakes LLMs routinely make unless explicitly prevented:

1. **Halftone Dot Area Math (`halftone/prompt.md`):**
   - *Rule:* **Area, not radius**, is proportional to tone: `radius = sqrt(t / PI) = 0.564 * sqrt(t)`. Offset two halftone screen layers by `60°` so print moire reads authentically and dots swell into solid ink toward the cursor.
2. **Derivative Floor Grid Anti-Aliasing (`lattice/prompt.md`):**
   - *Rule:* Never use a fixed-width `smoothstep` on receding 3D floor coordinates (it aliases into severe moire near the horizon). Compute pixel footprint via `fwidth(gridCoord)` so every grid line stays crisp (`~1px`) into infinity.
3. **True Keplerian Orbital Physics (`orrery/prompt.md`):**
   - *Rule:* Avoid constant angular spin (`angle += dt`). Apply **Kepler's Third Law** mean motion $n = k / a^{1.5}$ and solve $E - e\sin E = M$ with 4 Newton iterations seeded at $E_0 = M + e\sin M$, rotating in exact order: argument of periapsis $\rightarrow$ inclination $\rightarrow$ ascending node.
4. **Continuous Halo & Deferred Module Script Order (`solstice/prompt.md`):**
   - *Rule:* Never shade directional glow using discontinuous `sign(uv.x - sunX)` (it cuts a hard vertical seam through the frame). Use `clamp((sunX - uv.x) * 4.0, -1.0, 1.0)` and load `type="module"` scripts so `<script type="x-shader">` tags parse before lookup.

---

## 3. Direct Integrations Shipped into DesignList
All four signature WebGL/Canvas techniques above (`halftone-swell`, `perspective-lattice`, `kepler-orrery`, `solstice` continuous halo optics) have been extracted into:
- **Motion Playbook Effects (`src/data/motionPlaybook.ts`, `EffectSandbox.tsx`)**
- **Palette #29 (`arctic-halo-solstice`)** & **Palette #32 (`celestial-orrery-abyss`)**
- **42nd Template (`vivid-shader-foundry`)** featuring an interactive **"Show Silent Failure Guards"** math debugger toggle alongside live Canvas renderers.
- **43rd Template (`cinematic-scroll-film`)** adapting `BrandNewDay`'s six-act camera journey.
