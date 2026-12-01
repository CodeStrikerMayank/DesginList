# Cross-Library Motion Techniques Reference

## 1. Distinct Motion Personalities (Anti-Cloning Rule)
Never apply identical spring bounce or scroll timing across unrelated brands:
- **Tactile** (*Sublevel Studio*): Crisp 0ms–120ms snapping, mechanical dock compression (`translateY(1px)`), hard 0px window transitions.
- **Precise** (*Airform One*): Architectural cubic-bezier (`[0.22, 1, 0.36, 1]`), deterministic multi-layer chassis scrubbers, zero decorative bounce.
- **Literary** (*Ruth Heasman*): Airy 450ms–600ms float deltas, calm spine lift (`-10px`), zero-autoplay listening states.
- **Spatial** (*5 TEN* / *BrandNewDay Scroll Film*): Continuous forward/reverse Z-depth tracking driven smoothly by scroll ratio `p ∈ [0, 1]`.

## 2. Role-Based Separation (DesignList Standard)
Split animations into 5 orthogonal slots rather than overriding global transforms:
1. `cardHover` (spotlight, tilt, hairline border lift)
2. `buttonClick` (tactile compression, ink sweep)
3. `entrance` (staggered block arrival via `IntersectionObserver`)
4. `background` (ambient shader, halftone pulse, orbital drift, point-cloud)
5. `transition` (clip-path curtain split, spring morph, shared layout view morph)

## 3. Reduced-Motion & Reverse-Scroll Invariant
- Subscribe dynamically to `window.matchMedia('(prefers-reduced-motion: reduce)')`.
- Drive timelines from normalized scroll position (`[0..1]`), guaranteeing bidirectional reverse scrubbing without `wheel.preventDefault()`.
