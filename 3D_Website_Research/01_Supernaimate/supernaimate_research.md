# 01 — Supernaimate Motion & 3D Website Library Research

- **Source URL:** `https://www.supernaimate.com/`
- **Verification Scope:** Live HTTP `200` inspection of `/` and `/library/components` (`165 KB` SSR catalog metadata); individual prompt bodies are member-gated (`/pricing`, `/login`).

---

## 1. Executive Summary & Website Overview
Supernaimate is a motion-first AI website design and prompt library publishing **"frame by frame"** animated web recipes designed for Claude, Cursor, and Codex.

**Verified Scale & Breakdown (observed on `/` and `/library/components`):**
- **Total Designs:** `506`
- **Templates:** `154` (e.g., `/library/templates/glasswing`, `/koi-hours`, `/nightfan`, `/sunyard`, `/dustsheet`, `/violet-mind`, `/hatchdive`, `/linen-pages`, `/drop-queue`, `/glance-drop`, `/seedflock`, `/clearcoat`)
- **Components:** `122` across `3D Background`, `Button`, `Card`, `Input`, `Loader`, `Navigation`, `Text` (e.g., `Grainswitch Input` — switch/dial/fader built from grain particles; `Groove Sync Button`)
- **Sections:** `150`
- **Shaders:** `30` (routes observed in index: `greenfire`, `teal-benday`, `pine-benday`, `ink-benday`, `noon-benday`, `surf-benday`, `lava-stream`, `glacial-veil`, `damson-veil`)
- **UI Screens:** `50`

---

## 2. Classification & Filtering Taxonomy (Verified)
Supernaimate classifies every asset cleanly along **three practical dimensions** that directly prevent broken AI generations:
1. **Plan Access:** `Free` / `Premium` / `Pro & Lifetime`
2. **Media Dependency:** `Code only (no assets)` (`?assets=code-only`) / `Needs images` (`?assets=images`) / `Needs video` (`?assets=video`)
3. **Engineering Complexity:** `Quick build` / `Medium build` / `Ambitious build`

**Verified Target Tech Stack (advertised in marquee):**
`React` · `Next.js` · `Vite` · `Tailwind` · `GSAP` · `Lenis` · `three.js` · `react-three-fiber` · `WebGL` · `Framer Motion` · `Canvas` · `Shaders`.

---

## 3. Extracted Motion & Shader Archetypes
| Observed Archetype | Source Clue | Technical Reconstruction (Proposed) | Extracted into DesignList |
| :--- | :--- | :--- | :--- |
| **Grainswitch Input** | Component catalog (`Code only`) | HTML5 Canvas particle state machine morphing `[x, y]` targets across horizontal track, rotary arc, and vertical fader | Added as `grain-morph-switch` in `motionPlaybook.ts` & `EffectSandbox.tsx` |
| **Ben-Day / Halftone Shader Series** | `/shaders/teal-benday`, `pine-benday`, `ink-benday` | Fullscreen fragment shader rotating UV cells by halftone angle (`60°`) + radial luminance tone ramp | Added `halftone-swell` + *Shader Foundry* blueprint (`42nd` template) |
| **Six-Act Scroll Film Templates** | `Glasswing`, `Koi Hours`, `Nightfan`, `Sunyard` | Sticky viewport stage scrubbing normalized `scrollProgress ∈ [0,1]` across distinct visual chapters | Added `cinematic-scroll-film` blueprint (`43rd` template) |

---

## 4. Key Takeaways for Prompt Architecture
1. Always declare **media dependency upfront** (`code-only` vs external media slots) so coding agents never invent broken Unsplash/CDN URLs.
2. Specify the exact rendering layer (`WebGL2 Shader`, `Three.js R3F`, `Canvas 2D`, or `DOM + Motion`) per section rather than mixing everything globally.
3. Pair interactive micro-components (`Grainswitch`, `Groove Sync`) with tactile spring return and static `prefers-reduced-motion` fallbacks.
