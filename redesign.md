# DESIGNIST 2.0 — MASTER REDESIGN & IMPLEMENTATION INSTRUCTIONS
## Execution brief for Google Antigravity / AI coding agents

> **Mission:** Upgrade the existing Designist 2.0 product into a premium, cohesive, fully responsive creative studio. This is a real product redesign and implementation task—not a landing-page-only redesign, not a static prototype, and not permission to discard existing features.

---

# 0. How to use this document

Treat this file as the master source of truth for the redesign.

1. Read this document completely before editing the project.
2. Inspect the existing repository, application, screenshots, routes, components, state, and interactions.
3. Use the existing Designist 2.0 UI as the source of truth for functionality and product content.
4. Use the supplied redesign reference image as visual inspiration for the new aesthetic—not as a pixel-perfect specification.
5. Create an implementation plan and feature inventory before making structural changes.
6. Implement the redesign in small, verifiable phases.
7. Run the app, inspect it in a browser, test responsive states and interactions, and fix issues before declaring completion.

**Do not stop after producing a plan, a design proposal, or a homepage mockup.** Continue through implementation and verification unless a genuine blocker prevents progress.

If the project contains an existing `detail.md`, treat it as supporting context. This `redesign.md` is the execution-focused master brief. Resolve overlap by following the more specific requirement in this document while preserving the original product's working behavior.

---

# 1. Role and quality bar

Work as a combined:

- Principal product designer
- Senior UX architect
- Senior frontend engineer
- Design-system engineer
- Responsive/mobile interaction designer
- Accessibility and QA engineer

The result should feel like a carefully art-directed, production-quality creative software product.

The quality bar is **premium SaaS product**, not a generic admin dashboard. Aim for a visual experience that feels intentional, calm, expressive, precise, and easy to understand.

The redesign must improve:

- Visual hierarchy
- Information architecture
- Navigation and discoverability
- Content grouping
- Component consistency
- Desktop and mobile usability
- Preview quality and visibility
- Light and dark themes
- Interaction feedback
- Accessibility
- Maintainability and performance

Do not chase visual novelty at the expense of usability or functionality.

---

# 2. Non-negotiable rules

1. **Preserve existing features.** Do not remove a tool, screen, action, data field, or workflow merely because it complicates the redesign.
2. **Audit before editing.** Understand the current implementation before changing architecture or styles.
3. **Do not rebuild blindly.** Reuse the existing framework, routing, data model, dependencies, and component patterns where sensible.
4. **No fake functionality.** Every visible button, tab, toggle, menu, filter, search field, preview control, and export action must work or be clearly identified as unavailable because a real dependency is missing.
5. **No static-only replacement.** Do not replace a working live preview, editor, comparison slider, or motion demo with a screenshot.
6. **Mobile is a first-class product.** Do not simply shrink desktop panels to fit a phone.
7. **Both themes must be complete.** Light and dark mode must work throughout every route, modal, dropdown, preview, and inspector.
8. **Avoid destructive refactors.** Preserve routes and deep links where possible. If a route must change, add a redirect or compatibility path when appropriate.
9. **Use real content.** Retain the existing design resources, examples, names, categories, and supported actions. Do not fill the app with invented placeholder content.
10. **Verify in a browser.** Build success alone is not enough. Inspect the actual UI at multiple viewport sizes.
11. **Do not claim tests passed unless they were run.** Report what was actually tested and what remains unverified.
12. **Keep the product recognizable.** Improve Designist 2.0; do not turn it into an unrelated template marketplace or generic analytics dashboard.

---

# 3. First task: repository and product audit

Before changing code, inspect:

- Project root and folder structure
- Framework and build system
- Routing and page composition
- Existing design tokens and global styles
- Component library and icon system
- Theme implementation and persistence
- Data sources, state management, and API integrations
- Preview rendering implementation
- Motion/animation implementation
- Export and import flows
- Existing responsive breakpoints
- Existing tests, linting, and build scripts

## 3.1 Create a feature inventory

Identify every current screen, modal, major panel, and visible interaction from the source UI and codebase.

The supplied reference shows a multi-screen product with approximately 20 screen states. Treat the screen count as an inventory hint, not a limit. Inspect the actual app and list every real screen and interaction you find.

For each screen or feature, record:

| Field | What to document |
|---|---|
| Existing name | Current screen/tool name |
| Purpose | What the user accomplishes |
| Route/location | Where it lives in the app |
| Main controls | Buttons, tabs, inputs, menus |
| Data/state | What it reads or changes |
| Dependencies | APIs, libraries, local data |
| Current behavior | Working, partial, or placeholder |
| New destination | Where it belongs after regrouping |
| Preservation notes | What must not break |

Classify each feature as:
- Working and must be preserved
- Working but needs UX improvement
- Partially implemented
- Placeholder or blocked by missing dependency
- Unclear and requires investigation

Do not silently classify a feature as unnecessary.

## 3.2 Audit deliverable

Before implementation, create a short `REDESIGN_AUDIT.md` in the project containing:

- Existing architecture summary
- Route/screen inventory
- Feature-to-new-navigation mapping
- Reusable components worth retaining
- Known technical risks
- Recommended implementation sequence

Then proceed with the implementation. Do not wait for approval for routine design decisions.

---

# 4. Product vision and information architecture

The product should feel like one connected creative environment rather than a collection of unrelated tools.

Organize the current capabilities into the following top-level areas. Adapt labels to existing terminology if needed, but preserve access to every feature.

## 4.1 Explore

Purpose: welcome users and help them discover what Designist can do.

Include:
- A concise editorial hero introducing Designist 2.0
- One primary action, such as **Open Studio**
- One secondary action, such as **Explore Library**
- A visual preview of the actual product/workspace
- Featured resources and curated collections
- Recent or recommended items where supported by existing data
- Search entry point
- A small set of clear category filters

Do not make Explore a dense dashboard or a long wall of cards. It should provide orientation and clear next steps.

## 4.2 Library

Purpose: find and explore reusable design resources.

Group existing resources into understandable categories, including:
- UI Styles
- Blueprints
- Showcases
- Other existing resource types discovered in the app

Include:
- Search
- Category filters
- Sorting where supported
- Clear active filter states
- Consistent resource cards
- Useful previews/thumbnails
- Title, short description, and category
- Empty, loading, and no-results states

Keep the resource library browsable. Do not make users understand internal implementation terminology to find a resource.

## 4.3 Studio

Purpose: the primary creation, editing, and inspection workspace.

Bring the existing tools together under one coherent Studio experience:

- Workspace overview
- Style detail, palette, and rules
- Color inspector
- Accessibility and contrast checks
- Typography pairing and scale
- Layout and modular/bento controls
- Motion inspector
- Responsive/mobile preview mode
- Variant comparison
- Accessible split slider
- Export stage
- Supported import/export formats
- AI prompt/export features, if already implemented

The Studio must feel like a focused professional workbench. Keep the preview/canvas central and make the inspector contextual. Do not expose every advanced setting simultaneously.

## 4.4 Motion Lab

Purpose: experiment with animation and interaction patterns.

Preserve all existing motion categories and demos.

Include:
- Clear category grouping
- Large, legible preview area
- Separate settings/inspector region
- Play, pause, replay, and speed controls where supported
- Code or implementation view where supported
- Mobile-friendly preview behavior
- Reduced-motion support

## 4.5 Templates & Showcase

Purpose: browse complete examples and full-page demonstrations.

Include:
- Existing templates and showcases
- Grouping by purpose or layout
- Readable preview thumbnails
- Concise descriptions
- Clear actions to inspect, open, or use an item
- Immersive full-page preview mode

Do not make preview images so small that users cannot understand what they are choosing.

## 4.6 Documentation & Updates

Purpose: provide supporting product information without competing with creation workflows.

Include:
- Existing documentation
- Changelog
- Help and product updates
- Readable content width
- Consistent navigation and headings

## 4.7 Navigation mapping

Create a clear mapping from every existing route/tool to the new sections. If a capability does not fit neatly, place it under the closest relevant section and make it discoverable through contextual navigation.

Do not hide important capabilities inside an unlabeled overflow menu.

---

# 5. Global application shell

## 5.1 Desktop navigation

Use a refined, compact sidebar or equivalent persistent navigation.

Requirements:
- Brand mark and Designist 2.0 name at the top
- Clear primary destinations
- Small, consistent icons
- Labels that are easy to scan
- Obvious active state
- Logical grouping and spacing
- Secondary links such as docs/help lower in the navigation
- Optional collapse behavior if it fits the current app architecture
- Main content area that uses screen width effectively without stretching content too far

## 5.2 Global top bar

Provide a predictable location for:
- Page/context title or breadcrumb
- Global search
- Theme switcher
- Relevant contextual actions
- Existing user/account controls, if present

Avoid filling the top bar with duplicate actions already available in the page.

## 5.3 Mobile navigation

Design a mobile navigation system from scratch.

Recommended pattern:
- Compact top bar with brand and essential actions
- Bottom navigation for the most important destinations
- A clear **More** destination/sheet for secondary destinations
- Full-screen or bottom-sheet navigation for deeper tool groups when useful

Mobile rules:
- Do not squeeze the desktop sidebar into a narrow strip.
- Do not rely on hover.
- Use large, comfortable touch targets.
- Keep the active destination obvious.
- Ensure search and theme controls remain accessible.
- Do not let navigation obscure important preview content.
- Provide clear back/close behavior for sheets and nested views.

---

# 6. Visual design direction

## 6.1 Overall aesthetic

Create a premium editorial creative-tool aesthetic:

- Calm, confident, clean, and expressive
- Strong typography and generous whitespace
- Clear alignment and deliberate visual rhythm
- Softly rounded cards and panels
- Restrained borders and shadows
- Subtle layering and depth
- Controlled blue/violet accents
- Beautiful, legible previews
- Minimal decorative noise

The supplied visual concept is a direction: a polished light/dark product shell, elegant hero, refined navigation, attractive preview cards, and phone layouts that feel designed rather than compressed.

Do not copy its layout blindly. Apply the visual language to the actual product and its real workflows.

## 6.2 Light theme

Use:
- Warm or neutral off-white app background
- White or lightly tinted surfaces
- Dark ink/navy primary text
- Muted but readable secondary text
- Soft visible borders
- Subtle elevation
- Blue-to-violet accent for primary actions and selected highlights

Avoid:
- Pure white everywhere
- Low-contrast pale gray text
- Too many gradients
- Overly bright shadows
- Decorative borders around every element

## 6.3 Dark theme

Use:
- Deep charcoal/navy background, not flat black
- Distinct background, panel, and raised surface levels
- Readable text hierarchy
- Carefully tuned muted text
- Subtle borders and separators
- Restrained blue/violet accents
- Visible selected, hover, focus, and disabled states

Do not simply invert the light palette. Tune the dark theme independently.

## 6.4 Typography

- Prefer an existing high-quality font already installed in the project.
- Use a consistent type scale.
- Give page titles a confident editorial character.
- Keep section headings smaller than page titles.
- Keep card titles and body text readable.
- Avoid tiny uppercase labels as the primary way to communicate information.
- Maintain comfortable line lengths.

## 6.5 Spacing, shape, and depth

Create shared tokens for:
- Spacing
- Border radius
- Border color
- Shadow/elevation
- Typography
- Surface colors
- Accent colors
- Breakpoints
- Motion duration/easing

Use a small, consistent set of surface and card styles. Avoid arbitrary per-screen values.

## 6.6 Color discipline

- Use one primary accent family and a limited set of semantic colors.
- Use semantic colors consistently for success, warning, error, and information.
- Do not use color alone to communicate state.
- Keep charts, code previews, and embedded workspaces theme-aware.
- Ensure preview canvases are visually distinct from app chrome.

---

# 7. Home / Explore page design

Suggested hierarchy:

1. Compact global header
2. Editorial hero with headline and short description
3. Primary and secondary actions
4. Large visual demonstration of the real product
5. Category filters
6. Curated feature/resource cards
7. Recent/recommended resources, if supported

Desktop:
- A balanced two-column hero can be used.
- Text and preview should have enough room.
- The hero should not push useful content too far below the fold.

Mobile:
- Stack in a deliberate order.
- Headline and actions first.
- Preview next, at a useful size.
- Categories and resource cards below.
- Avoid reducing a wide desktop graphic until its contents become unreadable.

---

# 8. Studio workspace: highest priority

The Studio is a complex tool and needs the most careful UX work.

## 8.1 Desktop structure

Use a stable workspace layout:
- Global application header
- Studio tool navigation/rail
- Central canvas/preview
- Contextual inspector panel

Requirements:
- The canvas is the visual focal point.
- Inspector controls are grouped into clear sections.
- Related controls use tabs or segmented navigation.
- Advanced settings can be progressively disclosed.
- Panels can collapse or adapt at smaller widths.
- The selected tool and current project context remain clear.
- Switching between related Studio tools should preserve context where practical.

## 8.2 Mobile structure

Do not use a three-column desktop layout on mobile.

Use:
- Preview-first screen
- Compact tool selector
- Dedicated inspector sheet, full-screen panel, or Controls tab
- Clear Preview / Controls switching when both cannot fit
- Sticky primary actions only when they do not obstruct the canvas
- Secondary actions in a clearly labeled overflow menu

The mobile preview must be large enough to inspect. Users must not need to close multiple panels just to see their design.

## 8.3 Responsive preview controls

Where supported by the current application, provide:
- Desktop preset
- Tablet preset
- Mobile preset
- Clear selected preset state
- Proportional scaling
- Centered preview frame
- A way to return to the actual working canvas

On phones, default to or strongly prioritize the mobile preview.

Do not fake responsive previews with static images if the current app has a real preview renderer.

---

# 9. Motion Lab design

- Group motion examples by meaningful category.
- Give each example a readable title and brief explanation.
- Keep the preview large enough to see.
- Put settings in a separate, clearly structured panel.
- Make play/pause/replay/speed controls easy to find.
- Show code only where useful and supported.
- Keep animation controls usable on touch devices.
- Respect reduced-motion preferences.
- Avoid autoplaying multiple animations simultaneously.
- Provide a clear reset state.

---

# 10. Library, card, and showcase quality

Create a consistent card system.

Each resource card should use the fields actually available in the app:
- Preview or thumbnail
- Title
- Short description
- Category/type
- Relevant status or metadata
- Clear open/inspect action

Card rules:
- Keep text readable.
- Avoid excessive badges.
- Do not make every card the same visual weight.
- Use consistent image ratios within a collection.
- Avoid clipping important content in thumbnails.
- Use clear hover/focus states.
- On mobile, use a deliberate single-column or horizontal-scroll layout; never allow accidental page overflow.

---

# 11. Responsive behavior and target sizes

Test all of these viewport widths:

| Device class | Width |
|---|---:|
| Small phone | 320–374 px |
| Standard phone | 375–430 px |
| Large phone | 431–767 px |
| Tablet | 768–1023 px |
| Desktop | 1024–1439 px |
| Wide desktop | 1440 px and above |

At every size:
- No unintended horizontal page scrolling
- No clipped primary action
- No overlapping text/icons
- No inaccessible dropdowns or dialogs
- No inspector panel that crushes the preview
- No tiny unreadable desktop UI scaled down
- No navigation hidden without an alternative
- No content trapped behind fixed bottom navigation
- No touch target that is unreasonably small

Use component-specific responsive rules rather than relying on one breakpoint for the entire application.

---

# 12. Component and design-system requirements

Create or refine reusable components for:

- Application shell
- Desktop sidebar
- Mobile navigation
- Global top bar
- Breadcrumbs/page headers
- Search
- Theme switcher
- Buttons and icon buttons
- Tabs and segmented controls
- Filter chips
- Cards and resource cards
- Preview frames
- Device/viewport switcher
- Inspector sections
- Form controls
- Dialogs and popovers
- Drawers and bottom sheets
- Empty/loading/error states
- Toasts/notifications, if supported
- Comparison slider
- Export panels
- Code preview

Use semantic theme tokens and component variants. Avoid duplicating every component for light and dark themes.

---

# 13. Interaction and behavior requirements

Every interactive element needs a defined behavior.

Verify:
- Navigation and active states
- Search open, input, results, and empty state
- Category switching
- Filters and sorting
- Tabs and segmented controls
- Theme switching and persistence
- Modal open/close and escape behavior
- Drawer/bottom-sheet behavior
- Preview viewport switching
- Preview zoom/scale, if present
- Motion playback and reset
- Comparison slider dragging and keyboard behavior
- Import/export actions
- Code copy/download actions, if present
- Form validation and feedback
- Loading, success, warning, and error states

Do not create controls that look functional but have no event handler or meaningful outcome.

If an existing capability depends on a missing backend or API:
- Do not fabricate a success response.
- Keep the limitation explicit.
- Preserve the user's ability to understand what is unavailable.
- Document the dependency in the final report.

---

# 14. Accessibility requirements

Implement practical WCAG AA-aligned accessibility.

- Readable contrast for text and controls
- Keyboard-accessible navigation and interactions
- Visible focus rings
- Semantic landmarks and heading hierarchy
- Accessible labels for icon-only buttons
- Correct dialog/sheet focus handling
- Escape key closes appropriate overlays
- Touch targets suitable for mobile
- State not communicated by color alone
- Reduced-motion support
- Useful alt text for meaningful images
- Decorative images hidden from assistive technology where appropriate
- Form labels and validation messages associated with inputs

Do not remove browser focus outlines unless replacing them with an equally visible design.

---

# 15. Performance and engineering quality

- Reuse the existing framework and conventions.
- Avoid unnecessary dependencies.
- Keep components small and maintainable.
- Centralize theme and spacing tokens.
- Avoid large inline style duplication.
- Avoid unnecessary re-renders.
- Lazy-load heavy modules where the current architecture allows it.
- Use appropriate image sizes and lazy loading.
- Avoid layout shifts when previews load.
- Keep animation effects restrained.
- Do not add an animation library for simple CSS transitions.
- Keep the initial Explore page fast.
- Preserve current API and data contracts unless changes are required.
- Do not introduce mock data in place of working product data.

---

# 16. Antigravity execution protocol

Follow this process carefully.

## Step A — Understand

1. Read this entire document.
2. Inspect the complete project.
3. Locate all supplied screenshots and visual references.
4. Run the existing app before changing it, if possible.
5. Record current routes, interactions, and known defects.
6. Identify the existing stack and available browser/testing tools.

Do not assume the app's framework or architecture.

## Step B — Plan

1. Create `REDESIGN_AUDIT.md`.
2. Create a feature preservation map.
3. Define the proposed route/navigation structure.
4. Define the shared theme token system.
5. List the files/components likely to change.
6. Identify risks and dependencies.

Make the plan actionable and concise. Then begin implementation.

## Step C — Build the foundation

1. Implement semantic theme tokens.
2. Implement the light theme.
3. Implement the dark theme.
4. Implement shared typography and spacing.
5. Implement core controls and surfaces.
6. Implement the global desktop shell.
7. Implement mobile navigation.

Verify the foundation before migrating every screen.

## Step D — Redesign the main areas

Implement in this order:

1. Explore / Home
2. Library
3. Studio shell and workspace overview
4. Style detail and palette/rules
5. Color and contrast inspector
6. Typography inspector
7. Layout/modular controls
8. Motion inspector and mobile preview
9. Variant comparison and split slider
10. Export/import stage
11. Motion Lab
12. Templates and Showcase
13. Documentation and Updates

If the real app's architecture suggests a safer order, adapt the order while preserving the same scope.

## Step E — Mobile implementation

Do not leave mobile polish until the very end.

For each major area:
- Check phone layout while implementing.
- Reflow cards and controls.
- Convert complex panels into sheets or dedicated views.
- Keep the preview visible.
- Verify navigation and back behavior.
- Test both themes on mobile.

## Step F — Browser verification

Run the actual app and use the available browser tools to inspect it.

At minimum inspect:
- Explore in light and dark mode
- Library in light and dark mode
- Studio workspace in light and dark mode
- Studio mobile preview
- Motion Lab
- Comparison view
- Export view
- Mobile navigation and More sheet
- Global search and a representative modal

Test at representative widths including 320, 375, 430, 768, 1024, 1440, and 1920 pixels when possible.

Fix issues found. Do not merely list visual defects—resolve them.

## Step G — Final verification

Run available:
- Build
- Type check
- Lint
- Unit/integration tests
- Browser interaction checks

Only run scripts that exist in the project. Do not invent test commands.

If something fails:
- Determine whether it is pre-existing or introduced by the redesign.
- Fix regressions introduced by the work.
- Report unresolved pre-existing issues clearly.

---

# 17. Visual QA checklist

For each screen, assess:

### Hierarchy
- Is the primary purpose obvious within a few seconds?
- Is the main action easy to find?
- Are related controls grouped?
- Is secondary information visually quieter?

### Composition
- Is spacing consistent?
- Are elements aligned?
- Is the page too dense or too empty?
- Is the preview large enough?
- Are card proportions consistent?

### Typography
- Are headings and body text clearly differentiated?
- Is any text too small?
- Is secondary text still readable?
- Are labels concise and understandable?

### Theme
- Does the light theme feel warm, polished, and clear?
- Does the dark theme feel intentional rather than inverted?
- Are borders and separators visible?
- Are disabled and selected states understandable?

### Responsive behavior
- Does the mobile layout feel intentionally designed?
- Is the preview useful?
- Are navigation and controls reachable?
- Is there any horizontal overflow?
- Are overlays and sheets usable?

### Interaction
- Do controls work?
- Is feedback clear?
- Can users recover from an action?
- Are keyboard and touch interactions supported?

---

# 18. Acceptance criteria — definition of done

Do not declare the redesign complete until:

- The app has a coherent, grouped information architecture.
- All existing important capabilities remain accessible.
- The product looks and feels like one connected creative platform.
- Explore has a clear editorial hierarchy and strong product preview.
- Library is searchable, filterable, and visually browsable.
- Studio has a canvas-first desktop layout.
- Studio has a useful mobile preview-first layout.
- Inspector controls are organized and contextual.
- Motion Lab is easy to explore and control.
- Comparison and export flows remain functional.
- Templates and showcases have readable previews.
- Light and dark themes are both complete.
- Theme switching works across all major screens and overlays.
- Mobile navigation is purpose-built.
- Layouts work at the target viewport sizes.
- No important screen has unintended horizontal overflow.
- Buttons and controls do not pretend to work.
- Accessibility fundamentals are in place.
- The implementation uses shared tokens and reusable components.
- Build/type/lint/tests have been run where available.
- Browser verification has been performed and defects fixed.
- Known limitations are documented honestly.

---

# 19. Required final report

When implementation is complete, provide a concise but specific report with:

1. **What changed:** summary of the redesign.
2. **New navigation:** where each major feature now lives.
3. **Feature preservation:** confirmation of existing features retained and any changes.
4. **Design system:** light/dark tokens, typography, surfaces, and component patterns.
5. **Mobile experience:** navigation, preview, inspector, and responsive behavior.
6. **Files changed:** key files and their purpose.
7. **Verification:** exact viewport sizes, routes, and interactions tested.
8. **Commands run:** build, type check, lint, and tests with actual outcomes.
9. **Known limitations:** anything blocked by missing APIs, data, or dependencies.

Do not say “everything works” without testing. Be precise about what was verified.

---

# 20. Final creative direction

The target is:

**Designist 2.0 — a refined, premium creative studio that is beautiful, understandable, and genuinely usable on desktop, tablet, and mobile.**

It should combine:
- The clarity of a well-designed modern SaaS application
- The visual care of an editorial design portfolio
- The practical organization of a professional creative workspace
- The immediacy of a live component playground
- The confidence of a mature design system

Make strong, thoughtful decisions. Avoid asking the user to approve every minor detail. Preserve the real product, improve its structure, implement the full experience, and verify the result.

**Start by auditing the existing app. Then implement the redesign—not just a plan or mockup.**
