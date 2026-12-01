export interface SublevelProject {
  id: string;
  number: string;
  name: string;
  year: string;
  client: string;
  category: string;
  summary: string;
  objectives: string;
  direction: string;
  execution: string;
  stack: string[];
  spanClass: string;
  visualPattern: 'grid-monolith' | 'halftone-wave' | 'cad-frame' | 'signal-bars';
}

export interface SublevelCapability {
  id: string;
  code: string;
  title: string;
  summary: string;
  approach: string;
  disciplines: string[];
  signalLoad: number;
}

export interface SublevelTeamMember {
  id: string;
  handle: string;
  name: string;
  role: string;
  expertise: string;
  initials: string;
}

export interface SublevelLabExperiment {
  id: string;
  code: string;
  title: string;
  kind: string;
  notes: string;
  interactiveMode: 'dither' | 'kinetic-type' | 'coordinate-spring';
}

export const SUBLEVEL_SITE_CONFIG = {
  brand: {
    name: 'SUBLEVEL',
    systemTag: 'SUBLEVEL_OS // REV 04.2',
    tagline: 'Tactile monochrome digital architecture, custom shaders, and restrained design engineering.',
    location: '52°31′N 13°24′E · BERLIN / ZURICH',
  },
  tokens: {
    paperWhite: '#F5F5F3',
    pureWhite: '#FFFFFF',
    inkBlack: '#0A0A0A',
    softGraphite: '#282828',
    secondaryGray: '#777777',
    structuralBorder: 'rgba(10,10,10,0.24)',
  },
  navigation: [
    { id: 'work', key: '1', label: 'Work' },
    { id: 'capabilities', key: '2', label: 'Capabilities' },
    { id: 'studio', key: '3', label: 'Studio' },
    { id: 'lab', key: '4', label: 'Lab' },
    { id: 'contact', key: '5', label: 'Contact' },
  ] as const,
  bootSequence: [
    'INIT // KERNEL.GRAPHIC.v4',
    'MOUNT // PAPER_SURFACE (#F5F5F3)',
    'VERIFY // MONOCHROME_SHADER_PIPELINE',
    'READY // WORKSPACE INTERACTIVE',
  ],
  projects: [
    {
      id: 'krono-archive',
      number: 'PRJ_01',
      name: 'KRONO SOUND ARCHIVE',
      year: '2025',
      client: 'Krono Foundation',
      category: 'Interactive Archive / WebGL',
      summary: 'A tactile browser workstation indexing 14,000 magnetic tape recordings with spectral waveform scrubbing.',
      objectives: 'Replace paginated tables with a physical tape-transport index navigable via keyboard and pointer.',
      direction: 'Raw monochrome paper surfaces, hairline 1px rulers, and halftone spectrogram crops.',
      execution: 'Custom WebGL frequency texture atlas paired with deterministic keyboard state machines.',
      stack: ['TypeScript', 'WebGL2', 'AudioWorklet', 'Custom Grid Engine'],
      spanClass: 'md:col-span-7',
      visualPattern: 'signal-bars',
    },
    {
      id: 'kunsthalle-type',
      number: 'PRJ_02',
      name: 'KUNSTHALLE SYSTEM',
      year: '2024',
      client: 'Kunsthalle Basel Lab',
      category: 'Brand Identity / Editorial OS',
      summary: 'Modular poster generator and exhibition wayfinding operating interface built on strict Swiss proportions.',
      objectives: 'Unify digital ticketing, curatorial notes, and exhibition signage under one monospaced control spec.',
      direction: 'High-contrast ink black (#0A0A0A) typography with hard 0px edges and inverted active tags.',
      execution: 'Variable optical axis sizing + deterministic SVG print sheet export.',
      stack: ['React', 'Variable Typography', 'SVG Plotter Pipeline'],
      spanClass: 'md:col-span-5',
      visualPattern: 'grid-monolith',
    },
    {
      id: 'monolith-cad',
      number: 'PRJ_03',
      name: 'VECTRA CAD VIEWER',
      year: '2024',
      client: 'Vectra Industrial',
      category: 'Design Engineering / 3D Tool',
      summary: 'Browser-native orthographic wireframe inspection environment for architectural facade fabrication.',
      objectives: 'Deliver crisp 60fps edge inspection on mobile tablets without heavy cloud streaming.',
      direction: 'Zero neon glow — pure paper drafting table aesthetic with razor-sharp crosshairs.',
      execution: 'Instanced line-segment buffers and pointer-locked orthographic projection toggles.',
      stack: ['WebGL', 'Workers', 'GLSL Edge Shaders'],
      spanClass: 'md:col-span-5',
      visualPattern: 'cad-frame',
    },
    {
      id: 'nord-press',
      number: 'PRJ_04',
      name: 'NORDIC PRINT ENGINE',
      year: '2025',
      client: 'Nordic Monograph Press',
      category: 'Creative Coding / Publishing',
      summary: 'Floyd-Steinberg monochrome dithering pipeline transforming photography for ultra-fast editorial books.',
      objectives: 'Achieve tactile risograph print density across web and mobile reading viewports.',
      direction: 'Restrained cream paper stock paired with micro-grain textures and dense index numbers.',
      execution: 'Offscreen canvas dithering workers with adaptive DPI cache invalidation.',
      stack: ['Canvas Workers', 'Bayer Matrix GLSL', 'CSS Variables'],
      spanClass: 'md:col-span-7',
      visualPattern: 'halftone-wave',
    },
  ] as SublevelProject[],
  capabilities: [
    {
      id: 'brand-systems',
      code: 'SYS_01',
      title: 'Brand Systems & Digital Art Direction',
      summary: 'Architectural identity rulesets translating print discipline into live browser software.',
      approach: 'Token-first grid specifications, strict typographic scales, and anti-ornamental surface hierarchies.',
      disciplines: ['Visual Identity', 'Grid Engineering', 'Publication Systems'],
      signalLoad: 92,
    },
    {
      id: 'design-engineering',
      code: 'SYS_02',
      title: 'Design Engineering & Interactive WebGL',
      summary: 'Production frontend interfaces fusing hardware-accelerated shaders with strict accessibility.',
      approach: 'Custom Three.js / WebGL geometry paired with clean semantic DOM overlays and keyboard state parity.',
      disciplines: ['React / TypeScript', 'GLSL Shaders', 'Responsive Systems'],
      signalLoad: 96,
    },
    {
      id: 'creative-coding',
      code: 'SYS_03',
      title: 'Creative Coding & Motion Systems',
      summary: 'Tactile spring physics, deterministic state choreography, and zero scroll-hijacking.',
      approach: 'Unified timing tokens and hardware-composited transform loops that fall back cleanly for reduced motion.',
      disciplines: ['Procedural Geometry', 'Tactile UI Physics', 'Audio-Reactive Rigs'],
      signalLoad: 88,
    },
    {
      id: 'digital-experiences',
      code: 'SYS_04',
      title: 'Digital Operating Environments',
      summary: 'Windowed workspaces, modular exhibitions, and bespoke flagship web launches.',
      approach: 'Window focus stacks, dock command hints, and low-latency state persistence.',
      disciplines: ['Flagship Sites', 'Tool Interfaces', 'Interactive Exhibits'],
      signalLoad: 90,
    },
  ] as SublevelCapability[],
  team: [
    {
      id: 'tm-1',
      handle: 'DIR // 01',
      name: 'Maren Lindqvist',
      role: 'Principal Art Director',
      expertise: 'Editorial grids, typographic architecture, tactile surfaces',
      initials: 'ML',
    },
    {
      id: 'tm-2',
      handle: 'ENG // 02',
      name: 'Kilian Weber',
      role: 'Creative Technologist',
      expertise: 'WebGL pipelines, GLSL dithering, 3D geometry tools',
      initials: 'KW',
    },
    {
      id: 'tm-3',
      handle: 'SYS // 03',
      name: 'Sora Takahashi',
      role: 'Design Systems Architect',
      expertise: 'Keyboard interaction models, motion tokens, accessible DOM',
      initials: 'ST',
    },
  ] as SublevelTeamMember[],
  labExperiments: [
    {
      id: 'bayer-matrix',
      code: 'LAB_014',
      title: 'ORDERED BAYER 4×4 DITHER MATRIX',
      kind: 'Shader Study',
      notes: 'Click to toggle threshold density between crisp halftone and sparse ink grain.',
      interactiveMode: 'dither',
    },
    {
      id: 'kinetic-type',
      code: 'LAB_021',
      title: 'TRACKING COMPRESSION RIG',
      kind: 'Interactive Typography',
      notes: 'Click to cycle optical letter-spacing states across mono and neo-grotesque registers.',
      interactiveMode: 'kinetic-type',
    },
    {
      id: 'coord-reticle',
      code: 'LAB_029',
      title: 'ORTHOGRAPHIC CURSOR RETICLE',
      kind: 'Cursor Experiment',
      notes: 'Real-time normalized X/Y delta dampening without layout thrashing.',
      interactiveMode: 'coordinate-spring',
    },
  ] as SublevelLabExperiment[],
};
