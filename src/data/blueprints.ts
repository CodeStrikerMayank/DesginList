import { Blueprint, BlueprintGroup } from '@/types';

export const BLUEPRINT_GROUPS: BlueprintGroup[] = [
  'Product UI',
  'Presentation & Story',
  'Marketing',
  'Industry Homepages',
];

export const BLUEPRINTS: Blueprint[] = [
  {
    id: 'workspace-dashboard',
    name: 'Project Workspace Dashboard',
    group: 'Product UI',
    tagline: 'Where do I resume?',
    deliverable: 'an interactive frontend prototype with explicitly labeled demo data',
    interactive: true,
    defaults: {
      palette: {
        bg: '#F6F7F9',
        surface: '#FFFFFF',
        surface2: '#F0F2F5',
        text: '#1C1F24',
        muted: '#6B7280',
        accent: '#2F5BEA',
        accent2: '#4F46E5',
        success: '#10B981',
        danger: '#EF4444',
        border: '#E3E6EB',
      },
      fontId: 'inter-modern',
      geometry: {
        radius: 8,
        gap: 16,
        borderWidth: 1,
        shadow: 'none',
        blur: 0,
      },
      motion: 'subtle',
    },
    defaultDirection: 'light neutral canvas, graphite text, cobalt accent, precise hairline separators; dense but legible hierarchy.',
    unique: {
      required: 'Show recent work, assigned tasks, deadlines and project activity with clear priorities.',
      contentPrep: 'Choose the user\'s most important daily decisions. Supply projects, assigned tasks, deadlines and activity records. Distinguish personal responsibility from general team updates.',
      layout: 'Prioritize work that needs action first, then recent projects, then supporting activity. Do not make every metric or event equally prominent; the dashboard should explain where to resume. Keep the next action clear.',
      acceptance: [
        'Distinguish personal actions from team activity and preserve empty states.',
        'Test three cases: a brand-new workspace, an overdue task, and a project with no recent activity.',
        'Do not fill empty space with fictional productivity numbers.'
      ],
    },
    blocks: ['A', 'D', 'B', 'C', 'E'],
    placeholders: ['PROJECT', 'AUDIENCE', 'APPROVED_CONTENT', 'BRAND_RULES'],
    renderer: 'WorkspaceDashboard',
  },
  {
    id: 'analytics-dashboard',
    name: 'Analytics Overview Dashboard',
    group: 'Product UI',
    tagline: 'Numbers you can trust.',
    deliverable: 'an interactive frontend prototype with labeled demo data',
    interactive: true,
    defaults: {
      palette: {
        bg: '#FAF8F4',
        surface: '#FFFFFF',
        surface2: '#F4EFEA',
        text: '#1B1B1B',
        muted: '#6B6760',
        accent: '#1F9D6B',
        accent2: '#10B981',
        success: '#1F9D6B',
        danger: '#D94848',
        border: '#E8E3DA',
      },
      fontId: 'dm-sans',
      geometry: {
        radius: 12,
        gap: 16,
        borderWidth: 1,
        shadow: 'soft',
        blur: 0,
      },
      motion: 'subtle',
    },
    defaultDirection: 'warm white, ink text, restrained mint selected states; generous spacing and simple controls.',
    unique: {
      required: 'Present a primary metric, a date range, a comparison period and supporting breakdowns.',
      contentPrep: 'Define each metric\'s unit, denominator, aggregation and date range. Prepare comparison-period values and explicit missing-data cases before choosing charts.',
      layout: 'Give the primary metric a clear place, then explain changes with relevant breakdowns. Keep the active period and comparison basis next to the values they affect.',
      extras: `Calculation rules:
- Percentage change = (current - previous) / previous x 100, shown with the sign.
- If previous is 0 or missing, show "n/a" instead of 0% or infinity.
- Missing data renders as a gap or "no data", never as zero.
- Show units and denominators next to every value.
- Negative change must be understandable without relying on color alone.`,
      acceptance: [
        'Change periods and verify every value updates consistently.',
        'Test a zero denominator, a missing day and a negative change.',
        'Empty data must not render as zero, and percentages must use the stated calculation.'
      ],
    },
    blocks: ['A', 'D', 'B', 'C', 'E'],
    placeholders: ['PROJECT', 'AUDIENCE', 'APPROVED_CONTENT', 'BRAND_RULES'],
    renderer: 'AnalyticsDashboard',
  },
  {
    id: 'story-presentation',
    name: 'Product Story Presentation',
    group: 'Presentation & Story',
    tagline: 'Six slides, one story.',
    deliverable: 'an editable HTML presentation, 16:9 canvas',
    interactive: true,
    defaults: {
      palette: {
        bg: '#FAF7EE',
        surface: '#FFFFFF',
        surface2: '#F2EDE0',
        text: '#1F1F1D',
        muted: '#737370',
        accent: '#C6F135',
        accent2: '#84CC16',
        success: '#10B981',
        danger: '#EF4444',
        border: '#E4DFCF',
      },
      fontId: 'space-grotesk',
      geometry: {
        radius: 8,
        gap: 20,
        borderWidth: 1,
        shadow: 'soft',
        blur: 0,
      },
      motion: 'subtle',
    },
    defaultDirection: 'ivory, charcoal and a single lime accent; oversized headlines, deliberate whitespace, clear hierarchy.',
    unique: {
      required: 'Build six slides: problem, current workflow, approach, three capabilities, evidence and next action.',
      contentPrep: 'Choose the user problem, current workflow, proposed approach, three supported capabilities, available evidence and the next action. Keep missing evidence clearly identified.',
      layout: 'Use six slides to tell one connected story. Let each capability support the same workflow instead of introducing unrelated features. Reserve the evidence slide for supplied proof.',
      extras: `Presentation behavior:
- 16:9 canvas that scales to the window.
- Previous and next buttons, left/right arrow-key navigation, and a slide counter (e.g. 2 / 6).
- Print layout with exactly one slide per page.
- Keep navigation outside exported/printed slide content.
- Keep speaker notes separate from visible slide content.
- One main idea per slide.
- Use charts only when real comparable values are supplied; include units, source dates and limitations.`,
      acceptance: [
        'Use evidence placeholders instead of invented customer or performance claims.',
        'Check that the narrative still makes sense without invented quotes or growth figures.',
        'An evidence placeholder is more useful than a persuasive but unsupported claim.'
      ],
    },
    blocks: ['A', 'B', 'C', 'E'],
    placeholders: ['PROJECT', 'AUDIENCE', 'APPROVED_CONTENT', 'BRAND_RULES'],
    renderer: 'StoryPresentation',
  },
  {
    id: 'scroll-story',
    name: 'Scroll Story Section',
    group: 'Presentation & Story',
    tagline: 'Three stages, no scroll hijacking.',
    deliverable: 'an HTML/CSS/JS interaction study',
    interactive: true,
    defaults: {
      palette: {
        bg: '#FFFFFF',
        surface: '#F4F5F6',
        surface2: '#E9EBEF',
        text: '#17191C',
        muted: '#6B7280',
        accent: '#22C55E',
        accent2: '#15803D',
        success: '#22C55E',
        danger: '#EF4444',
        border: '#E5E7EB',
      },
      fontId: 'inter-modern',
      geometry: {
        radius: 8,
        gap: 24,
        borderWidth: 1,
        shadow: 'soft',
        blur: 0,
      },
      motion: 'expressive',
    },
    defaultDirection: 'white, charcoal and vivid green highlights; clearly labeled start, transition and end states.',
    unique: {
      required: 'Reveal three narrative stages as the reader scrolls through a bounded section. Provide explicit start, active and completed states.',
      contentPrep: 'Prepare three narrative stages and the content that belongs to each. Define a bounded section and a complete static reading order.',
      layout: 'Use scroll position to reveal the narrative without taking control away from the reader. Keep captions and images connected. Do not pin more content than the screen can display.',
      extras: `Interaction rules:
- Never block or hijack native scroll (no wheel preventDefault, no scroll locking).
- Drive stage changes from real scroll progress (IntersectionObserver or scroll-linked), never from a decorative timer.
- Document each trigger and transition.
- Provide a pause or skip control where motion plays automatically.
- prefers-reduced-motion: all three stages stack as normal readable content with no animation.`,
      acceptance: [
        'All three stages stay readable without animation, with no trapped or skipped content.',
        'Scroll in both directions, resize midway, and enable reduced motion.'
      ],
    },
    blocks: ['A', 'D', 'B', 'C', 'E'],
    placeholders: ['PROJECT', 'AUDIENCE', 'APPROVED_CONTENT', 'BRAND_RULES'],
    renderer: 'ScrollStory',
  },
  {
    id: 'launch-page',
    name: 'Product Launch Page',
    group: 'Marketing',
    tagline: 'One promise, shown working.',
    deliverable: 'a responsive HTML website',
    interactive: false,
    defaults: {
      palette: {
        bg: '#FBFBF8',
        surface: '#E8F0FA',
        surface2: '#D7E5F7',
        text: '#0B1F3A',
        muted: '#52627A',
        accent: '#2B5FD9',
        accent2: '#1D4ED8',
        success: '#10B981',
        danger: '#EF4444',
        border: '#D5E0EF',
      },
      fontId: 'plus-jakarta',
      geometry: {
        radius: 12,
        gap: 20,
        borderWidth: 1,
        shadow: 'soft',
        blur: 0,
      },
      motion: 'subtle',
    },
    defaultDirection: 'paper white, deep navy and quiet pale-blue panels; precise grid and spacious typography.',
    unique: {
      required: 'Explain one product promise, show its core workflow, list three verified capabilities and offer one next action.',
      contentPrep: 'Choose one audience problem. Gather approved product screenshots, three supported capabilities and a real next-action destination. Write a product promise that the supplied workflow can demonstrate.',
      layout: 'Use the hero to state the promise, then walk through the task from input to result. Place each capability explanation beside the relevant screenshot instead of building an unrelated feature-card wall.',
      acceptance: [
        'Remove unsupported metrics, testimonials and fake partner logos.',
        'Follow the page as a first-time visitor.',
        'Every claim must be visible in the workflow or backed by approved evidence. Replace invented testimonials and metrics with concrete product explanation.'
      ],
    },
    blocks: ['A', 'B', 'C', 'E'],
    placeholders: ['PROJECT', 'AUDIENCE', 'APPROVED_CONTENT', 'BRAND_RULES'],
    renderer: 'LaunchPage',
  },
  {
    id: 'bento-features',
    name: 'Bento Features Section',
    group: 'Marketing',
    tagline: 'Everything your team needs. Nothing it does not.',
    deliverable: 'one dark features section',
    interactive: false,
    defaults: {
      palette: {
        bg: '#0B0B12',
        surface: '#14141F',
        surface2: '#1D1D2C',
        text: '#F5F5FA',
        muted: '#9A9AB0',
        accent: '#8B5CF6',
        accent2: '#22D3EE',
        success: '#10B981',
        danger: '#EF4444',
        border: 'rgba(255,255,255,0.08)',
      },
      fontId: 'inter-modern',
      geometry: {
        radius: 24,
        gap: 20,
        borderWidth: 1,
        shadow: 'glow',
        blur: 12,
      },
      motion: 'expressive',
    },
    defaultDirection: 'dark theme, rounded tiles, thin borders, violet and cyan accents.',
    unique: {
      required: `Create a dark features section laid out as a bento grid.
Headline: "Everything your team needs. Nothing it does not."
Four tiles of different sizes:
1. Large tile: Real-time sync.
2. Live analytics: small bars that grow when the tile scrolls into view.
3. 99.99% uptime across 14 regions: a slowly spinning ring.
4. SSO with Okta, Google and Azure: a lock icon.`,
      layout: 'Style: rounded tiles, thin borders, violet and cyan accents. Mobile: stack all tiles in one column.',
      extras: `Motion rules:
- Bars grow once on first view (IntersectionObserver), staggered 80ms.
- The ring rotates slowly (about 40s per turn, linear, infinite).
- prefers-reduced-motion: bars appear at full height and the ring stays still.`,
      acceptance: [
        'The 99.99% and 14 regions figures come from the brief; keep them editable and flag them as "confirm before publishing".',
        'Mobile stacks all tiles in one vertical column cleanly.',
        'Respect prefers-reduced-motion with instant static rendering.'
      ],
    },
    blocks: ['A', 'B', 'C', 'E'],
    placeholders: ['PROJECT', 'AUDIENCE', 'APPROVED_CONTENT', 'BRAND_RULES'],
    renderer: 'BentoFeatures',
  },
  {
    id: 'osteria-lume',
    name: 'Wood-Fire Restaurant Homepage',
    group: 'Industry Homepages',
    tagline: 'Slow food, quick to love.',
    deliverable: 'a restaurant homepage',
    interactive: false,
    defaults: {
      palette: {
        bg: '#1A1411',
        surface: '#241B16',
        surface2: '#32251E',
        text: '#F3E9D7',
        muted: '#BFAE95',
        accent: '#E0A030',
        accent2: '#C28322',
        success: '#10B981',
        danger: '#EF4444',
        border: '#3A2D25',
      },
      fontId: 'playfair-editorial',
      geometry: {
        radius: 8,
        gap: 16,
        borderWidth: 1,
        shadow: 'soft',
        blur: 0,
      },
      motion: 'subtle',
    },
    defaultDirection: 'dark warm background, cream text, amber accents, serif headings.',
    unique: {
      required: `Create a homepage for a wood-fire Italian restaurant called Osteria Lume.
Header: Menu, Wine, Private dining, Story, and a "Reserve" button.
Hero:
- Small label: "Wood fire · Fresh pasta"
- Headline: "Slow food, quick to love."
- One sentence about handmade pasta and the wine list.
- "Book a table" button and a "View the menu" link.
Below the hero: three info blocks: hours, address, and private dining for groups.`,
      layout: 'Mobile: make booking easy to reach with a sticky bottom "Reserve" bar (44px minimum touch target).',
      acceptance: [
        'Hours, address and phone were not supplied. Show clearly labeled placeholders ("[Hours to confirm]"), never invented values.',
        'Mobile sticky reserve bar provides seamless booking access.',
        'Warm wood-fire atmospheric depth with legible cream typography.'
      ],
    },
    blocks: ['A', 'B', 'C', 'E'],
    placeholders: ['PROJECT', 'AUDIENCE', 'APPROVED_CONTENT', 'BRAND_RULES'],
    renderer: 'RestaurantHome',
  },
  {
    id: 'law-firm',
    name: 'Law Firm Homepage',
    group: 'Industry Homepages',
    tagline: 'Counsel that stands beside you, not above you.',
    deliverable: 'a complete law firm homepage',
    interactive: false,
    defaults: {
      palette: {
        bg: '#F8F5EE',
        surface: '#FFFFFF',
        surface2: '#F1ECDF',
        text: '#14213D',
        muted: '#5B6478',
        accent: '#B8975A',
        accent2: '#8E713A',
        success: '#10B981',
        danger: '#EF4444',
        border: '#E4DDCC',
      },
      fontId: 'source-serif-literary',
      geometry: {
        radius: 6,
        gap: 18,
        borderWidth: 1,
        shadow: 'none',
        blur: 0,
      },
      motion: 'subtle',
    },
    defaultDirection: 'navy and muted gold on warm off-white, serif headings.',
    unique: {
      required: `Design a complete homepage for a law firm called Ashford & Reyes.
Header: firm name, links for Practice areas, Our team, Results and Insights, and a "Free consultation" button.
Hero:
- Headline: "Counsel that stands beside you, not above you"
- One sentence about employment, family and business law.
- "Book a consultation" button and a "See our results" link.
Then: a row of three proof numbers, practice-area cards, and a contact footer.`,
      layout: 'Desktop: refined editorial columns. Mobile: stack everything cleanly.',
      acceptance: [
        'Proof numbers and case results were not supplied. Use labeled placeholders ("[Figure to confirm]"), never invented outcomes or guarantees.',
        'Leave a visible slot for the legal disclaimer and bar/regulatory wording the firm must supply.',
        'Gold used with restraint, ensuring high contrast text readability.'
      ],
    },
    blocks: ['A', 'B', 'C', 'E'],
    placeholders: ['PROJECT', 'AUDIENCE', 'APPROVED_CONTENT', 'BRAND_RULES'],
    renderer: 'LawFirmHome',
  },
  {
    id: 'spatial-led-systems',
    name: '5 TEN Spatial LED Systems',
    group: 'Industry Homepages',
    tagline: 'Architecture written in sub-millimeter light.',
    deliverable: 'a complete 3D spatial dark-canvas portfolio website',
    interactive: true,
    defaults: {
      palette: {
        bg: '#08090B',
        surface: '#0F1116',
        surface2: '#171B24',
        text: '#F2F4F7',
        muted: '#8E95A5',
        accent: '#1EE3CF',
        accent2: '#FF2A85',
        success: '#1EE3CF',
        danger: '#FF3B30',
        border: '#1E232E',
      },
      fontId: 'space-grotesk',
      geometry: {
        radius: 2,
        gap: 16,
        borderWidth: 1,
        shadow: 'none',
        blur: 10,
      },
      motion: 'expressive',
    },
    defaultDirection: 'near-black charcoal (#08090B), restrained cyan volumetric light (#1EE3CF), off-white type (#F2F4F7), fine 1px structural dividers, geometric sans-serif paired with oversized 01/02/03 numerals.',
    unique: {
      required: `Build a continuous 3D dark-canvas camera journey inspired by architectural LED integration studios:
1. Luminous Point-Cloud Tunnel Hero: translucent dark header with compact mark, floating section indicator, and WebGL/perspective glowing arc & bokeh particle tunnel tracking scroll progress.
2. Three-Stage Process Narrative: 01 Consulting, 02 Design Engineering, 03 Execution & Installation with CAD schematic overlays and light transitions.
3. Featured LED Installations: Virginia Capitol (Interactive LED Table), New Year's Eve Ball (Times Square), The Strauch Hypercube, and AMANT (Brooklyn, NY) with interactive hover/click spec inspection.
4. Capabilities & BNY Workspace Film panel: Custom LED Hardware, Real-Time Media Servers, Structural Integration + optical darkroom film calibration card.
5. Narrative Contact Ending: minimal 4-field project-inquiry form (Name, Organization, Email, Project Brief) framed by ambient particle falloff with no bloated corporate footer.`,
      layout: 'Continuous vertical camera depth journey with 1px structural dividers, desktop side-by-side schematics, and responsive mobile stacking with reduced WebGL particle density.',
      acceptance: [
        'Centralize project data, process stages, and WebGL bounds cleanly in one editable config file (spatialLedConfig.ts).',
        'Cap WebGL pixelRatio at <= 2, cut particle density on mobile viewports, support keyboard navigation (1-5 / Arrow keys), and provide a static atmospheric fallback for prefers-reduced-motion.',
        'Use Spatial motion personality (deliberate camera path, restrained cyan optics, project inspection dossiers) rather than generic decorative animation.'
      ],
    },
    blocks: ['A', 'B', 'D'],
    placeholders: ['PROJECT', 'AUDIENCE', 'APPROVED_CONTENT', 'BRAND_RULES'],
    renderer: 'SpatialLedShowcase',
  },
  {
    id: 'sublevel-studio',
    name: 'Sublevel Monochrome OS',
    group: 'Industry Homepages',
    tagline: 'Tactile computing & brutalist digital studio architecture.',
    deliverable: 'a modular monochrome creative studio website',
    interactive: true,
    defaults: {
      palette: {
        bg: '#F5F5F3',
        surface: '#FFFFFF',
        surface2: '#EBEBE7',
        text: '#0A0A0A',
        muted: '#555555',
        accent: '#0A0A0A',
        accent2: '#282828',
        success: '#171717',
        danger: '#404040',
        border: '#C6C6C2',
      },
      fontId: 'inter-modern',
      geometry: {
        radius: 0,
        gap: 16,
        borderWidth: 1,
        shadow: 'none',
        blur: 0,
      },
      motion: 'expressive',
    },
    defaultDirection: 'paper white (#F5F5F3), ink black (#0A0A0A), soft graphite (#282828), fine 1px structural borders, neo-grotesque display paired with JetBrains Mono system metadata; zero arbitrary neon gradients.',
    unique: {
      required: `Build a tactile monochrome creative studio operating environment inspired by experimental digital design studios:
1. Optional bypassable system initialization banner + sticky top status bar (cursor coordinates, quick dock, reduced-motion toggle).
2. Hero desktop composition pairing neo-grotesque headlines, interactive utility dock ([1] Work..[5] Contact), and a pointer-responsive 3D monochrome wireframe artifact.
3. Asymmetric modular project grid whose cards launch full OS workspace window overlays (overview, creative direction, execution, stack, next module navigation).
4. Expandable Diagnostic Capabilities terminal list, curated Studio Team directory, interactive Lab shader/typography experiments, and validated command-line Contact interface.`,
      layout: 'Asymmetric Swiss grid with 0px hard window corners, subtle texture grain, tactile dock compression, and responsive vertical mobile stacking with zero hover-only traps.',
      acceptance: [
        'Centralize navigation, projects, capabilities, team, and lab experiments in siteConfig (sublevelConfig.ts).',
        'Use Tactile motion personality (snappy window focus, mechanical dock feedback, pointer-responsive 3D canvas wireframe) with complete prefers-reduced-motion static parity.',
        'Allow bypassing initialization immediately and provide full keyboard + accessible modal controls on every project window.'
      ],
    },
    blocks: ['A', 'B', 'D'],
    placeholders: ['PROJECT', 'AUDIENCE', 'APPROVED_CONTENT', 'BRAND_RULES'],
    renderer: 'SublevelStudioShowcase',
  },
  {
    id: 'airform-one',
    name: 'Airform One Architectural',
    group: 'Marketing',
    tagline: 'Swiss industrial climate engineering shaped for architecture.',
    deliverable: 'an architectural product showcase & interactive cutaway site',
    interactive: true,
    defaults: {
      palette: {
        bg: '#FFFFFF',
        surface: '#F4F5F7',
        surface2: '#E7E7E4',
        text: '#18191B',
        muted: '#5F6368',
        accent: '#121315',
        accent2: '#4B5563',
        success: '#16A34A',
        danger: '#DC2626',
        border: '#D8DADD',
      },
      fontId: 'inter-modern',
      geometry: {
        radius: 2,
        gap: 20,
        borderWidth: 1,
        shadow: 'soft',
        blur: 4,
      },
      motion: 'subtle',
    },
    defaultDirection: 'pure white (#FFFFFF), architectural gray (#F4F5F7), warm gray (#E7E7E4), deep charcoal (#121315) thermostat contrast block, brushed aluminum materiality and geometric typography.',
    unique: {
      required: `Build a Swiss architectural heat-pump launch experience focused on industrial materiality and precision engineering:
1. Sticky architectural header with Residential / Multihome capacity switch, EN/DE language toggle, and fluid/static mode toggle.
2. Full-width architectural hero integrating oversized product identity beside an illustrative procedural monobloc geometry responding smoothly to pointer framing.
3. 5-layer Interactive Exploded Cutaway (Outer Shell -> Acoustic Liner -> Axial Impeller -> Micro-Channel Exchanger -> Hydronic Manifold) with manual scrubber + sealed water flow visualization.
4. High-contrast Deep Charcoal (#121315) Smart Thermostat controller UI with live working +/- target temperature dial and mode switching, followed by surface finish swatches, editable bracketed specification slots, and reservation form.`,
      layout: 'Spacious architectural pacing on desktop/tablet, manual cutaway scrubber accessible without scroll-speed precision, and clean vertical mobile stacking.',
      acceptance: [
        'Centralize cutaway layers, materials, modes, and specifications in airformConfig.ts; mark unverified engineering data with editable placeholders and illustrative disclosures.',
        'Use Precise motion personality (measured easing curves, zero bouncy animations or decorative spins, full reverse-scroll & static reduced-motion support).',
        'Ensure the dark thermostat controller functions interactively as a clearly labeled UI demonstration.'
      ],
    },
    blocks: ['A', 'B', 'D'],
    placeholders: ['PROJECT', 'AUDIENCE', 'APPROVED_CONTENT', 'BRAND_RULES'],
    renderer: 'AirformOneShowcase',
  },
  {
    id: 'ruth-heasman-bookshop',
    name: 'Ruth Heasman Bookshop',
    group: 'Presentation & Story',
    tagline: 'A floating independent bookshop above sky and oak.',
    deliverable: 'an editorial bookshop & listening portfolio experience',
    interactive: true,
    defaults: {
      palette: {
        bg: '#FAF6EE',
        surface: '#F3EBDD',
        surface2: '#DCECF6',
        text: '#162238',
        muted: '#506A85',
        accent: '#9BC9E8',
        accent2: '#B88A5D',
        success: '#2E7D5B',
        danger: '#B4433B',
        border: '#D7CDBB',
      },
      fontId: 'playfair-editorial',
      geometry: {
        radius: 6,
        gap: 18,
        borderWidth: 1,
        shadow: 'soft',
        blur: 0,
      },
      motion: 'expressive',
    },
    defaultDirection: 'cerulean sky (#9BC9E8 -> #DCECF6) dissolving into warm cream paper (#FAF6EE), natural oak ledge (#B88A5D), deep navy ink (#162238), and literary serif display headings.',
    unique: {
      required: `Build a warm, literary independent bookshop & creative archive structured across atmospheric physical rooms:
1. Opening Sky Scene: soft cerulean sky with perspective floating hardcover books reacting gently to pointer motion and serif room navigation.
2. The Oak Shelf: tactile row of hardcover spines varying in height, thickness, and cloth tint; picking any spine elevates it into an editorial two-column book spread (synopsis, excerpt, pull quote, next/previous navigation).
3. Author Biographical Spread, Listening Room turntable player (play/pause, progress scrubber, track switching, volume, zero autoplay), and Computer Room vintage hypertext archive.
4. Keep in Touch Letter Ending: intimate warm paper correspondence form with validation and local preview state.`,
      layout: 'Warm literary negative space across editorial spreads, horizontally scrollable mobile shelf spines, and peaceful static 2D layout when prefers-reduced-motion is active.',
      acceptance: [
        'Centralize books, sample excerpts, tracks, and archival notes in ruthHeasmanConfig.ts without reproducing copyrighted books in full.',
        'Use Literary motion personality (gentle floating perspective, tactile page-turning shelf inspection, no aggressive parallax or autoplay audio).',
        'Ensure audio controls work accessibly via keyboard and never start playback automatically.'
      ],
    },
    blocks: ['A', 'B', 'D'],
    placeholders: ['PROJECT', 'AUDIENCE', 'APPROVED_CONTENT', 'BRAND_RULES'],
    renderer: 'RuthHeasmanShowcase',
  },
  {
    id: 'vivid-shader-foundry',
    name: 'Vivid Shader Foundry',
    group: 'Presentation & Story',
    tagline: 'Procedural GLSL & Canvas engines with explicit silent-failure math guards.',
    deliverable: 'an interactive shader & WebGL2 research foundry website',
    interactive: true,
    defaults: {
      palette: {
        bg: '#010828',
        surface: '#0A153E',
        surface2: '#13235C',
        text: '#EFF4FF',
        muted: '#9FB4E8',
        accent: '#64CEFB',
        accent2: '#FCD34D',
        success: '#34D399',
        danger: '#FB7185',
        border: '#1E3270',
      },
      fontId: 'jetbrains-terminal',
      geometry: {
        radius: 4,
        gap: 16,
        borderWidth: 1,
        shadow: 'glow',
        blur: 8,
      },
      motion: 'expressive',
    },
    defaultDirection: 'deep observatory cobalt (#010828), orbital sky blue (#64CEFB), ephemeris gold (#FCD34D), monospaced shader formulas, and pointer-driven procedural canvas.',
    unique: {
      required: `Build a code-only procedural shader laboratory switching live across four mathematical scenes extracted from VividSites research:
1. 60° Halftone Ink Well (dot radius proportional to sqrt(tone/PI), pointer swell).
2. Infinite Perspective Lattice Floor (fwidth() derivative-antialiased grid + floor shockwave ring).
3. Keplerian Observatory Orbitals (differential angular rates via n = k / a^1.5).
4. Arctic 22° Solar Halo (continuous smooth azimuth field clamp without center-seam artifacts).`,
      layout: 'Fullscreen code-only shader viewport paired cleanly with a toggleable Silent Failure Guards engineering inspector.',
      acceptance: [
        'Declare zero external texture/video dependencies (code-only HTML5 Canvas/WebGL2 math).',
        'Cap pixelRatio <= 2, preserve pointer tracking, and freeze motion calmly under prefers-reduced-motion.',
        'Include live Silent Failure math explanations alongside every procedural shader mode.'
      ],
    },
    blocks: ['A', 'B', 'D'],
    placeholders: ['PROJECT', 'AUDIENCE', 'APPROVED_CONTENT', 'BRAND_RULES'],
    renderer: 'ShaderFoundryShowcase',
  },
  {
    id: 'cinematic-scroll-film',
    name: 'Six-Act Spatial Scroll Film',
    group: 'Marketing',
    tagline: 'Continuous multi-act camera choreography with reverse-scroll parity.',
    deliverable: 'a six-act scroll film & interactive storytelling landing page',
    interactive: true,
    defaults: {
      palette: {
        bg: '#0B0718',
        surface: '#16102B',
        surface2: '#231A44',
        text: '#F3F0FF',
        muted: '#A69AC9',
        accent: '#7B39FC',
        accent2: '#FF801E',
        success: '#34D399',
        danger: '#FB7185',
        border: '#2D2450',
      },
      fontId: 'space-grotesk',
      geometry: {
        radius: 10,
        gap: 18,
        borderWidth: 1,
        shadow: 'glow',
        blur: 12,
      },
      motion: 'expressive',
    },
    defaultDirection: 'velvet indigo void (#0B0718), electric violet (#7B39FC), ember orange (#FF801E), bold geometric Space Grotesk display headlines, and progressive chapter framing.',
    unique: {
      required: `Build a six-act continuous spatial camera film experience:
- Six distinct narrative chapters (ACT I Signal Zero -> ACT VI Finale Ignition) with dynamic ambient lighting shifts, camera Z/FOV metadata readouts, manual timeline scrubber, and direct 1-6 keyboard act selection.`,
      layout: 'Sticky film viewport backed by synchronized chapter selector cards; stacks cleanly as static reading sections under prefers-reduced-motion.',
      acceptance: [
        'Never hijack wheel events or trap scroll momentum; provide both scroll progression and manual timeline scrubbing.',
        'Support bidirectional forward and reverse chapter transitions with distinct accent color shifts per act.',
        'Provide static readable layout parity when prefers-reduced-motion is active.'
      ],
    },
    blocks: ['A', 'B', 'D'],
    placeholders: ['PROJECT', 'AUDIENCE', 'APPROVED_CONTENT', 'BRAND_RULES'],
    renderer: 'CinematicScrollFilmShowcase',
  },
];

export function getBlueprintById(id: string): Blueprint | undefined {
  return BLUEPRINTS.find(b => b.id === id);
}

export function getBlueprintsAsStyles(): import('@/types').StyleDef[] {
  return BLUEPRINTS.map(bp => ({
    id: `bp-${bp.id}`,
    name: bp.name,
    category: 'Real-World Blueprints',
    tagline: bp.tagline,
    defaults: {
      paletteId:
        bp.id === 'spatial-led-systems'
          ? 'spatial-led-obsidian'
          : bp.id === 'sublevel-studio'
          ? 'sublevel-monochrome'
          : bp.id === 'airform-one'
          ? 'airform-swiss-stone'
          : bp.id === 'ruth-heasman-bookshop'
          ? 'ruth-sky-paper'
          : bp.id === 'vivid-shader-foundry'
          ? 'celestial-orrery-abyss'
          : bp.id === 'cinematic-scroll-film'
          ? 'velvet-indigo-core'
          : bp.id === 'bento-features'
          ? 'bento-midnight'
          : bp.id === 'osteria-lume'
          ? 'wabi-sabi-tea'
          : bp.id === 'law-firm'
          ? 'editorial-sepia'
          : 'clean-paper',
      fontId: bp.defaults.fontId,
      geometry: bp.defaults.geometry,
    },
    rules: bp.unique.acceptance,
    bestFor: [bp.group, bp.deliverable],
    variant:
      bp.id === 'spatial-led-systems' || bp.id === 'vivid-shader-foundry'
        ? 'cyberpunk'
        : bp.id === 'cinematic-scroll-film'
        ? 'aurora'
        : bp.id === 'sublevel-studio' || bp.id === 'airform-one' || bp.id === 'scroll-story'
        ? 'minimalism'
        : bp.id === 'ruth-heasman-bookshop'
        ? 'editorial-design'
        : bp.id === 'bento-features'
        ? 'bento-grid'
        : 'standard',
  }));
}
