# Cross-Library Shader & Procedural Graphics Guide

Extracted from inspected GLSL specs in `Vivvidai/vividsites` (`halftone`, `lattice`, `solstice`, `orrery`) and shader taxonomies in `supernaimate.com` (`*-benday`, `glacial-veil`):

## 1. Derivative-Anti-Aliased Infinite Lattice (`fwidth`)
Fixed `smoothstep` widths on horizon planes shimmer and alias into moire. Compute screen-space derivative width on grid coordinates:
```glsl
vec2 coord = vFloorUV * gridScale;
vec2 grid = abs(fract(coord - 0.5) - 0.5) / fwidth(coord);
float line = 1.0 - min(min(grid.x, grid.y), 1.0);
```
Pair with a pointer shockwave ring distance computed in world/floor space (`abs(length(p - pointerFloor) - pulseRadius)`) so the ring distorts along perspective depth rather than sliding flat on screen UV.

## 2. Area-Accurate 60° Halftone Ink Screen
- Rotate sample UVs by `+15°` and `-45°` (`60°` separation) to avoid harsh axis alignment.
- Tone maps to **dot area**, not radius:
  $$r = 0.564 \sqrt{t}$$
- Add a cursor radial ink-well falloff boosting `t` smoothly near pointer coordinates so dots swell cleanly into solid print ink without harsh binary thresholds.

## 3. Continuous Arctic Halo Gradient (`Solstice` Fix)
Never multiply snow/sky directional glow by discontinuous `sign(uv.x - sunX)`. Use `clamp((sunX - uv.x) * 4.0, -1.0, 1.0)` to preserve smooth atmospheric scattering across pointer sweeps.
