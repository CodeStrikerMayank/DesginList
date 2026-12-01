export type ShaderFoundrySceneId = 'halftone' | 'lattice' | 'orrery' | 'solstice';

export interface ShaderFoundrySceneSpec {
  id: ShaderFoundrySceneId;
  code: string;
  title: string;
  subtitle: string;
  glslRule: string;
  silentFailures: string[];
  accentHex: string;
  secondaryHex: string;
  bgHex: string;
}

export const SHADER_FOUNDRY_CONFIG = {
  brand: {
    title: 'VIVID SHADER FOUNDRY',
    tagline: 'Code-only procedural WebGL2 & Canvas engines engineered with explicit mathematical failure guards.',
  },
  scenes: [
    {
      id: 'halftone',
      code: 'GLSL_01',
      title: '60° Halftone Ink Well',
      subtitle: 'Dual-angle screen dots swelling proportionally by dot area under the cursor.',
      glslRule: 'radius = 0.564 * sqrt(clamp(tone, 0.0, 1.0)) // Area-accurate raster dots',
      silentFailures: [
        'Mapping tone to radius instead of area (makes midtones collapse cleanly only with sqrt(t/PI)).',
        'Aligning dual screens vertically (offset by 60° to preserve authentic print moire).',
      ],
      accentHex: '#64CEFB',
      secondaryHex: '#FCD34D',
      bgHex: '#050C24',
    },
    {
      id: 'lattice',
      code: 'GLSL_02',
      title: 'Infinite Perspective Lattice',
      subtitle: 'Horizon floor grid locked at ~1px crispness with radial perspective cursor shockwaves.',
      glslRule: 'grid = abs(fract(coord - 0.5) - 0.5) / fwidth(coord) // Screen derivative anti-aliasing',
      silentFailures: [
        'Using fixed smoothstep thresholds (causes shimmering horizon aliasing & moire collapse).',
        'Sliding cursor circles in 2D screen UV instead of floor-projected coordinates.',
      ],
      accentHex: '#1EE3CF',
      secondaryHex: '#7B39FC',
      bgHex: '#040714',
    },
    {
      id: 'orrery',
      code: 'GLSL_03',
      title: 'Keplerian Observatory Orbitals',
      subtitle: 'Differential orbital shells governed by Kepler’s Third Law (inner fast, outer slow).',
      glslRule: 'meanMotion = k / pow(semiMajorAxis, 1.5); E = M + e * sin(M);',
      silentFailures: [
        'Constant angular spin across all rings (breaks gravity cue; inner orbits must sweep faster).',
        'Applying Euler rotation axes out of order (use periapsis -> inclination -> ascending node).',
      ],
      accentHex: '#FCD34D',
      secondaryHex: '#64CEFB',
      bgHex: '#010828',
    },
    {
      id: 'solstice',
      code: 'GLSL_04',
      title: 'Arctic 22° Solar Halo',
      subtitle: 'Atmospheric refraction ring without discontinuous center-axis seams.',
      glslRule: 'azimuth = clamp((sunX - uv.x) * 4.0, -1.0, 1.0); // Smooth sign transition',
      silentFailures: [
        'Shading field illumination with hard sign(uv.x - sunX) (creates vertical seam artifact).',
        'Computing halo before shader DOM scripts finish parsing (use deferred module execution).',
      ],
      accentHex: '#F59E0B',
      secondaryHex: '#38BDF8',
      bgHex: '#0B162C',
    },
  ] as ShaderFoundrySceneSpec[],
};
