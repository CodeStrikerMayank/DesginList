# 06 — MotionSites (`https://motionsites.co/`) Research

- **Source URL:** `https://motionsites.co/`
- **Verification Scope:** Live HTTP `200` inspection (`377 KB` SSR gallery listing category filters, prompt anatomy, and showcase titles). Full prompt bodies require plan unlock.

---

## 1. Showcase Taxonomy & Observed Reference Sites (Verified)
MotionSites organizes full pages and hero/section prompts by **page role** and **industry vertical**:
- **Roles:** `Hero`, `Features`, `Pricing`, `CTA`, `Footer`, `Landing pages`, `Sections`, `Apps`
- **Verticals:** `3D`, `Interactive`, `Creative`, `SaaS`, `AI`, `Agency`, `Portfolio`, `Technology`, `Fintech`, `E-commerce`, `Fashion`, `Travel`, `Health`, `Dashboard`
- **Named Examples Observed in Live Index:**
  - `Hueform Hero Section`, `Hueform Landing Page`, `Saurian Atlas`, `Switchback`, `Aethera Studio`, `Yuzora`, `Thalassa`, `Reelmark`, `Waddle Lab`, `Halcyon Weather Risk`, `3D Milo Portfolio`, `Rotora Drone Flight`, `Oddform Collectibles`, `Lowtide Sound-Reactive Festival`, `Umbra Index — Beyond the Last Light`, `PELAGO Particle Shell`, `Sable Dusk Video Hero`, `Solen — Spatial Intelligence Copilot`

---

## 2. Verified Prompt Spec Anatomy (`Inside every prompt`)
MotionSites structures each prompt into **six concrete implementation sections**:
1. **Layout & grid:** Section order, spacing rhythm, and breakpoint column collapse.
2. **Typography:** Exact font pairings, display scale, and body weight roles.
3. **Color & surfaces:** Exact background/surface hex tokens, gradients, borders, and shadow hierarchy.
4. **Motion & timing:** Entrance sequences, scroll choreography, cubic-bezier easing, and real duration bounds.
5. **Interactions:** Hover states, cursor physics, draggable/clickable controls.
6. **Responsive behavior:** Explicit phone/tablet structural adaptations rather than scaled-down desktop layouts.

---

## 3. Application Inside DesignList
MotionSites' modular section breakdown matches DesignList's **`Real-World Blueprints`** + **MCP `compose_design_system`** architecture—allowing any AI agent or developer to inspect live tokens, pick a motion profile per role (`cardHover`, `buttonClick`, `entrance`, `background`, `transition`), and adapt colors freely instead of locking into static pages.
