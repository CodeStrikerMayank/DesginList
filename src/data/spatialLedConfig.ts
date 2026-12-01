export interface ProcessStageSpec {
  id: string;
  numeral: '01' | '02' | '03';
  title: string;
  eyebrow: string;
  summary: string;
  deliverables: string[];
  schematicLabel: string;
  toleranceSpec: string;
  lightAngleDeg: number;
}

export interface LedInstallationSpec {
  id: string;
  index: string;
  title: string;
  location: string;
  year: string;
  category: string;
  pixelPitch: string;
  surfaceArea: string;
  luminance: string;
  summary: string;
  spatialNotes: string;
  accentColor: string;
  visualType: 'table' | 'sphere' | 'hypercube' | 'gallery';
}

export interface CapabilityPillar {
  id: string;
  code: string;
  title: string;
  summary: string;
  specs: string[];
}

export const SPATIAL_LED_CONFIG = {
  brand: {
    mark: '5 TEN',
    fullName: '5 TEN — Immersive LED Systems',
    tagline: 'Architectural luminous surfaces engineered from sub-millimeter optics to volumetric space.',
    studioLocation: 'Building 77 · Brooklyn Navy Yard, NY',
    coordinates: '40.6994° N, 73.9723° W',
  },
  themeDefaults: {
    bg: '#08090B',
    surface: '#0F1116',
    surface2: '#171B24',
    text: '#F2F4F7',
    muted: '#8E95A5',
    cyan: '#1EE3CF',
    magenta: '#FF2A85',
    crimson: '#FF3B30',
    divider: '#1E232E',
  },
  webgl: {
    maxPixelRatio: 2,
    desktopParticleCount: 860,
    mobileParticleCount: 320,
    mobileBreakpointPx: 768,
    tunnelDepth: 120,
    tunnelRadius: 16,
  },
  navSections: [
    { id: 'tunnel', numeral: '00', label: 'Tunnel' },
    { id: 'process', numeral: '01–03', label: 'Process' },
    { id: 'installations', numeral: '04', label: 'Installations' },
    { id: 'capabilities', numeral: '05', label: 'BNY Studio' },
    { id: 'inquiry', numeral: '06', label: 'Inquiry' },
  ],
  processStages: [
    {
      id: 'consulting',
      numeral: '01',
      title: 'Consulting',
      eyebrow: 'OPTICAL FEASIBILITY & SPATIAL AUDIT',
      summary:
        'Viewing-distance modeling, ambient daylight photometrics, structural sightline studies, and custom LED module budgeting before metal is cut.',
      deliverables: ['Lux & Nit Photometric Map', 'Fine-Pitch Viewing Cone', 'Power & Thermal Envelope'],
      schematicLabel: 'OPTICAL CONE // 160° HORIZONTAL',
      toleranceSpec: '0.9mm–2.6mm Pitch Matrix',
      lightAngleDeg: 18,
    },
    {
      id: 'engineering',
      numeral: '02',
      title: 'Design Engineering',
      eyebrow: 'CUSTOM PCB, RIGGING & SIGNAL ARCHITECTURE',
      summary:
        'Bespoke curved CNC aluminum chassis, silent fanless power backplanes, redundant 10-bit genlock fiber distribution, and BIM structural drawings.',
      deliverables: ['BIM Structural Assembly', '10-Bit HDR Signal Tree', 'Acoustic & Heat Dissipation Rig'],
      schematicLabel: 'CAD CHASSIS // +/- 0.15MM SEAM',
      toleranceSpec: '120Hz Genlock Frame Sync',
      lightAngleDeg: 92,
    },
    {
      id: 'execution',
      numeral: '03',
      title: 'Execution & Installation',
      eyebrow: 'COLORIMETRIC CALIBRATION & COMMISSIONING',
      summary:
        'White-glove rigging by union craft technicians, per-pixel spectrophotometric seam matching, real-time media server tuning, and 24/7 failover monitoring.',
      deliverables: ['Sub-Pixel Seam Calibration', 'Real-Time Shader Playback', 'On-Site Commissioning'],
      schematicLabel: 'SPECTROMETER // ΔE < 0.8 LOCK',
      toleranceSpec: '99.98% Redundant Fiber',
      lightAngleDeg: 145,
    },
  ] satisfies ProcessStageSpec[],
  installations: [
    {
      id: 'virginia-capitol',
      index: '01',
      title: 'Virginia Capitol (Interactive LED Table)',
      location: 'Richmond, VA',
      year: '2024',
      category: 'Civic Interactive Table',
      pixelPitch: '0.9mm COB MicroLED',
      surfaceArea: '18.4 ft × 5.2 ft Monolith',
      luminance: '1,200 Nits · Anti-Glare Optical Coat',
      summary:
        'Multi-user capacitive touch terrain table uniting Jeffersonian rotunda cartography with live legislative archive playback.',
      spatialNotes:
        'Zero-bezel cold-cathode chipset rated for continuous 16-hour civic traffic under laminated museum-grade low-iron glass.',
      accentColor: '#1EE3CF',
      visualType: 'table',
    },
    {
      id: 'nye-ball',
      index: '02',
      title: "New Year's Eve Ball (Times Square)",
      location: 'Manhattan, NY',
      year: '2025',
      category: 'Broadcast Geodesic Luminary',
      pixelPitch: '1,920+ Volumetric Nodes',
      surfaceArea: '12 ft Diameter Geodesic Sphere',
      luminance: 'Weather-Sealed Broadcast Array',
      summary:
        'Custom high-output optical emitter lattice synchronized frame-accurately to global SMPTE broadcast timecode above One Times Square.',
      spatialNotes:
        'Engineered for high-altitude wind shear, sub-zero freezing precipitation, and dynamic wide-gamut broadcast shutter speeds.',
      accentColor: '#FF2A85',
      visualType: 'sphere',
    },
    {
      id: 'strauch-hypercube',
      index: '03',
      title: 'The Strauch Hypercube',
      location: 'Architectural Atrium',
      year: '2024',
      category: 'Suspended Spatial Sculpture',
      pixelPitch: '1.5mm Carbon-Frame SMD',
      surfaceArea: '6-Axis Cantilevered Cube',
      luminance: '1,800 Nits · 16-Bit Depth',
      summary:
        'Suspended multi-face LED volume dissolving structural corners with seamless 90-degree mitered diode joints and real-time perspective tracking.',
      spatialNotes:
        'Structural carbon spine conceals dual fiber trunks and silent convection chimneys inside a razor-thin 42mm depth profile.',
      accentColor: '#1EE3CF',
      visualType: 'hypercube',
    },
    {
      id: 'amant-brooklyn',
      index: '04',
      title: 'AMANT (Brooklyn, NY)',
      location: 'East Williamsburg, NY',
      year: '2023',
      category: 'Curatorial Media Canvas',
      pixelPitch: '1.2mm Matte-Black Contrast',
      surfaceArea: '34 ft Continuous Gallery Span',
      luminance: '850 Nits Calibrated D65',
      summary:
        'Deep-black matte optical encapsulation vanishing cleanly into raw poured-concrete gallery architecture when dark frames hold.',
      spatialNotes:
        'Custom flush steel reveal trim and ultra-low reflectance diode shader finish built for contemporary time-based art commissions.',
      accentColor: '#FF3B30',
      visualType: 'gallery',
    },
  ] satisfies LedInstallationSpec[],
  capabilities: [
    {
      id: 'hardware',
      code: 'CAP // 01',
      title: 'Custom LED Hardware',
      summary: 'Mitered architectural corners, faceted ribbons, concave radii, and flush resin-capped touch tables.',
      specs: ['0.7mm – 3.9mm Fine Pitch', 'Zero-Bezel 90° Miters', 'Fanless Convection Chassis'],
    },
    {
      id: 'media-servers',
      code: 'CAP // 02',
      title: 'Real-Time Media Servers',
      summary: 'Genlocked multi-node Disguise/TouchDesigner render clusters driving 60fps 10-bit volumetric shaders.',
      specs: ['SMPTE & LTC Timecode', 'Low-Latency LiDAR Hooks', 'Dual-Redundant Nodes'],
    },
    {
      id: 'integration',
      code: 'CAP // 03',
      title: 'Structural Integration',
      summary: 'PE-stamped steel subframes engineered in tandem with building architects, millworkers, and MEP teams.',
      specs: ['Flush Millwork Reveals', 'Seismic & Overhead Rigging', 'BNY Mockup Verification'],
    },
  ] satisfies CapabilityPillar[],
  bnyFilm: {
    facility: 'Building 77 — Brooklyn Navy Yard',
    reelLabel: 'BNY DARKROOM CALIBRATION REEL // 04:18',
    summary:
      'Every curved facet, optical diffuser, and custom driver board is assembled, burned in for 72 hours, and spectrophotometrically profiled inside our Brooklyn Navy Yard optical darkroom before shipping to site.',
    telemetry: ['72h Thermal Burn-In', 'D65 White Lock', '16-Bit Grayscale Curve'],
  },
} as const;
