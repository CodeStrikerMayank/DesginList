# Cross-Library Interaction Patterns

## 1. Non-Hijacking Spatial Scrubbing & Depth Stepper
Combine native vertical scroll listeners (`{ passive: true }`) with an explicit manual range/stepper control and chapter keyboard shortcuts (`1–6`, `ArrowUp`/`ArrowDown`). Users with trackpads, assistive tools, or touchscreens never get trapped by forced wheel velocity.

## 2. Tactile Control Transitions (`Grainswitch` & `Thermostat Dial`)
- **Grainswitch Pattern (`Supernaimate`):** Morph internal particle/dot anchors smoothly across states (Switch → Rotary Dial → Linear Fader) rather than cross-fading generic cards.
- **Physical Thermostat Pattern (`Airform One`):** Dark contrast instrument bezel (`#121315`), tabular-nums temperature readout, clear `+/-` stepped targets, and explicit mode indicators labeled honestly as interactive UI simulation.

## 3. Windowed Workspace & Book Shelf Pickups (`Sublevel` & `Ruth Heasman`)
- **Workspace Windows:** Clicking any project row opens a dedicated inspector dialog with `aria-modal="true"`, clear Close (`X` / `Esc`), and direct `Next Module ->` traversal without backing out first.
- **Oak Shelf Metaphor:** Selecting a vertical spine elevates it upward along Y, opens its cover + excerpt spread below/beside, and links keyboard navigation cleanly to previous/next volumes.
