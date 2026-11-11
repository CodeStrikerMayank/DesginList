# StyleLab — System Architecture, UI/UX & Data Blueprint (`data.md`)

Welcome to the comprehensive technical and design documentation for **StyleLab**. This document details the exact architecture, data models, state machines, animation physics, visual token systems, security measures, and component workflows that power the platform.

---

## Table of Contents
1. [Platform Vision & Architecture](#1-platform-vision--architecture)
2. [Cinematic Chrome Emblem Intro](#2-cinematic-chrome-emblem-intro)
3. [Design Token Architecture](#3-design-token-architecture)
4. [Application Stages & Workflows](#4-application-stages--workflows)
5. [Real-World Blueprint Engine](#5-real-world-blueprint-engine)
6. [Security & Hardening Protocol](#6-security--hardening-protocol)
7. [Cloudflare Deployment & Routing](#7-cloudflare-deployment--routing)
8. [Codebase Directory Index](#8-codebase-directory-index)

---

## 1. Platform Vision & Architecture

StyleLab is a visual-first **Design System Studio and AI Prompt Engine**. Rather than relying on static theme templates, StyleLab decouples web design into four independent, composable axes:

```
┌────────────────────────────────────────────────────────────────────────┐
│                          THE STYLELAB ENGINE                           │
├──────────────────┬──────────────────┬─────────────────┬────────────────┤
│ 1. Style (Look)  │ 2. Type (Font)   │ 3. Palette (Hue)│ 4. Geometry    │
│ • Archetypes     │ • FontSource API │ • WCAG Contrast │ • Radius (0-64)│
│ • Micro-borders  │ • Serifs/Monos   │ • Accessible OK │ • Depth/Shadow │
│ • Lighting/Vibe  │ • Heading/Body   │ • Token Maps    │ • Spacing/Gap  │
└──────────────────┴──────────────────┴─────────────────┴────────────────┘
                                    │
                                    ▼
       ┌─────────────────────────────────────────────────────────┐
       │                   INSTANT EXPORTERS                     │
       ├──────────────────┬──────────────────┬───────────────────┤
       │ • AI Prompt      │ • Tailwind Config│ • Pure CSS Vars   │
       │ (Cursor/Claude)  │ (tailwind.config)│ (:root variables) │
       └──────────────────┴──────────────────┴───────────────────┘
```

### Core Technologies
- **Runtime & Bundler**: Vite 6 + TypeScript 5
- **UI & Transitions**: React 18 + Tailwind CSS 3.4 + Framer Motion 11
- **State Management**: Zustand (with local storage persistence and URL synchronization)
- **Shader Graphics**: Raw WebGL (Dual-layer FBM noise smoke simulation)
- **Deployment Platform**: Cloudflare Workers / Static Assets via Wrangler

---

## 2. Cinematic Chrome Emblem Intro

The application greets visitors with a cinematic intro sequence featuring an animated chrome geometric bird emblem.

```
Timeline (Total ~2.4 seconds, skip target available at all times):
0.0s ───────── 0.3s ───────── 1.1s ───────── 1.6s ───────── 2.1s ───────── 2.4s
  │              │              │              │              │              │
  ▼              ▼              ▼              ▼              ▼              ▼
WebGL Smoke    Vaporous       Feathers       Wings Spread   Dissolve /    Smooth
Begins Flow    Condensation   Materialize    Full Flap      Ray Burst     Crossfade
```

### 2.1 The 4-Tier Ground Studio Shadow
To achieve hyper-realistic depth without artificial zoom, the bird emblem casts four dynamic, multi-layered shadows onto the white studio canvas:
1. **Direct Contact Shadow**: Intense elliptical core under the bird torso.
2. **Ambient Floor Diffusion**: Soft, wide-spread radial penumbra giving floating elevation.
3. **Left Wing Projection**: Dynamic ellipse that tracks the rotation angle and flap amplitude of the left wing.
4. **Right Wing Projection**: Mirrored dynamic ellipse tracking the right wing.

### 2.2 Flap Physics Engine (`src/components/intro/FLAP.ts` & `useFlapEngine.ts`)
- **Shoulder Pitch**: $-32^\circ$ to $+18^\circ$ arc with sinusoidal ease.
- **Elbow Bend**: Dynamic flex up to $11^\circ$ at flap apex.
- **Feather Fanning**: Asynchronous cascade across 7 wing feathers with phase offsets of $0.08\text{s}$.
- **Chrome Dynamic Glints**: Specular highlight stops traversing along linear gradients based on wing pitch.

### 2.3 WebGL Smoke Shader (`src/components/intro/SmokeShader.tsx`)
- Operates on a dedicated hardware-accelerated WebGL canvas.
- 4-octave Fractional Brownian Motion (FBM) noise.
- Decoupled from React render thrash using mutable refs (`condenseRef`, `alphaRef`) to maintain a locked 60 FPS.
- Dual-parallax layering: Slower back smoke behind the emblem, thin foreground wisps in front.

---

## 3. Design Token Architecture

All visual styling in StyleLab is governed by strict, typed design tokens that resolve dynamically into CSS Custom Properties on `ThemeScope`:

### 3.1 Token Definitions (`src/types/index.ts`)
```typescript
interface Theme {
  styleId: string;           // Maps to registered StyleDef
  paletteId: string;         // Maps to color palette
  fontId: string;            // Maps to FontPair
  geometry: GeometryTokens;  // Radius, gap, border width, shadow, blur
  motion: 'none' | 'subtle' | 'expressive';
  locks: {                   // Prevents shuffle on selected channels
    style: boolean;
    palette: boolean;
    font: boolean;
    geometry: boolean;
  };
}
```

### 3.2 Registered Archetype Variants
StyleLab provides 20+ built-in architectural styles:
- **Bento Grid**: Modular rounded tiles with clean micro-borders.
- **Neo-Brutalism**: High-contrast black outlines, hard offset drop shadows (`4px 4px 0 #000`), bold grotesque typography.
- **Glassmorphism**: Frosted translucent backdrops with ambient specular edge borders (`backdrop-filter: blur(16px)`).
- **Swiss / Bauhaus**: Strict functional grid hierarchy, asymmetrical balance, objective sans-serif typography.
- **Cyberpunk**: Dark carbon backdrops, angular geometric accents, electric neon cyan/magenta edge lighting.
- **Minimalism**: Generous whitespace, calm borders, high typography focus.
- **Retro Terminal**: Dark phosphor backdrops, CRT scanline aesthetics, amber/green monospace text.

### 3.3 Dynamic Typography Engine (`src/data/fonts.ts`)
Fonts are loaded dynamically via `@fontsource` packages only when requested:
- **Serif / Editorial**: Playfair Display, Fraunces, Source Serif 4.
- **Modern Sans**: Inter, Plus Jakarta Sans, Space Grotesk, Bricolage Grotesque, Outfit, DM Sans.
- **Monospace / Code**: JetBrains Mono, Fira Code, IBM Plex Mono, VT323, Press Start 2P.

### 3.4 Color Palettes & Accessibility (`src/data/palettes.ts` & `src/theme/contrast.ts`)
- Every palette contains tokens: `bg`, `surface`, `surface2`, `border`, `text`, `muted`, `accent`, and `accentHover`.
- Built-in WCAG 2.1 algorithm computes relative luminance:
  $$L = 0.2126 \cdot R + 0.7152 \cdot G + 0.0722 \cdot B$$
  and evaluates text-to-background contrast ratio:
  $$\text{Ratio} = \frac{L_1 + 0.05}{L_2 + 0.05}$$
- Real-time rating badges indicate:
  - **AAA** ($\ge 7.0:1$)
  - **AA** ($\ge 4.5:1$)
  - **AA-Large** ($\ge 3.0:1$)
  - **Fail** ($< 3.0:1$)

---

## 4. Application Stages & Workflows

### Stage 1: The 3D Coverflow Stage (`Pick`)
- **Stage Layout**: Centered card spotlight with smooth Framer Motion spring physics.
- **Dynamic Responsive Offsets**: Card center spacing is calculated on the fly:
  - Mobile: $\min(340\text{px}, \text{width} - 36\text{px}) + 18\text{px}$ gap.
  - Desktop: $540\text{px} + 24\text{px}$ gap.
- **Direct Actions**:
  - `Customize Style`: Enters the interactive mixing lab.
  - `Prompt`: One-tap instant copy of the AI prompt for that archetype.

### Stage 2: The 4-Channel Mixing Board (`Mix`)
- **Slot Rails**: 4 horizontally-scrollable rails corresponding to Style, Typography, Palette, and Geometry.
- **Shuffle Randomizer (🎲)**: Generates random token combinations while respecting user locks.
- **Device Viewport Toggle**: Instantly tests designs in `375px` (Mobile), `768px` (Tablet), or `100%` (Desktop) frames without horizontal overflow.
- **Prompt & Spec**: One-tap access to the complete export panel directly from the mix view.

### Stage 3: Theme Comparison (`Compare`)
- **Side-by-Side Mode**: Renders 2 or 3 saved combos in parallel grid columns.
- **Split Slider Mode**: An interactive divider handle lets users scrub left-and-right across two active themes over the same specimen.

### Stage 4: Living Prototype & Code Exporter (`Prototype`)
- Full-screen immersion mode with full interactive components (Hero, Metrics, Pricing, Feature Cards, Footer).
- **The Exporter (`ExportPanel.tsx`)**:
  - **AI Prompt**: Fully-assembled engineering specification for Cursor, Claude, v0, ChatGPT, or Antigravity.
  - **Tailwind Config**: Ready-to-paste `theme.extend` token block.
  - **CSS Variables**: Pure `:root { --bg: ... }` custom properties.
  - **Theme JSON**: Machine-readable token dictionary.
  - **Share URL**: Zero-dependency URL encoding exact token state in query parameters.

---

## 5. Real-World Blueprint Engine

StyleLab includes full-scale interactive archetype blueprints:
1. **Developer API Hub & Documentation (`bp-developer-api-hub`)**: Code specimens, endpoint pills, dark terminal outputs, syntax highlighting.
2. **SaaS Landing Page (`bp-saas-landing`)**: High-converting hero, client logos, feature bento grid, pricing tiers, social proof.
3. **E-Commerce Product Experience (`bp-ecommerce-showcase`)**: Product gallery, size chips, inventory counter, sticky checkout bar.
4. **Analytics & Metrics Dashboard (`bp-workspace-dashboard`)**: Chart visualizations, KPI metric tiles, activity table, status tags.

---

## 6. Security & Hardening Protocol

StyleLab applies enterprise-grade security standards across all user and storage inputs:

### 6.1 XSS & CSS Injection Defense (`src/theme/sanitize.ts`)
- `sanitizeCss()`: Strips all `<` and `>` brackets, blocks `javascript:`, `vbscript:`, `@import` directives, CSS `expression(...)`, and `behavior:` rules.
- Applied directly before injecting custom style rules inside `ThemeScope.tsx`.

### 6.2 Storage Validation & Tamper Resistance
- `styleRegistry.ts`: All designs parsed from `localStorage` must pass strict `isValidStyleDef()` structural validation. Malformed or script-tainted objects are discarded.
- `urlSync.ts`: URL query parameters are bounded (e.g. border radius clamped strictly between $0$ and $64$).

### 6.3 HTTP Security Headers (`public/_headers`)
Deployed automatically to Cloudflare:
```http
X-Content-Type-Options: nosniff
X-Frame-Options: DENY
X-XSS-Protection: 1; mode=block
Referrer-Policy: strict-origin-when-cross-origin
Permissions-Policy: accelerometer=(), camera=(), geolocation=(), gyroscope=(), magnetometer=(), microphone=(), payment=(), usb=()
Content-Security-Policy: default-src 'self'; script-src 'self' 'unsafe-inline' 'wasm-unsafe-eval'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' data: https://fonts.gstatic.com; img-src 'self' data: https: blob:; connect-src 'self';
```

---

## 7. Cloudflare Deployment & Routing

- **Configuration File**: `wrangler.json`
- **Routing Engine**: Built-in Single Page Application routing:
  ```json
  {
    "assets": {
      "directory": "dist",
      "not_found_handling": "single-page-application"
    }
  }
  ```
- **Redirect Collision Elimination**: Legacy `_redirects` rules (such as `/* /index.html 200`) are removed to prevent Cloudflare redirect loop code `100324`.

---

## 8. Codebase Directory Index

```
website/
├── public/
│   └── _headers                  # Cloudflare HTTP security headers & CSP
├── src/
│   ├── components/
│   │   ├── blueprints/           # Real-world page archetypes (SaaS, API, Store)
│   │   ├── carousel/             # 3D Coverflow stage & responsive StyleCards
│   │   ├── compare/              # Split slider & side-by-side theme comparator
│   │   ├── intro/                # Chrome bird emblem, WebGL smoke, flap physics
│   │   ├── mix/                  # 4-rail mixing board, drawer, viewport toggle
│   │   ├── prototype/            # Full-screen template & ExportPanel modal
│   │   └── styles/               # Add custom design modal & JSON importer
│   ├── data/
│   │   ├── blueprints.ts         # Blueprint configurations & metadata
│   │   ├── fonts.ts              # Typography pairings & Fontsource dynamic loader
│   │   ├── geometry.ts           # Radius, shadow, and border presets
│   │   ├── palettes.ts           # Curated color palettes with WCAG ratings
│   │   ├── styleRegistry.ts      # Style registry with schema validation
│   │   └── styles.ts             # 20+ core design archetypes
│   ├── state/
│   │   ├── store.ts              # Zustand global design state
│   │   └── urlSync.ts            # URL query serialization & bound clamping
│   ├── theme/
│   │   ├── applyTheme.ts         # CSS variables generator
│   │   ├── assemblePrompt.ts     # AI engineering prompt generator
│   │   ├── contrast.ts           # WCAG 2.1 contrast calculation formulas
│   │   ├── exporters.ts          # Tailwind, CSS, and JSON export helpers
│   │   ├── promptGen.ts          # Base AI design system prompt logic
│   │   ├── sanitize.ts           # XSS & CSS injection sanitizer
│   │   └── ThemeScope.tsx        # CSS variable scope container component
│   ├── App.tsx                   # Main application layout & header navigation
│   ├── main.tsx                  # React 18 DOM mount entry point
│   └── index.css                 # Base Tailwind imports & stage grid styles
├── package.json                  # Dependencies (Vite 6, React 18, Framer Motion)
├── tsconfig.json                 # TypeScript strict compiler settings
├── vite.config.ts                # Vite 6 configuration & path aliases
└── wrangler.json                 # Cloudflare Workers / Static Assets configuration
```
