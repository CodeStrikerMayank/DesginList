# 02 — MotionPrompt Library (`TattvaAI/prompt-library`) Research

- **Source URL:** `https://github.com/TattvaAI/prompt-library` (`https://raw.githubusercontent.com/TattvaAI/prompt-library/main/src/data/prompts.ts`)
- **Verification Scope:** Full inspection of public GitHub tree (`46` files), `README.md`, `src/pages/pattern-analysis.tsx`, and all `132` entries in `src/data/prompts.ts`.

---

## 1. Repository Architecture (Verified)
The repository is a searchable React + Vite + TypeScript + Tailwind UI viewer housing `132` structured build prompts in `src/data/prompts.ts`:
- **Schema Fields per Prompt:** `id`, `title`, `description`, `content`, `components: ComponentSpec[]`, `patterns: PromptPatterns` (`colors`, `fonts`), `version`, `createdAt`, `updatedAt`, `isArchived`.
- **Built-in Meta-Analysis (`src/pages/pattern-analysis.tsx`):** Dynamically aggregates hex color frequencies, font mentions, and UI component types across all `132` specs.

---

## 2. Quantitative Palette, Font & Stack Audit (Measured Directly from `src/data/prompts.ts`)

### Top 15 Extracted Color Tokens Across All 132 Prompts
- Neutral Anchors: `#ffffff` (92), `#000000` (67), `#1a1a1a` (29), `#0a0a0a` (23), `#f5f5f5` (18), `#f0f0f0` (17), `#64748b` (14)
- **Petrol & Slate Dark Surfaces:** `#051a24` (14), `#192837` (10)
- **Velvet Indigo & Violet Accents:** `#1b133c` (10), `#7342e2` (9), `#a068ff` (9), plus `#7b39fc` & `#2b2344` in `Datacore`
- **Mossy Forest & Botanical Neutrals:** `#1f2a1d` (11), `#070b0a` / `#5ed29c`
- **Warm Parchment & Cream Paper:** `#fdf1e1` (11), `#f4f1e8` (9), `#d7e2ea` (11 mist)

### Typography Mentions Across `prompts.ts`
`Inter` (`683`), `Instrument Serif` (`100`), `DM Sans` (`21`), `Manrope` (`15`), `Plus Jakarta Sans` (`7`), `JetBrains Mono` (`4`), `Playfair Display` (`3`).

### Framework Mentions Across `prompts.ts`
`Tailwind` (`436`), `Lucide` (`193`), `framer-motion` (`41`), `GSAP` (`22`), `Lenis` (`7`), `ScrollTrigger` (`3`), `WebGL` (`1`), explicit `three.js` (`0`).

> **Critical Research Finding:** Although the repository README advertises *"132 free 3D & animated AI website prompts"*, the actual prompts rely overwhelmingly on full-bleed looping `<video>` URLs, editorial typography (`Inter` + `Instrument Serif`), glassmorphism navbars, and `framer-motion` / `GSAP` layout choreography rather than raw Three.js/GLSL code.

---

## 3. Reusable Token & Prompt Patterns Extracted into DesignList
1. **New Curated Palettes Added to `src/data/palettes.ts`:**
   - `velvet-indigo-core` (`#0B0718` / `#16102B` / `#7B39FC` / `#FF801E`)
   - `mossy-jade-zenith` (`#070B0A` / `#0E1311` / `#5ED29C` / `#60B1FF`)
   - `celestial-orrery-abyss` (`#010828` / `#0A153E` / `#64CEFB` / `#FCD34D`)
2. **Strength of `TattvaAI` Prompts:** Explicit breakpoint padding (`px-6` mobile to `px-[120px]` desktop), exact icon library attribution (`Lucide`), and crisp header/pill anatomy.
3. **Weakness Fixed in DesignList (`BLOCK_F_CREATIVE_EXECUTION_PROTOCOL`):** TattvaAI prompts often hardcode external `.mp4` CDN URLs without offline fallback or `prefers-reduced-motion` rules; DesignList upgrades every blueprint prompt to require procedural/CSS fallbacks and reduced-motion static states.
