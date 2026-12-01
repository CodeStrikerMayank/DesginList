export type MotionCategory =
  | 'All'
  | 'Entrances'
  | 'Hover & 3D'
  | 'Text'
  | 'Attention & Exits'
  | 'Loaders & Feedback'
  | 'Scroll & Layout'
  | 'Backgrounds & UI';

export type MotionDifficulty = 'Easy' | 'Medium' | 'Advanced';
export type MotionTrigger = 'Load' | 'Hover' | 'Click' | 'Scroll' | 'Loop' | 'Interactive';

export interface MotionEffectDef {
  id: string;
  section: string;
  name: string;
  category: Exclude<MotionCategory, 'All'>;
  difficulty: MotionDifficulty;
  trigger: MotionTrigger;
  target: string;
  movement: string;
  duration: string;
  easing: string;
  summary: string;
  cssCode: string;
  jsCode?: string;
}

export const MOTION_CATEGORIES: MotionCategory[] = [
  'All',
  'Entrances',
  'Hover & 3D',
  'Text',
  'Attention & Exits',
  'Loaders & Feedback',
  'Scroll & Layout',
  'Backgrounds & UI',
];

export const EASING_PRESETS = [
  {
    id: 'ease-out',
    name: 'Ease Out Expo',
    value: 'cubic-bezier(0.16, 1, 0.3, 1)',
    duration: '150–700 ms',
    useCase: 'Entrances & arriving UI panels (most common)',
  },
  {
    id: 'ease-in',
    name: 'Ease In Expo',
    value: 'cubic-bezier(0.7, 0, 0.84, 0)',
    duration: '200–300 ms',
    useCase: 'Exits, dismissing toasts & closing drawers',
  },
  {
    id: 'ease-in-out',
    name: 'Ease In-Out',
    value: 'cubic-bezier(0.65, 0, 0.35, 1)',
    duration: '300–600 ms',
    useCase: 'State transitions between two visible frames',
  },
  {
    id: 'ease-back',
    name: 'Back / Overshoot',
    value: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
    duration: '300–550 ms',
    useCase: 'Playful pops, pills, switches & badges',
  },
  {
    id: 'spring',
    name: 'Linear() Spring',
    value: 'linear(0, 0.6 20%, 1.1 45%, 0.97 70%, 1)',
    duration: '500–700 ms',
    useCase: 'Natural physics overshoot without JS',
  },
  {
    id: 'linear',
    name: 'Linear',
    value: 'linear',
    duration: '0.8–30 s',
    useCase: 'Spinners, marquees, progress & scroll-linked motion',
  },
] as const;

export const MOTION_RECIPES = [
  {
    id: 'saas',
    name: 'Recipe A: Modern SaaS Landing',
    stack: ['Sticky Blur Nav', 'Fade-Up Headline', 'Bento Stagger', 'Spotlight Pricing Cards', 'Scroll Progress Bar'],
    summary: 'Sharp ease-out arrivals, quiet 80ms bento stagger, and subtle spotlight hover cues.',
  },
  {
    id: 'portfolio',
    name: 'Recipe B: Agency & Portfolio',
    stack: ['Clip-Path Curtain Wipe', '3D Perspective Tilt', 'Expanding Gallery Panels', 'Animated Underline Links'],
    summary: 'Editorial masks paired with tactile cursor-reactive depth and smooth page transitions.',
  },
  {
    id: 'ecommerce',
    name: 'Recipe C: Storefront & Conversion',
    stack: ['Image Zoom in Frame', '3D Press Button', 'Heart Pop + Ripple', 'Toast Notification', 'Skeleton Shimmer'],
    summary: 'Instant 100ms press response, celebratory add-to-cart micro-feedback, and fast skeletons.',
  },
  {
    id: 'cyber',
    name: 'Recipe D: Tech / Gaming Dark UI',
    stack: ['Perspective Grid Floor', 'Conic Rotating Border', 'Text Scramble', 'Glow Pulse CTA'],
    summary: 'High-contrast synthwave grids, glowing edges, and crisp decoded monospace headings.',
  },
] as const;

export const MOTION_EFFECTS: MotionEffectDef[] = [
  // --- ENTRANCES ---
  {
    id: 'fade-up',
    section: '3.2',
    name: 'Fade Up',
    category: 'Entrances',
    difficulty: 'Easy',
    trigger: 'Load',
    target: 'Headings, cards, hero blocks',
    movement: 'Opacity 0 -> 1 + translateY(30px -> 0)',
    duration: '700 ms',
    easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
    summary: 'The signature modern web entrance: glides up softly and settles smoothly.',
    cssCode: `.fade-up { animation: fadeUp 700ms var(--ease-out) both; }
@keyframes fadeUp {
  from { opacity: 0; transform: translateY(30px); }
  to   { opacity: 1; transform: translateY(0); }
}`,
  },
  {
    id: 'stagger-cascade',
    section: '3.7',
    name: 'Stagger Cascade',
    category: 'Entrances',
    difficulty: 'Easy',
    trigger: 'Load',
    target: 'Feature grids, nav lists, Bento tiles',
    movement: 'Each child fades up with 90ms offset',
    duration: '600 ms (+90 ms step)',
    easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
    summary: 'Rhythmic wave arrival for grid items so the page feels orchestrated.',
    cssCode: `.stagger > * { opacity: 0; animation: fadeUp 600ms var(--ease-out) forwards; }
.stagger > *:nth-child(2) { animation-delay: 90ms; }
.stagger > *:nth-child(3) { animation-delay: 180ms; }
.stagger > *:nth-child(4) { animation-delay: 270ms; }`,
  },
  {
    id: 'blur-in',
    section: '3.5',
    name: 'Blur-to-Sharp Reveal',
    category: 'Entrances',
    difficulty: 'Easy',
    trigger: 'Load',
    target: 'Hero headlines, photography',
    movement: 'filter: blur(20px) -> 0 + opacity 0 -> 1',
    duration: '850 ms',
    easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
    summary: 'Camera-lens rack focus effect that makes display type feel cinematic.',
    cssCode: `@keyframes blurIn {
  from { opacity: 0; filter: blur(20px); }
  to   { opacity: 1; filter: blur(0); }
}`,
  },
  {
    id: 'clip-wipe',
    section: '3.6',
    name: 'Clip-Path Curtain Wipe',
    category: 'Entrances',
    difficulty: 'Easy',
    trigger: 'Load',
    target: 'Images, banners, posters',
    movement: 'clip-path: inset(0 100% 0 0) -> inset(0)',
    duration: '950 ms',
    easing: 'cubic-bezier(0.65, 0, 0.35, 1)',
    summary: 'Uncovers an element cleanly like a sharp editorial curtain.',
    cssCode: `@keyframes wipe {
  from { clip-path: inset(0 100% 0 0); }
  to   { clip-path: inset(0 0 0 0); }
}
.reveal-img { animation: wipe 950ms var(--ease-in-out) both; }`,
  },
  {
    id: 'circle-reveal',
    section: '21.8',
    name: 'Radial Circle Reveal',
    category: 'Entrances',
    difficulty: 'Easy',
    trigger: 'Load',
    target: 'Hero panels, theme reveals',
    movement: 'clip-path: circle(0% -> 75% at 50% 50%)',
    duration: '950 ms',
    easing: 'cubic-bezier(0.65, 0, 0.35, 1)',
    summary: 'Iris expansion from center — ideal for focal cards or full-screen reveals.',
    cssCode: `@keyframes circleReveal {
  from { clip-path: circle(0% at 50% 50%); }
  to   { clip-path: circle(75% at 50% 50%); }
}`,
  },
  {
    id: 'zoom-back',
    section: '3.4',
    name: 'Zoom Pop (Back Easing)',
    category: 'Entrances',
    difficulty: 'Easy',
    trigger: 'Load',
    target: 'Modals, logos, badges',
    movement: 'scale(0.75) -> 1 with slight overshoot',
    duration: '550 ms',
    easing: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
    summary: 'Crisp scale arrival with a subtle playful overshoot at settle.',
    cssCode: `.zoom-in { animation: zoomIn 550ms var(--ease-back) both; }
@keyframes zoomIn {
  from { opacity: 0; transform: scale(0.75); }
  to   { opacity: 1; transform: scale(1); }
}`,
  },
  {
    id: 'bounce-in',
    section: '21.1',
    name: 'Bounce Drop In',
    category: 'Entrances',
    difficulty: 'Easy',
    trigger: 'Load',
    target: 'Status pills, notifications, icons',
    movement: 'scale(0.3 -> 1.08 -> 0.95 -> 1)',
    duration: '700 ms',
    easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
    summary: 'Multi-step keyframe rebound for lively micro-badges and empty states.',
    cssCode: `@keyframes bounceIn {
  0%   { opacity: 0; transform: scale(.3); }
  50%  { opacity: 1; transform: scale(1.08); }
  70%  { transform: scale(.95); }
  100% { transform: scale(1); }
}`,
  },
  {
    id: 'flip-x',
    section: '21.2',
    name: '3D Flip In X / Y',
    category: 'Entrances',
    difficulty: 'Easy',
    trigger: 'Load',
    target: 'Metric cards, dashboard tiles',
    movement: 'perspective(600px) rotateX(-85deg -> 0)',
    duration: '650 ms',
    easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
    summary: 'Architectural hinge entrance along the horizontal 3D axis.',
    cssCode: `@keyframes flipInX {
  from { opacity: 0; transform: perspective(600px) rotateX(-85deg); }
  to   { opacity: 1; transform: perspective(600px) rotateX(0); }
}`,
  },
  {
    id: 'skew-slide',
    section: '21.4',
    name: 'Light-Speed Skew Slide',
    category: 'Entrances',
    difficulty: 'Easy',
    trigger: 'Load',
    target: 'Banners, kinetic hero text',
    movement: 'translateX(-56px) skewX(18deg) -> none',
    duration: '700 ms',
    easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
    summary: 'Conveys high velocity by leaning into the slide before snapping upright.',
    cssCode: `@keyframes skewSlide {
  from { opacity: 0; transform: translateX(-56px) skewX(18deg); }
  to   { opacity: 1; transform: none; }
}`,
  },

  // --- HOVER & 3D ---
  {
    id: 'btn-lift',
    section: '5.1',
    name: 'Button Lift + Glow',
    category: 'Hover & 3D',
    difficulty: 'Easy',
    trigger: 'Hover',
    target: 'Primary CTA buttons',
    movement: 'translateY(-4px) + colored shadow; scale(0.97) on active',
    duration: '200 ms',
    easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
    summary: 'Tactile primary action feel — lifts on hover and depresses cleanly on click.',
    cssCode: `.btn { transition: transform 200ms var(--ease-out), box-shadow 200ms; }
.btn:hover { transform: translateY(-4px); box-shadow: 0 12px 28px rgba(99, 102, 241, 0.45); }
.btn:active { transform: translateY(0) scale(0.97); }`,
  },
  {
    id: 'shine-sweep',
    section: '24.1',
    name: 'Glossy Shine Sweep',
    category: 'Hover & 3D',
    difficulty: 'Easy',
    trigger: 'Hover',
    target: 'Hero CTAs, premium tier badges',
    movement: 'Skewed specular sheen glides left-to-right',
    duration: '650 ms',
    easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
    summary: 'Diagonal light reflection sweeping across the surface on hover.',
    cssCode: `.shine { position: relative; overflow: hidden; }
.shine::after {
  content: ''; position: absolute; top: 0; left: -85%; width: 55%; height: 100%;
  background: linear-gradient(120deg, transparent, rgba(255,255,255,.45), transparent);
  transform: skewX(-20deg);
}
.shine:hover::after { left: 140%; transition: left 650ms var(--ease-out); }`,
  },
  {
    id: 'fill-sweep',
    section: '5.2',
    name: 'Button Fill Sweep',
    category: 'Hover & 3D',
    difficulty: 'Easy',
    trigger: 'Hover',
    target: 'Outline / ghost buttons',
    movement: 'Accent pseudo-layer slides in from left (-100% -> 0)',
    duration: '350 ms',
    easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
    summary: 'Sharp directional color fill replacing plain background-color fades.',
    cssCode: `.btn-sweep { position: relative; overflow: hidden; z-index: 0; }
.btn-sweep::before {
  content: ''; position: absolute; inset: 0; background: var(--accent);
  transform: translateX(-100%); transition: transform 350ms var(--ease-out); z-index: -1;
}
.btn-sweep:hover::before { transform: translateX(0); }`,
  },
  {
    id: 'border-draw',
    section: '24.2',
    name: 'Sequential Border Draw',
    category: 'Hover & 3D',
    difficulty: 'Easy',
    trigger: 'Hover',
    target: 'Feature cards, architectural buttons',
    movement: 'Top/right then bottom/left borders trace sequentially',
    duration: '400–720 ms',
    easing: 'ease',
    summary: 'Blueprint perimeter line draws around the frame on pointer entry.',
    cssCode: `.border-draw::before { width: 0; height: 0; transition: width 180ms, height 180ms 180ms; }
.border-draw::after  { width: 0; height: 0; transition: width 180ms 360ms, height 180ms 540ms; }
.border-draw:hover::before, .border-draw:hover::after { width: 100%; height: 100%; }`,
  },
  {
    id: 'spotlight-card',
    section: '24.6',
    name: 'Cursor Spotlight Card',
    category: 'Hover & 3D',
    difficulty: 'Medium',
    trigger: 'Interactive',
    target: 'Feature & SaaS pricing cards',
    movement: 'Radial glow tracks cursor (--mx, --my) inside frame',
    duration: 'Real time',
    easing: 'pointer-linked',
    summary: 'A Linear/Vercel signature: radial light pool illuminates borders & surface near pointer.',
    cssCode: `.spot::before {
  background: radial-gradient(240px circle at var(--mx, 50%) var(--my, 50%), rgba(99,102,241,.35), transparent 65%);
}`,
    jsCode: `card.addEventListener('pointermove', (e) => {
  const r = card.getBoundingClientRect();
  card.style.setProperty('--mx', \`\${e.clientX - r.left}px\`);
  card.style.setProperty('--my', \`\${e.clientY - r.top}px\`);
});`,
  },
  {
    id: 'glare-tilt',
    section: '24.7',
    name: '3D Glare Perspective Tilt',
    category: 'Hover & 3D',
    difficulty: 'Medium',
    trigger: 'Interactive',
    target: 'Showcase cards, digital IDs, pricing heroes',
    movement: 'rotateX/Y(±14deg) + specular light reflection',
    duration: 'Real time',
    easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
    summary: 'Physical trading-card depth that pitches toward your cursor with white glare.',
    cssCode: `.tilt-card { transform-style: preserve-3d; perspective: 800px; transition: transform 120ms ease-out; }`,
    jsCode: `const x = (e.clientX - rect.left) / rect.width - 0.5;
const y = (e.clientY - rect.top) / rect.height - 0.5;
el.style.transform = \`perspective(800px) rotateY(\${x * 16}deg) rotateX(\${-y * 16}deg)\`;`,
  },
  {
    id: 'magnetic-btn',
    section: '5.8',
    name: 'Magnetic Button Pull',
    category: 'Hover & 3D',
    difficulty: 'Medium',
    trigger: 'Interactive',
    target: 'Primary hero CTAs & dock icons',
    movement: 'Translates smoothly toward cursor within hover zone',
    duration: 'Spring return',
    easing: 'stiffness: 260, damping: 20',
    summary: 'Button gently attracts to nearby cursor coordinates and springs back on leave.',
    cssCode: `.magnetic { transition: transform 250ms var(--ease-back); }`,
    jsCode: `const dx = (e.clientX - (r.left + r.width / 2)) * 0.35;
const dy = (e.clientY - (r.top + r.height / 2)) * 0.35;
btn.style.transform = \`translate(\${dx}px, \${dy}px)\`;`,
  },
  {
    id: 'conic-border',
    section: '5.10',
    name: 'Rotating Conic Glow Border',
    category: 'Hover & 3D',
    difficulty: 'Medium',
    trigger: 'Loop',
    target: 'Featured plan cards, AI command bars',
    movement: 'CSS @property --angle 0deg -> 360deg gradient border',
    duration: '4 s infinite',
    easing: 'linear',
    summary: 'Houdini @property animates a luminous gradient perimeter smoothly on pure CSS.',
    cssCode: `@property --angle { syntax: '<angle>'; initial-value: 0deg; inherits: false; }
.glow-border {
  border: 2px solid transparent;
  background: linear-gradient(var(--surface), var(--surface)) padding-box,
              conic-gradient(from var(--angle), var(--accent), var(--accent2), var(--accent)) border-box;
  animation: spinAngle 4s linear infinite;
}
@keyframes spinAngle { to { --angle: 360deg; } }`,
  },
  {
    id: 'text-roll',
    section: '24.3',
    name: 'Rolling Text + Animated Underline',
    category: 'Hover & 3D',
    difficulty: 'Easy',
    trigger: 'Hover',
    target: 'Header nav links, inline CTAs',
    movement: 'Duplicate label rolls upward (-100%) + underline scales left-to-right',
    duration: '300–320 ms',
    easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
    summary: 'Crisp editorial link polish replacing static color swaps.',
    cssCode: `.roll { overflow: hidden; height: 1.25em; }
.roll span { display: block; transition: transform 320ms var(--ease-out); }
.roll:hover span { transform: translateY(-100%); }`,
  },
  {
    id: 'dim-siblings',
    section: '24.8',
    name: 'Focus Spotlight (Dim Siblings)',
    category: 'Hover & 3D',
    difficulty: 'Easy',
    trigger: 'Hover',
    target: 'Nav links, bento grids, logo strips',
    movement: 'Hovered item scales 1.04 while siblings fade to 35% opacity',
    duration: '240 ms',
    easing: 'ease',
    summary: 'Parent container dims unselected neighbors automatically in pure CSS.',
    cssCode: `.grid:hover .item { opacity: 0.35; }
.grid .item:hover { opacity: 1; transform: scale(1.04); }`,
  },
  {
    id: 'press-3d',
    section: '24.10',
    name: 'Press-Down 3D & Spring Card',
    category: 'Hover & 3D',
    difficulty: 'Easy',
    trigger: 'Click',
    target: 'Gamified buttons, retro/brutal CTAs',
    movement: 'translateY(5px) collapses solid bottom lip on active press',
    duration: '100 ms',
    easing: 'ease',
    summary: 'Physical mechanical key feel paired with CSS linear() spring card rebound.',
    cssCode: `.btn-3d { box-shadow: 0 6px 0 var(--border); transition: transform 100ms, box-shadow 100ms; }
.btn-3d:active { transform: translateY(5px); box-shadow: 0 1px 0 var(--border); }`,
  },

  // --- TEXT MOTION ---
  {
    id: 'typewriter',
    section: '6.1',
    name: 'Typewriter + Blinking Cursor',
    category: 'Text',
    difficulty: 'Easy',
    trigger: 'Load',
    target: 'Hero taglines, terminal headers',
    movement: 'steps(24) ch width growth + step-end caret blink',
    duration: '2.6 s',
    easing: 'steps(24)',
    summary: 'Stepped monospace character reveal that echoes CLI prompts cleanly.',
    cssCode: `.type {
  width: 0; overflow: hidden; white-space: nowrap; border-right: 2px solid;
  animation: typing 2.6s steps(24) forwards, blink 0.7s step-end infinite;
}`,
  },
  {
    id: 'gradient-text',
    section: '6.3',
    name: 'Gradient Text Shift',
    category: 'Text',
    difficulty: 'Easy',
    trigger: 'Loop',
    target: 'Hero keywords, brand marks',
    movement: 'background-position 0% -> 300% clipped to text',
    duration: '5 s infinite',
    easing: 'linear',
    summary: 'Liquid chromatic shimmer flowing continuously across display typography.',
    cssCode: `.gradient-text {
  background: linear-gradient(90deg, var(--accent), var(--accent2), #f472b6, var(--accent));
  background-size: 300% 100%; -webkit-background-clip: text; color: transparent;
  animation: shift 5s linear infinite;
}`,
  },
  {
    id: 'text-scramble',
    section: '6.5',
    name: 'Cyber Text Scramble / Decode',
    category: 'Text',
    difficulty: 'Medium',
    trigger: 'Interactive',
    target: 'Futuristic / tech headings, nav hover',
    movement: 'Random glyphs resolve left-to-right into target string',
    duration: '600 ms',
    easing: 'frame-stepped',
    summary: 'Click or hover to scramble characters through matrix glyphs before locking.',
    cssCode: `/* Driven via requestAnimationFrame or 30ms interval */
.scramble { font-variant-numeric: tabular-nums; letter-spacing: 0.04em; }`,
    jsCode: `const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%';
// Resolve iteration++ by 1/3 per frame until index < iteration`,
  },
  {
    id: 'rotating-words',
    section: '6.6',
    name: 'Vertical Word Rotator',
    category: 'Text',
    difficulty: 'Easy',
    trigger: 'Loop',
    target: 'Hero headlines ("We build [Design Systems / Motion / UI]")',
    movement: 'Vertical translateY steps inside 1.25em masked box',
    duration: '6 s cycle',
    easing: 'cubic-bezier(0.65, 0, 0.35, 1)',
    summary: 'Swaps value-prop keywords vertically in place without layout shift.',
    cssCode: `.rotator { display: inline-block; height: 1.25em; overflow: hidden; }
.rotator-track { animation: rotateWords 6s var(--ease-in-out) infinite; }`,
  },
  {
    id: 'marquee',
    section: '6.4',
    name: 'Infinite Ticker Marquee (Pause on Hover)',
    category: 'Text',
    difficulty: 'Easy',
    trigger: 'Loop',
    target: 'Logo clouds, style strip, announcement ticker',
    movement: 'Continuous translateX(0 -> -50%) on duplicated track',
    duration: '14 s linear',
    easing: 'linear',
    summary: 'Seamless dual-track ticker with gradient edge mask and hover pause.',
    cssCode: `.marquee { mask-image: linear-gradient(90deg, transparent, #000 10%, #000 90%, transparent); }
.marquee-track { display: flex; width: max-content; animation: marquee 14s linear infinite; }
.marquee:hover .marquee-track { animation-play-state: paused; }`,
  },
  {
    id: 'highlight-marker',
    section: '6.7',
    name: 'Highlight Marker Draw',
    category: 'Text',
    difficulty: 'Easy',
    trigger: 'Load',
    target: 'Key phrases in editorial copy',
    movement: 'Linear-gradient underline sweeps 0% -> 100% width',
    duration: '1 s',
    easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
    summary: 'Draws a translucent ink highlight cleanly behind emphasis phrases.',
    cssCode: `.mark {
  background: linear-gradient(var(--accent), var(--accent2)) no-repeat 0 88% / 0% 42%;
  transition: background-size 800ms var(--ease-out);
}`,
  },

  // --- ATTENTION & EXITS ---
  {
    id: 'attention-seekers',
    section: '22',
    name: 'Attention Gallery (Pulse, Ping, Heartbeat, Jello)',
    category: 'Attention & Exits',
    difficulty: 'Easy',
    trigger: 'Interactive',
    target: 'Live indicators, CTAs, notification bells',
    movement: 'Scale pulse, expanding ping ring, jello squash, tada wiggle',
    duration: '850–1500 ms',
    easing: 'ease-in-out',
    summary: 'Trigger or compare Pulse, Ping Ring, Heartbeat, Wobble, Jello, and Tada.',
    cssCode: `.ping::after { border: 2px solid currentColor; animation: ping 1.5s cubic-bezier(0,0,.2,1) infinite; }
@keyframes ping { 75%,100% { transform: scale(2.2); opacity: 0; } }`,
  },
  {
    id: 'exit-animations',
    section: '23',
    name: 'Graceful Exit & Fly-Away Dismiss',
    category: 'Attention & Exits',
    difficulty: 'Easy',
    trigger: 'Click',
    target: 'Deleted cards, closed modals, dismissed toasts',
    movement: 'Scale out (0.92 + fade) or fly-away (translate + rotate 22deg)',
    duration: '450–550 ms',
    easing: 'cubic-bezier(0.7, 0, 0.84, 0)',
    summary: 'Click to preview smooth card dismissal and spring respawn — never snap-delete.',
    cssCode: `@keyframes exitOut { to { opacity: 0; transform: scale(.92) translateY(10px); } }
@keyframes flyAway { to { transform: translate(90px, -36px) rotate(22deg); opacity: 0; } }`,
  },
  {
    id: 'error-shake',
    section: '12.6',
    name: 'Form Validation Shake & Floating Label',
    category: 'Attention & Exits',
    difficulty: 'Easy',
    trigger: 'Interactive',
    target: 'Auth forms, invalid password/email inputs',
    movement: 'translateX(±8px) shake + floating input label rise',
    duration: '200–420 ms',
    easing: 'ease-in-out',
    summary: 'Test valid floating input focus vs. instant horizontal error shake feedback.',
    cssCode: `@keyframes shake { 25% { transform: translateX(-8px); } 75% { transform: translateX(8px); } }
.field input:focus + label { transform: translateY(-1.4rem) scale(.85); }`,
  },

  // --- LOADERS & FEEDBACK ---
  {
    id: 'loaders-pack',
    section: '11 / 32',
    name: 'Loader Suite (Conic Ring, Equalizer, Typing, Skeleton)',
    category: 'Loaders & Feedback',
    difficulty: 'Easy',
    trigger: 'Loop',
    target: 'Pending buttons, data skeletons, AI streaming status',
    movement: 'Conic spin mask, staggered EQ bars, bouncing dots, shimmer gradient',
    duration: '1–1.5 s infinite',
    easing: 'linear / ease-in-out',
    summary: 'Four zero-dependency pure CSS loading states matching your active accent tokens.',
    cssCode: `.ring-loader {
  background: conic-gradient(from 0deg, transparent, var(--accent));
  mask: radial-gradient(farthest-side, transparent calc(100% - 5px), #000 0);
  animation: spin 1s linear infinite;
}`,
  },
  {
    id: 'svg-check-ring',
    section: '29 / 30',
    name: 'SVG Success Check & Progress Ring Draw',
    category: 'Loaders & Feedback',
    difficulty: 'Easy',
    trigger: 'Click',
    target: 'Order confirmation, upload progress meters',
    movement: 'stroke-dashoffset animates circle then tick cleanly',
    duration: '850 ms',
    easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
    summary: 'Click Replay to watch SVG path drawing animate completion + live percentage ring.',
    cssCode: `.check circle { stroke-dasharray: 166; stroke-dashoffset: 166; animation: draw 600ms ease forwards; }
.check path   { stroke-dasharray: 48;  stroke-dashoffset: 48;  animation: draw 350ms 450ms ease forwards; }`,
  },
  {
    id: 'toast-ripple',
    section: '12 / 29',
    name: 'Toast Notification & Toggle Switch',
    category: 'Loaders & Feedback',
    difficulty: 'Medium',
    trigger: 'Click',
    target: 'Live alerts, settings toggles, copy buttons',
    movement: 'Slide-in corner toast with shrinking TTL bar + spring switch knob',
    duration: '250–300 ms',
    easing: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
    summary: 'Trigger stacked dismissible toasts and flip an overshoot toggle switch live.',
    cssCode: `.toast { animation: toastIn 300ms var(--ease-out); }
.switch-knob { transition: transform 250ms var(--ease-back); }`,
  },

  // --- SCROLL & LAYOUT ---
  {
    id: 'scroll-progress-reveal',
    section: '4.1 / 4.4',
    name: 'Scroll Progress Bar & Intersection Reveal',
    category: 'Scroll & Layout',
    difficulty: 'Easy',
    trigger: 'Scroll',
    target: 'Reading bars, long-form feature blocks',
    movement: 'Top bar fills 0-100% + rows fade up inside scroll container',
    duration: 'scroll-linked + 500 ms',
    easing: 'linear / ease-out',
    summary: 'Scroll inside the mini preview frame to drive progress & reveal staggered cards.',
    cssCode: `.progress { transform-origin: left; transform: scaleX(var(--scroll-pct)); }
.reveal.visible { opacity: 1; transform: translateY(0); }`,
  },
  {
    id: 'before-after',
    section: '27.3',
    name: 'Before / After Comparison Slider',
    category: 'Scroll & Layout',
    difficulty: 'Medium',
    trigger: 'Interactive',
    target: 'Design comparisons, theme previews, photo edits',
    movement: 'clip-path: inset(0 calc(100% - --pos) 0 0) tracks range input',
    duration: 'Real time',
    easing: 'input-driven',
    summary: 'Drag the handle to slice between wireframe mode and full styled preview.',
    cssCode: `.compare .top {
  position: absolute; inset: 0;
  clip-path: inset(0 calc(100% - var(--pos, 50%)) 0 0);
}`,
  },
  {
    id: 'expanding-panels',
    section: '27.1',
    name: 'Expanding Accordion Gallery Panels',
    category: 'Scroll & Layout',
    difficulty: 'Easy',
    trigger: 'Hover',
    target: 'Service showcases, portfolio strips',
    movement: 'Hovered flex panel grows flex: 1 -> 4 while peers compress',
    duration: '500 ms',
    easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
    summary: 'Fluid flexbox accordion gallery powered purely by CSS flex transitions.',
    cssCode: `.panel { flex: 1; transition: flex 500ms var(--ease-out); }
.panel:hover { flex: 4; }`,
  },
  {
    id: 'flip-card-3d',
    section: '14.1',
    name: '3D Two-Sided Card Flip',
    category: 'Scroll & Layout',
    difficulty: 'Easy',
    trigger: 'Interactive',
    target: 'Pricing annual/details, interactive flashcards',
    movement: 'rotateY(180deg) with preserve-3d and backface-visibility: hidden',
    duration: '600 ms',
    easing: 'cubic-bezier(0.65, 0, 0.35, 1)',
    summary: 'Hover or click to flip seamlessly between front visual spec and back token card.',
    cssCode: `.flip-inner { transform-style: preserve-3d; transition: transform 600ms var(--ease-in-out); }
.flip.flipped .flip-inner { transform: rotateY(180deg); }
.flip-face { backface-visibility: hidden; }
.flip-back { transform: rotateY(180deg); }`,
  },

  // --- BACKGROUNDS & UI ---
  {
    id: 'aurora-gradient',
    section: '9.1 / 9.4',
    name: 'Animated Gradient & Floating Blobs',
    category: 'Backgrounds & UI',
    difficulty: 'Easy',
    trigger: 'Loop',
    target: 'Hero backdrops, glassmorphism stages',
    movement: 'Shifting 400% mesh gradient + drifting blurred orbs',
    duration: '7–9 s infinite',
    easing: 'ease-in-out alternate',
    summary: 'Atmospheric ambient backdrop pairing frosted glass foreground with drifting orbs.',
    cssCode: `.blob { filter: blur(40px); animation: float 8s ease-in-out infinite alternate; }
.bg { background-size: 400% 400%; animation: gradientMove 8s ease infinite; }`,
  },
  {
    id: 'synth-grid-stripes',
    section: '31.2 / 31.9',
    name: 'Perspective Synthwave Grid & Stripes',
    category: 'Backgrounds & UI',
    difficulty: 'Easy',
    trigger: 'Loop',
    target: 'Retro / synthwave heroes, progress banners',
    movement: 'perspective(220px) rotateX(60deg) infinite forward grid scroll',
    duration: '2.2 s linear',
    easing: 'linear',
    summary: '3D tilted cyber horizon floor sliding infinitely toward the viewport.',
    cssCode: `.grid-floor {
  background-size: 28px 28px;
  transform: perspective(220px) rotateX(60deg);
  animation: gridMove 2.2s linear infinite;
}`,
  },
  {
    id: 'tabs-accordion-nav',
    section: '7 / 46 / 50',
    name: 'Sliding Pill Tabs, Burger->X & FAQ Accordion',
    category: 'Backgrounds & UI',
    difficulty: 'Medium',
    trigger: 'Click',
    target: 'Navbars, segmented controls, FAQ blocks',
    movement: 'Spring layoutId pill glide, 3-bar hamburger -> X, grid-template-rows 0fr->1fr',
    duration: '250–350 ms',
    easing: 'spring / ease-out',
    summary: 'Interactive navigation trio: Framer layoutId pill, rotating burger menu, and smooth FAQ.',
    cssCode: `.faq-body { display: grid; grid-template-rows: 0fr; transition: grid-template-rows 300ms var(--ease-out); }
.faq.open .faq-body { grid-template-rows: 1fr; }`,
  },
];
