# Cross-Library 3D Web Techniques Reference

## 1. Stack Decision Matrix
- **Self-Contained Shaders & Point Clouds (`Halftone`, `Lattice`, `Orrery`, `Solstice`, `5 TEN`):** Raw WebGL2 / `gl.POINTS` or fullscreen triangle fragment shaders (`< 5 KB`, zero third-party GL bundle bloat, strict CSP compliant).
- **Art-Directed Interactive Geometry (`Foldworld`, `Blockhaus`, `Airform One`):** Three.js (`RoundedBoxGeometry`, `InstancedMesh`, procedural cutaways) or lightweight orthogonal SVG/Canvas 3D projection where external `.glb` assets are unavailable.
- **Full Product Scenes (`Clairsy R3F Stack`):** React + Vite + TypeScript + `@react-three/fiber` + `@react-three/drei` + `motion/react`.

## 2. Production Guardrails (Verified Across VividSites & Clairsy)
1. **Pixel Ratio Cap:** Always clamp `Math.min(window.devicePixelRatio || 1, 2)` to protect battery and frame rate on `3x–4x` mobile screens.
2. **Mobile Particle Scaling:** Scale down point counts (`~320` on `<= 768px` vs `~860+` on desktop).
3. **Graceful Context-Loss Fallback:** Wire `webglcontextlost` handlers AND maintain a lightweight 2D Canvas or SVG geometric renderer so low-power / software-GL environments never display a black rectangle.
4. **True Keplerian Orbit Math:** Use $n = k / a^{1.5}$ and 4 Newton iterations from $E_0 = M + e\sin M$ instead of uniform angular rotation.
5. **Cleanup on Unmount:** Cancel `requestAnimationFrame`, detach ResizeObservers, and dispose WebGL buffers/programs inside `useEffect` return hooks.
