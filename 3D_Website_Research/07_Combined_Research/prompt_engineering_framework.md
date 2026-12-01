# Unified 3D & Animated Website Prompt Engineering Framework

Synthesized from **Supernaimate**, **TattvaAI/prompt-library**, **VividSites**, **Clairsy**, and **MotionSites**, enforced via DesignList's `BLOCK_F_CREATIVE_EXECUTION_PROTOCOL`:

1. **Declare Media & Asset Boundaries Upfront:** Explicitly label `Code-only (procedural Canvas/WebGL/SVG)` vs `External assets supplied / configurable placeholders`. Never instruct agents to invent third-party video/image URLs.
2. **Enforce Token Contrast & Surface Palette:** Provide exact `#RRGGBB` hex tokens for canvas, surface, surface2, primary ink, muted metadata, primary accent, and secondary accent (validating WCAG AA >= `4.5:1` for body text).
3. **Define Distinct Motion Personality:** Name the choreography archetypes (*Tactile*, *Precise*, *Literary*, *Spatial*, *Kinetic Film*) alongside exact duration tokens, easing curves, and reverse-scroll rules.
4. **Add "Silent Failures" Engineering Guardrails:** List the exact 3–5 rendering/math pitfalls for the chosen visual engine (e.g., `fwidth()` floor grids, `sqrt(t/PI)` halftone area, `clamp` sun lighting, DPR `<= 2`, `type="module"` ordering).
5. **Require Honest Demo State & Fallbacks:** Specify keyboard navigation, mobile simplified geometry/density, `webglcontextlost` 2D fallback, and complete static `prefers-reduced-motion` support.
6. **Three-Pass Execution Loop:** Instruct the coding agent to execute **Structure Pass → Art Direction Pass → Interaction & Motion Pass** before reporting done.
