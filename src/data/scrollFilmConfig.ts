export interface ScrollFilmAct {
  id: string;
  act: string;
  title: string;
  cameraSpec: string;
  accent: string;
  secondary: string;
  narrative: string;
  motionRule: string;
}

export const SCROLL_FILM_CONFIG = {
  brand: {
    name: 'BRANDNEWDAY // SIX-ACT FILM',
    tagline: 'Continuous scroll-linked spatial progression with zero wheel hijacking and reverse-scroll parity.',
  },
  acts: [
    {
      id: 'act-1',
      act: 'ACT I',
      title: 'Signal Zero',
      cameraSpec: 'Z: -120m · FOV 54° · Pitch 0°',
      accent: '#7B39FC',
      secondary: '#FF801E',
      narrative: 'Initial stillness across deep velvet indigo space before forward camera ignition.',
      motionRule: 'Ease out cubic into ambient focal depth without trapping native scroll.',
    },
    {
      id: 'act-2',
      act: 'ACT II',
      title: 'Refraction Chamber',
      cameraSpec: 'Z: -86m · FOV 46° · Bank +4°',
      accent: '#64CEFB',
      secondary: '#7B39FC',
      narrative: 'Translucent architectural planes part smoothly left and right as depth advances.',
      motionRule: 'Bidirectional scrub linked strictly to viewport intersection progress [0..1].',
    },
    {
      id: 'act-3',
      act: 'ACT III',
      title: 'Keplerian Telemetry Orbit',
      cameraSpec: 'Z: -52m · FOV 42° · Orbit 128°',
      accent: '#5ED29C',
      secondary: '#60B1FF',
      narrative: 'Instrumentation rings accelerate toward camera axis with Kepler-scaled velocity.',
      motionRule: 'Differential ring periods scaled by orbital radius cubed.',
    },
    {
      id: 'act-4',
      act: 'ACT IV',
      title: 'Kinetic Type Monolith',
      cameraSpec: 'Z: -24m · FOV 38° · Lock On',
      accent: '#FCD34D',
      secondary: '#FF801E',
      narrative: 'Oversized editorial headlines enter clean frame alignment while depth haze clears.',
      motionRule: 'Clipped mask reveal synced to chapter index; instant static read in reduced-motion.',
    },
    {
      id: 'act-5',
      act: 'ACT V',
      title: 'Acoustic Horizon',
      cameraSpec: 'Z: -8m · FOV 50° · Pull Back',
      accent: '#FF2A85',
      secondary: '#1EE3CF',
      narrative: 'Harmonic waveform bars cross-fade into foreground perspective framing.',
      motionRule: 'GPU-composited transform bars with zero layout thrash on resize.',
    },
    {
      id: 'act-6',
      act: 'ACT VI',
      title: 'Finale Ignition',
      cameraSpec: 'Z: 0m · FOV 60° · Horizon Settle',
      accent: '#FF801E',
      secondary: '#7B39FC',
      narrative: 'Camera settles into a clean conversion & inquiry frame with full reverse-scroll replay.',
      motionRule: 'Clean settlement without looping CPU burn once idle.',
    },
  ] as ScrollFilmAct[],
};
