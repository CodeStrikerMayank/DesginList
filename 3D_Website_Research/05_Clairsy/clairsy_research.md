# 05 — Clairsy (`clairsy.com/library/3d-motion-websites`) Research

- **Source URL:** `https://clairsy.com/library/3d-motion-websites`
- **Verification Scope:** Live HTTP `200` inspection (`417 KB` SSR page exposing `374 prompts · 37 sections` and starter prompt body); full prompt catalog beyond the free tier is Pro-gated.

---

## 1. Library Overview & Category Map (Verified)
Clairsy structures 3D & motion engineering explicitly around **production reliability & fallbacks** rather than visuals alone:
- **Primary Categories (`374` prompts across `37` subtopics):**
  - `Full 3D site templates` (17), `Hero sections` (12), `Scroll & motion effects` (9), `3D components` (9), `Backgrounds & shaders` (5), `Build helpers` (8), `Micro-interactions & UI motion` (14)
  - **Engineering Resilience Topics (10 prompts each):** `Low-end device rendering`, `WebGL context loss`, `Reduced motion alternatives`, `Animation performance budgets`, `Touch gesture controls`, `Keyboard-controlled 3D scenes`, `Progressive 3D loading`, `Accessible scroll storytelling`

---

## 2. Observed Technical Stack Specification
Directly extracted from the visible *"Full 3D site templates"* prompt spec:
> `React, Vite, TypeScript, Tailwind CSS, three.js with @react-three/fiber and @react-three/drei, and motion/react. Dark only.`

---

## 3. Engineering Guardrails Extracted into DesignList
Clairsy highlights five essential engineering sections every 3D website prompt must enforce:
1. **WebGL Context Loss Handling:** Listen to `webglcontextlost` / `webglcontextrestored` or provide an automatic 2D `<canvas>` graceful fallback (implemented in `SpatialLedShowcase.tsx`).
2. **Low-End & Mobile Particle Budgets:** Clamp `devicePixelRatio <= 2` and cut particle density on `<= 768px` viewports.
3. **Keyboard-Controlled 3D Navigation:** Bind `ArrowUp`/`ArrowDown` and chapter number keys (`1–6`) so spatial scenes are never pointer-only.
4. **Reduced-Motion Parity:** When `prefers-reduced-motion: reduce` matches, halt RAF loops and render static depth compositions.
5. **Accessible Scroll Storytelling:** Drive camera progression without locking wheel events (`no scroll hijacking`).
