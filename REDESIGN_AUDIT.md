# DesignList 2.0 (StyleLab) — Redesign Audit & Mapping

## 1. Architecture Summary

- **Framework & Build**: React 18.3.1, TypeScript 5.9.3, Vite 6.4.6, Tailwind CSS 3.4.19 (`tailwind.config.js`), bundled fonts via `@fontsource/*` (`Space Grotesk`, `Inter Variable`, `JetBrains Mono`), icons via `lucide-react`, motion via `framer-motion` + CSS keyframes (`src/styles/motion-demos.css`).
- **State & Persistence**: Zustand store (`src/state/store.ts`) backed by `localStorage` (`stylelab_saved_bucket_v1`, `stylelab_custom_designs_v1`, `designlist_app_theme_v1`, `designlist_recent_v1`) and URL deep-link sync (`src/state/urlSync.ts`).
- **Data & Agent Surfaces**: 28 curated styles + 1 built-in custom style + 14 blueprints (43 registered styles total), 32 palettes, 14 font pairs, 5 geometry presets, 96 motion effects, and 14 read-only MCP tools (`core/mcpServer.ts`, `worker/index.ts`, `scripts/generate-web-api.mjs` -> `dist/api/v1/*.json`, `dist/llms-full.txt`, `/openapi.json`, `/.well-known/mcp.json`).

---

## 2. Screen & Feature Preservation Mapping

| Existing Screen / Feature | Owner Before | Purpose | Redesign Destination | Preservation Status |
|---|---|---|---|---|
| Intro Splash (`EmblemLoader`) | `App.tsx`, `useIntroSeen.ts` | Animated startup loader blocking entry | Removed from normal product entry flow | Intentionally removed from default entry |
| Hero Carousel & Filters | `HeroCarousel.tsx`, `StyleCard.tsx` | Discover and browse visual styles | **Explore** (`ExploreStage.tsx`) hero reel + Resource Library (`Styles` tab, search, category & sort) | Preserved & redesigned |
| Style & Token Mixer | `MixStage.tsx`, `SlotRail.tsx`, `AdvancedDrawer.tsx` | Mix styles, palettes, fonts, radii, overrides | **Studio** (`StudioWorkspace.tsx`) 3-region desktop workspace + mobile bottom-sheet inspector | Preserved & consolidated |
| Viewport Preview Toggle | `ViewportToggle.tsx` | Preview Desktop / Tablet / Mobile layouts | **Studio Toolbar** & **Full Preview** (`data-preview-viewport`) | Preserved & fixed container reflow |
| Modular Bento Controls | `BentoFeatures.tsx`, `MixStage.tsx` | Adjust columns, density, optional modules | **Studio → Layout Inspector** | Preserved |
| Blueprints & Flagship Showcases (14) | `PrototypeStage.tsx`, `BlueprintRenderer.tsx` | Interactive full-page dashboards, marketing & industry showcases | **Blueprints** header destination & **Explore → Blueprints** + **Studio → Layout** + **Full Preview** | Preserved & labeled Templates vs. Showcases |
| Generic Specimen | `Specimen.tsx` | Live token showcase (cards, buttons, inputs) | **Explore → Hero & Specimen**, **Style Detail**, **Studio** (`blueprintId === null`) | Preserved |
| Side-by-Side & Split Slider Compare | `CompareStage.tsx`, `SliderCompare.tsx`, `ScoreBadge.tsx` | Compare two design systems + AA contrast scores | **Compare** (`CompareStage.tsx`) with keyboard/range Split Slider | Preserved & improved accessibility |
| Motion Playground (96 effects, curves, recipes) | `MotionStage.tsx`, `EffectSandbox.tsx`, `MotionRoleTuner.tsx` | Preview animations, curves, recipes, and assign Studio motion roles | **Motion Lab** (`MotionStage.tsx`) + **Studio → Motion Inspector** | Preserved with viewport/tab-aware playback |
| Add / Import Design Modal | `AddDesignModal.tsx` | Visual style builder & JSON import/export | Overflow Menu / Studio Style Inspector (`+ New style`) | Preserved & themed for light/dark |
| Export Panel | `ExportPanel.tsx`, `exporters.ts`, `promptGen.ts` | CSS vars, Tailwind config, JSON, AI prompt, share URL | **Export** (`ExportStage.tsx`) | Preserved |
| AI / MCP Access Modal | `AiAccessModal.tsx` | AI chat prompt, MCP server config, JSON/OpenAPI URLs | Header `"MCP"` trigger & Export stage + Overflow menu | Preserved & themed for light/dark |
| Documentation & Updates | `llms-full.txt` | Product guidance, API surface, updates | **Documentation & Updates** (`DocsStage.tsx`) in secondary nav & footer | Added |

---

## 3. Reusable Foundation & Risks

- **Shared Primitives**: `src/components/ui/{Button,Surface,Input,index}` (`PrimaryButton`, `SecondaryButton`, `GhostButton`, `IconButton`, `Panel`, `StudioBadge`, `SearchInput`, `EmptyState`), `src/theme/ThemeScope.tsx` (scoped preview token isolation), `src/components/blueprints/BlueprintRenderer.tsx`.
- **Key Technical Risks & Mitigations**:
  1. **Shell vs. Preview Token Isolation**: Global app chrome tokens use `--color-*` (`[data-app-theme='light' | 'dark']`) while `ThemeScope` owns `--bg`, `--surface`, `--accent`, keeping user designs unaffected by app light/dark switches.
  2. **Legacy Smoke Tests (`tests/website-smoke.test.ts`)**: Legacy components (`HeroCarousel`, `MixStage`, `AdvancedDrawer`, `ExportPanel`) remain in tree while smoke imports reference them directly.
  3. **Simulated Mobile Viewport Widths**: `data-preview-viewport="mobile" | "tablet"` overrides viewport-level Tailwind grid media queries inside preview containers so simulated Mobile previews stack instead of compressing multi-column desktop grids.
