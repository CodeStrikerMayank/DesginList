import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Palette } from '@/types';
import {
  Sparkles,
  ArrowRight,
  Bell,
  Heart,
  X,
  Check,
  Sun,
  Moon,
  Layers,
  Zap,
  Compass,
  Terminal,
} from 'lucide-react';

interface EffectSandboxProps {
  effectId: string;
  palette: Palette;
  radius: number;
  active?: boolean;
}

const SCRAMBLE_TARGET = 'MOTION 2.0';
const SCRAMBLE_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$';

export const EffectSandbox: React.FC<EffectSandboxProps> = ({
  effectId,
  palette,
  radius,
  active = true,
}) => {
  const accent = palette.accent;
  const accent2 = palette.accent2;
  const surface = palette.surface;
  const surface2 = palette.surface2;
  const text = palette.text;
  const muted = palette.muted;
  const border = palette.border;

  const [spotlightPos, setSpotlightPos] = useState({ x: 50, y: 50, active: false });
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50, hovered: false });
  const [magnetic, setMagnetic] = useState({ x: 0, y: 0 });
  const [scrambleText, setScrambleText] = useState(SCRAMBLE_TARGET);
  const [attentionKey, setAttentionKey] = useState<'pulse' | 'ping' | 'heartbeat' | 'jello' | 'tada'>('ping');
  const [ripples, setRipples] = useState<Array<{ id: number; x: number; y: number }>>([]);
  const [annualPlan, setAnnualPlan] = useState(false);
  const [themeDark, setThemeDark] = useState(true);
  const [switchOn, setSwitchOn] = useState(true);
  const [toastCycle, setToastCycle] = useState(0);
  const [deckIndex, setDeckIndex] = useState(0);
  const [dockHover, setDockHover] = useState<number>(2);
  const [activeTab, setActiveTab] = useState(0);
  const [burgerOpen, setBurgerOpen] = useState(false);
  const [faqOpen, setFaqOpen] = useState(true);
  const [autoPhase, setAutoPhase] = useState(0);
  const scrambleTimerRef = useRef<number | null>(null);

  // Subtle autonomous playback loops for interactive showcase cards (pauses when inactive/off-screen)
  useEffect(() => {
    if (!active) return;
    const runScramble = () => {
      if (scrambleTimerRef.current !== null) window.clearInterval(scrambleTimerRef.current);
      let iter = 0;
      scrambleTimerRef.current = window.setInterval(() => {
        setScrambleText(
          SCRAMBLE_TARGET.split('')
            .map((ch, idx) => {
              if (ch === ' ') return ' ';
              if (idx < iter) return SCRAMBLE_TARGET[idx];
              return SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)];
            })
            .join('')
        );
        iter += 0.45;
        if (iter >= SCRAMBLE_TARGET.length) {
          setScrambleText(SCRAMBLE_TARGET);
          if (scrambleTimerRef.current !== null) {
            window.clearInterval(scrambleTimerRef.current);
            scrambleTimerRef.current = null;
          }
        }
      }, 32);
    };

    if (effectId === 'text-scramble') {
      runScramble();
      const iv = window.setInterval(runScramble, 2600);
      return () => {
        window.clearInterval(iv);
        if (scrambleTimerRef.current !== null) window.clearInterval(scrambleTimerRef.current);
      };
    }

    if (effectId === 'pricing-roll') {
      const iv = window.setInterval(() => setAnnualPlan((v) => !v), 2200);
      return () => window.clearInterval(iv);
    }

    if (effectId === 'circle-theme') {
      const iv = window.setInterval(() => setThemeDark((d) => !d), 2200);
      return () => window.clearInterval(iv);
    }

    if (effectId === 'toast-ripple') {
      const iv = window.setInterval(() => {
        setSwitchOn((v) => !v);
        setToastCycle((c) => c + 1);
      }, 2200);
      return () => window.clearInterval(iv);
    }

    if (effectId === 'tabs-accordion-nav') {
      const iv = window.setInterval(() => {
        setActiveTab((t) => (t + 1) % 3);
        setBurgerOpen((b) => !b);
        setFaqOpen((f) => !f);
      }, 2200);
      return () => window.clearInterval(iv);
    }

    if (effectId === 'attention-seekers') {
      const keys: Array<'ping' | 'pulse' | 'heartbeat' | 'jello' | 'tada'> = [
        'ping',
        'heartbeat',
        'jello',
        'tada',
        'pulse',
      ];
      let idx = 0;
      const iv = window.setInterval(() => {
        idx = (idx + 1) % keys.length;
        setAttentionKey(keys[idx]);
      }, 2100);
      return () => window.clearInterval(iv);
    }

    if (effectId === 'dock-magnify') {
      let step = 0;
      const iv = window.setInterval(() => {
        step = (step + 1) % 5;
        setDockHover(step);
      }, 700);
      return () => window.clearInterval(iv);
    }

    if (effectId === 'swipe-deck') {
      const iv = window.setInterval(() => setDeckIndex((i) => i + 1), 2400);
      return () => window.clearInterval(iv);
    }

    const phasedEffects = new Set([
      'youtube-buffer-bar',
      'stepped-terminal-spinner',
      'view-transition-morph',
      'iris-shutter-wipe',
      'pixel-dissolve-grid',
      'drawer-sheet-slide',
      'command-palette-pop',
      'pill-elastic-tabs',
      'confetti-like-heart',
      'neomorphic-soft-press',
      'magnetic-dock-bounce',
      'parallax-layers-depth',
      'carousel-coverflow-3d',
      'sticky-shrink-navbar',
      'masonry-bento-shift',
      'counter-odometer',
      'blur-word-stagger',
      'pull-to-refresh',
      'upload-dropzone-progress',
    ]);
    if (phasedEffects.has(effectId)) {
      const iv = window.setInterval(() => setAutoPhase((p) => (p + 1) % 6), 1400);
      return () => window.clearInterval(iv);
    }
  }, [effectId, active]);

  const rCard = Math.min(Math.max(radius, 4), 22);

  switch (effectId) {
    case 'fade-up':
      return (
        <div
          className="dl-kf-fade-up px-4 py-3 border shadow-sm text-center w-3/4"
          style={{ backgroundColor: surface2, borderColor: border, borderRadius: `${rCard}px`, color: text }}
        >
          <div className="w-8 h-1 rounded-full mx-auto mb-2" style={{ backgroundColor: accent }} />
          <div className="text-xs font-bold">Fade Up Card</div>
        </div>
      );

    case 'stagger-cascade':
      return (
        <div className="grid grid-cols-3 gap-2 w-full px-4">
          {['0ms', '110ms', '220ms'].map((delay, i) => (
            <div
              key={delay}
              className="dl-kf-fade-up p-2.5 border text-center"
              style={{
                animationDelay: delay,
                backgroundColor: surface2,
                borderColor: border,
                borderRadius: `${Math.min(rCard, 14)}px`,
                color: text,
              }}
            >
              <div className="w-5 h-5 mx-auto rounded-full" style={{ backgroundColor: i === 1 ? accent2 : accent }} />
            </div>
          ))}
        </div>
      );

    case 'blur-in':
      return (
        <div className="dl-kf-blur-in text-center px-4">
          <div className="text-lg font-extrabold tracking-tight" style={{ color: text }}>
            Crystal Focus
          </div>
          <div className="text-[10px] font-mono mt-0.5" style={{ color: accent }}>
            blur -&gt; sharp
          </div>
        </div>
      );

    case 'clip-wipe':
      return (
        <div
          className="dl-kf-wipe-right w-4/5 h-16 flex items-center justify-between px-4 border overflow-hidden"
          style={{
            background: `linear-gradient(135deg, ${accent}, ${accent2})`,
            borderColor: border,
            borderRadius: `${rCard}px`,
            color: '#ffffff',
          }}
        >
          <div className="text-xs font-extrabold">Editorial Curtain</div>
          <Sparkles className="w-4 h-4 opacity-90" />
        </div>
      );

    case 'circle-reveal':
      return (
        <div
          className="dl-kf-circle-reveal w-4/5 h-16 flex items-center justify-center border"
          style={{
            background: `radial-gradient(circle, ${accent2}, ${accent})`,
            borderColor: border,
            borderRadius: `${rCard}px`,
            color: '#ffffff',
          }}
        >
          <div className="text-xs font-extrabold tracking-wide">IRIS REVEAL</div>
        </div>
      );

    case 'zoom-back':
      return (
        <div
          className="dl-kf-zoom-in px-4 py-2 font-bold text-xs shadow-lg flex items-center gap-2"
          style={{ backgroundColor: accent, color: '#ffffff', borderRadius: `${rCard}px` }}
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>Zoom Pop</span>
        </div>
      );

    case 'bounce-in':
      return (
        <div
          className="dl-kf-bounce-in px-3.5 py-1.5 border font-mono text-xs font-bold flex items-center gap-2"
          style={{ backgroundColor: surface2, borderColor: accent2, color: accent2, borderRadius: '9999px' }}
        >
          <span className="w-2 h-2 rounded-full" style={{ backgroundColor: accent2 }} />
          NEW DROP
        </div>
      );

    case 'flip-x':
      return (
        <div
          className="dl-kf-flip-x px-4 py-2.5 border w-3/4 flex items-center justify-between"
          style={{ backgroundColor: surface2, borderColor: border, borderRadius: `${rCard}px`, color: text }}
        >
          <div className="text-sm font-extrabold">+42.8%</div>
          <div className="text-[10px] font-mono px-2 py-0.5 rounded" style={{ backgroundColor: surface, color: accent }}>
            3D
          </div>
        </div>
      );

    case 'skew-slide':
      return (
        <div
          className="dl-kf-skew-slide px-4 py-2 border font-extrabold text-xs italic tracking-tight"
          style={{ backgroundColor: surface2, borderColor: accent, color: text, borderRadius: `${Math.min(rCard, 12)}px` }}
        >
          KINETIC ENTRY &rarr;
        </div>
      );

    case 'btn-lift':
      return (
        <button
          type="button"
          className="dl-auto-lift dl-hover-lift px-5 py-2 text-xs font-bold cursor-pointer"
          style={{ backgroundColor: accent, color: '#ffffff', borderRadius: `${Math.min(rCard, 16)}px` }}
        >
          Primary Action
        </button>
      );

    case 'shine-sweep':
      return (
        <button
          type="button"
          className="dl-auto-shine relative overflow-hidden px-5 py-2 text-xs font-bold border cursor-pointer"
          style={{
            background: `linear-gradient(135deg, ${accent}, ${accent2})`,
            borderColor: 'rgba(255,255,255,0.2)',
            color: '#ffffff',
            borderRadius: `${Math.min(rCard, 16)}px`,
          }}
        >
          Glossy Sweep
        </button>
      );

    case 'fill-sweep':
      return (
        <button
          type="button"
          className="dl-auto-sweep px-5 py-2 text-xs font-bold border cursor-pointer"
          style={{ borderColor: accent, color: text, borderRadius: `${Math.min(rCard, 16)}px` }}
        >
          Fill Sweep
        </button>
      );

    case 'border-draw':
      return (
        <div
          className="dl-auto-border-box dl-hover-border-draw px-5 py-2.5 border text-xs font-semibold cursor-pointer"
          style={{ backgroundColor: surface2, color: text, borderRadius: `${Math.min(rCard, 14)}px` }}
        >
          Perimeter Trace
        </div>
      );

    case 'spotlight-card':
      return (
        <div
          onPointerMove={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            setSpotlightPos({
              x: Math.round(((e.clientX - rect.left) / rect.width) * 100),
              y: Math.round(((e.clientY - rect.top) / rect.height) * 100),
              active: true,
            });
          }}
          onPointerLeave={() => setSpotlightPos((p) => ({ ...p, active: false }))}
          className="relative w-4/5 h-20 p-3 border overflow-hidden flex flex-col justify-between cursor-crosshair select-none"
          style={{ backgroundColor: surface2, borderColor: border, borderRadius: `${rCard}px`, color: text }}
        >
          <motion.div
            className="pointer-events-none absolute inset-0"
            animate={
              spotlightPos.active
                ? undefined
                : { opacity: [0.35, 0.75, 0.35], scale: [0.96, 1.06, 0.96] }
            }
            transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
            style={{
              background: `radial-gradient(120px circle at ${spotlightPos.x}% ${spotlightPos.y}%, color-mix(in srgb, ${accent} 55%, transparent), transparent 70%)`,
            }}
          />
          <div className="relative z-10 text-[10px] font-mono" style={{ color: accent }}>SPOTLIGHT</div>
          <div className="relative z-10 text-xs font-bold">Glow Follows Cursor</div>
        </div>
      );

    case 'glare-tilt':
      return (
        <motion.div
          onPointerMove={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            const nx = (e.clientX - rect.left) / rect.width - 0.5;
            const ny = (e.clientY - rect.top) / rect.height - 0.5;
            setTilt({
              rx: Math.round(-ny * 22),
              ry: Math.round(nx * 22),
              gx: Math.round((nx + 0.5) * 100),
              gy: Math.round((ny + 0.5) * 100),
              hovered: true,
            });
          }}
          onPointerLeave={() => setTilt({ rx: 0, ry: 0, gx: 50, gy: 50, hovered: false })}
          animate={
            tilt.hovered
              ? { rotateX: tilt.rx, rotateY: tilt.ry }
              : { rotateX: [0, 8, -8, 0], rotateY: [0, -10, 10, 0] }
          }
          transition={
            tilt.hovered
              ? { duration: 0.1 }
              : { duration: 3.6, repeat: Infinity, ease: 'easeInOut' }
          }
          className="relative w-4/5 h-20 p-3 border flex flex-col justify-between cursor-pointer select-none overflow-hidden"
          style={{
            backgroundColor: surface2,
            borderColor: accent,
            borderRadius: `${rCard}px`,
            color: text,
            transformPerspective: 600,
          }}
        >
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background: `radial-gradient(110px circle at ${tilt.gx}% ${tilt.gy}%, rgba(255,255,255,0.24), transparent 70%)`,
            }}
          />
          <span className="relative z-10 text-[10px] font-mono" style={{ color: accent2 }}>3D TILT</span>
          <span className="relative z-10 text-xs font-bold">Perspective Card</span>
        </motion.div>
      );

    case 'magnetic-btn':
      return (
        <div
          onPointerMove={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            setMagnetic({
              x: Math.round((e.clientX - (rect.left + rect.width / 2)) * 0.35),
              y: Math.round((e.clientY - (rect.top + rect.height / 2)) * 0.35),
            });
          }}
          onPointerLeave={() => setMagnetic({ x: 0, y: 0 })}
          className="w-full h-20 flex items-center justify-center"
        >
          <motion.button
            type="button"
            animate={
              magnetic.x !== 0 || magnetic.y !== 0
                ? { x: magnetic.x, y: magnetic.y }
                : { x: [-10, 10, -10], y: [-3, 3, -3] }
            }
            transition={
              magnetic.x !== 0 || magnetic.y !== 0
                ? { type: 'spring', stiffness: 260, damping: 18 }
                : { duration: 2.6, repeat: Infinity, ease: 'easeInOut' }
            }
            className="px-4 py-2 text-xs font-bold flex items-center gap-1.5 cursor-pointer shadow-lg"
            style={{ backgroundColor: accent, color: '#ffffff', borderRadius: '9999px' }}
          >
            <span>Magnetic</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </motion.button>
        </div>
      );

    case 'conic-border':
      return (
        <div className="dl-conic-border px-5 py-2.5 text-center" style={{ borderRadius: `${rCard}px`, color: text }}>
          <div className="text-xs font-bold">Conic Glow Frame</div>
        </div>
      );

    case 'text-roll':
      return (
        <div className="flex items-center gap-4">
          <div className="dl-auto-roll text-xs font-bold" style={{ color: text }}>
            <span>
              Explore UI<br />
              <span style={{ color: accent }}>Explore UI</span>
            </span>
          </div>
          <span className="dl-hover-underline text-xs font-bold cursor-pointer" style={{ color: text }}>
            Underline
          </span>
        </div>
      );

    case 'dim-siblings':
      return (
        <div className="dl-dim-grid flex items-center gap-2 px-3">
          {['Pick', 'Mix', 'Ship'].map((label, i) => (
            <motion.div
              key={label}
              animate={{ opacity: [0.45, i === 1 ? 1 : 0.45, 1, 0.45] }}
              transition={{ duration: 2.8, delay: i * 0.5, repeat: Infinity }}
              className="dl-dim-item px-3 py-1.5 border text-xs font-bold cursor-pointer"
              style={{
                backgroundColor: surface2,
                borderColor: i === 1 ? accent : border,
                borderRadius: `${Math.min(rCard, 12)}px`,
                color: text,
              }}
            >
              {label}
            </motion.div>
          ))}
        </div>
      );

    case 'press-3d':
      return (
        <div className="flex items-center gap-3">
          <button
            type="button"
            className="dl-auto-press3d dl-btn-3d px-4 py-2 text-xs font-extrabold cursor-pointer"
            style={{ backgroundColor: accent, color: '#ffffff', borderRadius: `${Math.min(rCard, 12)}px` }}
          >
            3D Press
          </button>
          <div
            className="dl-spring-card px-3 py-2 border text-[11px] font-bold cursor-pointer"
            style={{ backgroundColor: surface2, borderColor: border, borderRadius: `${Math.min(rCard, 12)}px`, color: text }}
          >
            Spring
          </div>
        </div>
      );

    case 'image-caption-overlay':
      return (
        <div
          className="dl-image-reveal-card relative w-4/5 h-20 overflow-hidden border cursor-pointer"
          style={{ borderColor: border, borderRadius: `${rCard}px` }}
        >
          <div
            className="dl-image-reveal-thumb absolute inset-0"
            style={{ background: `linear-gradient(135deg, ${accent}, ${accent2} 65%, ${surface2})` }}
          />
          <div className="dl-auto-caption-bar absolute inset-0 bg-black/50 p-2.5 flex items-end justify-between text-white">
            <span className="text-xs font-bold">Overlay Caption</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </div>
        </div>
      );

    case 'confetti-click':
      return (
        <motion.button
          type="button"
          animate={{ scale: [1, 1.07, 0.96, 1] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          whileTap={{ scale: 0.9 }}
          onClick={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            confetti({
              particleCount: 36,
              spread: 60,
              origin: {
                x: (rect.left + rect.width / 2) / window.innerWidth,
                y: (rect.top + rect.height / 2) / window.innerHeight,
              },
              colors: [accent, accent2, '#ffffff', '#f472b6'],
              disableForReducedMotion: true,
            });
          }}
          className="px-4 py-2 text-xs font-extrabold shadow-lg flex items-center gap-2 cursor-pointer"
          style={{ background: `linear-gradient(135deg, ${accent}, ${accent2})`, color: '#ffffff', borderRadius: `${Math.min(rCard, 16)}px` }}
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>Celebrate Burst</span>
        </motion.button>
      );

    case 'ripple-click':
      return (
        <button
          type="button"
          onClick={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            const id = Date.now() + Math.random();
            setRipples((r) => [...r.slice(-2), { id, x: e.clientX - rect.left, y: e.clientY - rect.top }]);
            window.setTimeout(() => setRipples((r) => r.filter((item) => item.id !== id)), 600);
          }}
          className="relative overflow-hidden w-4/5 h-16 border flex items-center justify-center cursor-pointer select-none"
          style={{ backgroundColor: accent, borderColor: 'rgba(255,255,255,0.2)', color: '#ffffff', borderRadius: `${rCard}px` }}
        >
          <span className="dl-auto-ripple-ring" style={{ left: '50%', top: '50%' }} />
          {ripples.map((rp) => (
            <span key={rp.id} className="dl-ripple-ring" style={{ left: rp.x, top: rp.y }} />
          ))}
          <span className="text-xs font-extrabold">Ripple Wave</span>
        </button>
      );

    case 'liquid-fill':
      return (
        <button
          type="button"
          className="dl-liquid-btn px-5 py-2 border text-xs font-extrabold cursor-pointer"
          style={{ borderColor: accent2, color: text, borderRadius: '9999px', backgroundColor: surface2 }}
        >
          <span className="dl-auto-liquid-wave" />
          <span className="relative z-10">Liquid Rise</span>
        </button>
      );

    case 'circle-theme':
      return (
        <button
          type="button"
          onClick={() => setThemeDark((d) => !d)}
          className="w-4/5 h-16 border relative overflow-hidden px-3.5 flex items-center justify-between cursor-pointer transition-colors duration-500"
          style={{
            backgroundColor: themeDark ? '#0b0c15' : '#f8fafc',
            borderColor: themeDark ? border : '#cbd5e1',
            color: themeDark ? '#f8fafc' : '#0f172a',
            borderRadius: `${rCard}px`,
          }}
        >
          <span className="text-xs font-extrabold">{themeDark ? 'Dark Mode' : 'Light Mode'}</span>
          <motion.div
            key={themeDark ? 'moon' : 'sun'}
            initial={{ rotate: -90, scale: 0.4, opacity: 0 }}
            animate={{ rotate: 0, scale: 1, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 320, damping: 18 }}
            className="w-8 h-8 rounded-full flex items-center justify-center"
            style={{ backgroundColor: accent, color: '#ffffff' }}
          >
            {themeDark ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
          </motion.div>
        </button>
      );

    case 'arrow-slide-cta':
      return (
        <motion.div
          animate={{ x: [0, 3, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          className="dl-cta-arrow-spin px-4 py-2 border flex items-center gap-2 text-xs font-bold"
          style={{ backgroundColor: surface2, borderColor: accent, color: text, borderRadius: '9999px' }}
        >
          <motion.span
            animate={{ rotate: [0, 360] }}
            transition={{ duration: 2.6, repeat: Infinity, ease: [0.34, 1.56, 0.64, 1] }}
            className="w-6 h-6 rounded-full flex items-center justify-center text-white"
            style={{ backgroundColor: accent }}
          >
            <Zap className="w-3.5 h-3.5" />
          </motion.span>
          <span>Launch</span>
          <ArrowRight className="dl-cta-arrow w-4 h-4" style={{ color: accent2 }} />
        </motion.div>
      );

    case 'pricing-roll':
      return (
        <div
          className="w-4/5 px-3.5 py-2 border flex items-center justify-between gap-2"
          style={{ backgroundColor: surface2, borderColor: border, borderRadius: `${rCard}px`, color: text }}
        >
          <div className="text-base font-black flex items-baseline gap-0.5 overflow-hidden h-6">
            <span>$</span>
            <AnimatePresence mode="wait">
              <motion.span
                key={annualPlan ? '15' : '19'}
                initial={{ y: 14, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -14, opacity: 0 }}
                transition={{ duration: 0.22 }}
              >
                {annualPlan ? '15' : '19'}
              </motion.span>
            </AnimatePresence>
            <span className="text-[10px] font-normal opacity-60">/mo</span>
          </div>
          <span
            className="px-2 py-0.5 rounded-full text-[10px] font-bold"
            style={{ backgroundColor: accent, color: '#ffffff' }}
          >
            {annualPlan ? 'Yearly' : 'Monthly'}
          </span>
        </div>
      );

    case 'swipe-deck': {
      const deckItems = ['Bento Motion', 'Spring Drag', 'Card Deck'];
      const currentLabel = deckItems[deckIndex % deckItems.length];
      return (
        <div className="w-full h-20 flex items-center justify-center relative select-none">
          <div className="relative w-44 h-14">
            <div
              className="absolute inset-0 translate-y-1.5 scale-95 border opacity-55"
              style={{ backgroundColor: surface, borderColor: border, borderRadius: `${Math.min(rCard, 14)}px` }}
            />
            <AnimatePresence mode="popLayout">
              <motion.div
                key={deckIndex}
                drag="x"
                dragConstraints={{ left: -40, right: 40 }}
                dragElastic={0.45}
                initial={{ opacity: 0, scale: 0.9, y: 8 }}
                animate={{ opacity: 1, scale: 1, y: 0, rotate: 0 }}
                exit={{ opacity: 0, x: 70, rotate: 14 }}
                transition={{ duration: 0.35 }}
                onClick={() => setDeckIndex((i) => i + 1)}
                className="relative w-full h-full px-3.5 py-2 border flex items-center justify-between cursor-grab active:cursor-grabbing shadow-lg"
                style={{
                  background: `linear-gradient(135deg, ${surface2}, ${surface})`,
                  borderColor: accent,
                  borderRadius: `${Math.min(rCard, 14)}px`,
                  color: text,
                }}
              >
                <div className="text-xs font-extrabold">{currentLabel}</div>
                <ArrowRight className="w-3.5 h-3.5" style={{ color: accent }} />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      );
    }

    case 'dock-magnify': {
      const icons = [Sparkles, Layers, Zap, Compass, Terminal];
      return (
        <div
          className="px-3 py-2 rounded-2xl border flex items-end gap-2"
          style={{ backgroundColor: surface2, borderColor: border }}
        >
          {icons.map((Icon, i) => {
            const dist = Math.abs(dockHover - i);
            const scale = dist === 0 ? 1.42 : dist === 1 ? 1.18 : 1;
            return (
              <motion.button
                key={i}
                type="button"
                onMouseEnter={() => setDockHover(i)}
                animate={{ scale, y: dist === 0 ? -5 : 0 }}
                transition={{ type: 'spring', stiffness: 360, damping: 20 }}
                className="w-7 h-7 rounded-xl flex items-center justify-center cursor-pointer"
                style={{
                  backgroundColor: dist === 0 ? accent : surface,
                  color: dist === 0 ? '#ffffff' : text,
                }}
              >
                <Icon className="w-3.5 h-3.5" />
              </motion.button>
            );
          })}
        </div>
      );
    }

    case 'typewriter':
      return (
        <div
          className="px-3 py-2 border font-mono text-xs"
          style={{ backgroundColor: surface2, borderColor: border, borderRadius: `${Math.min(rCard, 10)}px`, color: accent2 }}
        >
          <span className="dl-kf-typewriter">$ deploy:motion --loop</span>
        </div>
      );

    case 'gradient-text':
      return (
        <div className="text-center px-3">
          <div className="dl-kf-gradient-text text-xl font-black tracking-tight">
            Chromatic Type
          </div>
        </div>
      );

    case 'text-scramble':
      return (
        <div
          className="px-4 py-2 border font-mono text-xs font-bold tracking-wider"
          style={{ backgroundColor: surface2, borderColor: accent, color: text, borderRadius: `${Math.min(rCard, 12)}px` }}
        >
          {scrambleText}
        </div>
      );

    case 'rotating-words':
      return (
        <div className="text-sm font-bold flex items-center gap-1.5" style={{ color: text }}>
          <span>Ship</span>
          <span className="dl-kf-rotator px-2 py-0.5 rounded" style={{ backgroundColor: surface2, color: accent }}>
            <span className="dl-kf-rotator-track">
              <span>Interfaces</span>
              <span>Animations</span>
              <span>Systems</span>
              <span>Interfaces</span>
            </span>
          </span>
        </div>
      );

    case 'marquee':
      return (
        <div
          className="w-full overflow-hidden py-1"
          style={{
            WebkitMaskImage: 'linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent)',
            maskImage: 'linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent)',
          }}
        >
          <div className="dl-kf-marquee gap-2">
            {['SPRING', 'STAGGER', 'BLUR', 'PARALLAX', 'TILT', 'SPRING', 'STAGGER', 'BLUR', 'PARALLAX', 'TILT'].map(
              (item, i) => (
                <span
                  key={`${item}-${i}`}
                  className="px-2.5 py-1 border text-[10px] font-mono font-bold whitespace-nowrap"
                  style={{ backgroundColor: surface2, borderColor: border, borderRadius: '9999px', color: i % 2 === 0 ? accent : text }}
                >
                  {item}
                </span>
              )
            )}
          </div>
        </div>
      );

    case 'highlight-marker':
      return (
        <div className="text-sm font-semibold px-4 text-center" style={{ color: text }}>
          <span className="dl-kf-highlight px-1.5 font-extrabold">Spatial Confidence</span>
        </div>
      );

    case 'attention-seekers':
      return (
        <div className="flex items-center justify-center gap-4">
          {attentionKey === 'ping' ? (
            <span className="dl-kf-ping inline-flex w-4 h-4 rounded-full" style={{ backgroundColor: accent, color: accent }} />
          ) : attentionKey === 'heartbeat' ? (
            <Heart className="w-7 h-7 dl-kf-heartbeat" style={{ color: '#f43f5e', fill: '#f43f5e' }} />
          ) : (
            <div
              className={`px-4 py-1.5 text-xs font-bold ${
                attentionKey === 'pulse' ? 'dl-kf-pulse' : attentionKey === 'jello' ? 'dl-kf-jello' : 'dl-kf-tada'
              }`}
              style={{ backgroundColor: accent, color: '#ffffff', borderRadius: '9999px' }}
            >
              {attentionKey.toUpperCase()}
            </div>
          )}
        </div>
      );

    case 'exit-animations':
      return (
        <div
          className="dl-kf-fly-away px-4 py-2 border flex items-center gap-3 text-xs font-bold"
          style={{ backgroundColor: surface2, borderColor: border, borderRadius: `${Math.min(rCard, 12)}px`, color: text }}
        >
          <span>Dismiss Card</span>
          <X className="w-3.5 h-3.5" style={{ color: accent }} />
        </div>
      );

    case 'error-shake':
      return (
        <div
          className="dl-kf-shake w-3/4 px-3 py-2 border text-xs font-mono text-center"
          style={{ backgroundColor: surface2, borderColor: '#f43f5e', borderRadius: `${Math.min(rCard, 10)}px`, color: '#fda4af' }}
        >
          Invalid Token · Shake
        </div>
      );

    case 'loaders-pack':
      return (
        <div className="flex items-center justify-around w-full px-3">
          <div className="dl-ring-spinner w-7 h-7" />
          <div className="flex items-end gap-1 h-6">
            {[0, 0.12, 0.24, 0.36].map((delay, i) => (
              <span
                key={i}
                className="dl-eq-bar w-1.5 h-6 rounded-sm"
                style={{ backgroundColor: i % 2 === 0 ? accent : accent2, animationDelay: `${delay}s` }}
              />
            ))}
          </div>
          <div className="flex items-center gap-1">
            {[0, 0.2, 0.4].map((delay, i) => (
              <span key={i} className="dl-dot-bounce w-2 h-2 rounded-full" style={{ backgroundColor: accent2, animationDelay: `${delay}s` }} />
            ))}
          </div>
          <div className="dl-skeleton w-12 h-5 rounded-md" />
        </div>
      );

    case 'svg-check-ring':
      return (
        <div className="flex items-center gap-4">
          <svg viewBox="0 0 56 56" className="w-12 h-12 -rotate-90" aria-hidden="true">
            <circle cx="28" cy="28" r="24" fill="none" stroke={border} strokeWidth="4" />
            <circle
              cx="28"
              cy="28"
              r="24"
              fill="none"
              stroke={accent}
              strokeWidth="4"
              strokeLinecap="round"
              className="dl-auto-ring"
            />
          </svg>
          <div className="text-xs font-bold" style={{ color: text }}>SVG Progress Ring</div>
        </div>
      );

    case 'animated-chart':
      return (
        <div className="w-4/5 h-16 flex items-end justify-between gap-2 px-3 pb-1 border-b" style={{ borderColor: border }}>
          {[38, 65, 52, 88, 72, 96].map((pct, i) => (
            <div
              key={i}
              className="dl-auto-chart-bar flex-1 rounded-t-md"
              style={{
                height: `${pct}%`,
                animationDelay: `${i * 90}ms`,
                background: i % 2 === 0 ? accent : accent2,
              }}
            />
          ))}
        </div>
      );

    case 'toast-ripple':
      return (
        <div className="w-full h-20 flex flex-col items-center justify-center gap-2 px-3 overflow-hidden">
          <div
            className="w-10 h-5 rounded-full p-0.5 flex items-center transition-colors"
            style={{ backgroundColor: switchOn ? accent2 : border }}
          >
            <motion.span
              layout
              transition={{ type: 'spring', stiffness: 420, damping: 24 }}
              className="w-4 h-4 rounded-full bg-white shadow"
              style={{ marginLeft: switchOn ? 'auto' : '0px' }}
            />
          </div>
          <AnimatePresence mode="wait">
            <motion.div
              key={toastCycle}
              initial={{ opacity: 0, y: 10, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, x: 32 }}
              className="px-3 py-1 rounded-full border text-[10px] font-mono flex items-center gap-1.5"
              style={{ backgroundColor: surface2, borderColor: accent2, color: text }}
            >
              <Bell className="w-3 h-3" style={{ color: accent2 }} />
              <span>Token Synced</span>
            </motion.div>
          </AnimatePresence>
        </div>
      );

    case 'scroll-progress-reveal':
      return (
        <div className="w-4/5 space-y-2">
          <div className="h-1.5 w-full rounded-full overflow-hidden bg-black/25">
            <motion.div
              animate={{ width: ['15%', '100%', '15%'] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              className="h-full rounded-full"
              style={{ backgroundColor: accent }}
            />
          </div>
          <div className="flex gap-1.5">
            {[1, 2, 3].map((n) => (
              <div
                key={n}
                className="dl-kf-fade-up flex-1 py-2 text-center border text-[10px] font-mono"
                style={{
                  animationDelay: `${n * 140}ms`,
                  backgroundColor: surface2,
                  borderColor: border,
                  borderRadius: '8px',
                  color: text,
                }}
              >
                0{n}
              </div>
            ))}
          </div>
        </div>
      );

    case 'before-after':
      return (
        <div
          className="relative w-4/5 h-16 border overflow-hidden select-none"
          style={{ borderColor: border, borderRadius: `${Math.min(rCard, 12)}px` }}
        >
          <div
            className="absolute inset-0 flex items-center justify-end pr-3 text-[10px] font-mono"
            style={{ backgroundColor: surface2, color: muted }}
          >
            WIREFRAME
          </div>
          <div
            className="dl-auto-compare absolute inset-0 flex items-center pl-3 text-[11px] font-extrabold text-white"
            style={{ background: `linear-gradient(135deg, ${accent}, ${accent2})` }}
          >
            STYLED UI
          </div>
        </div>
      );

    case 'expanding-panels':
      return (
        <div className="flex gap-1.5 w-4/5 h-16">
          {['01', '02', '03'].map((num, idx) => (
            <motion.div
              key={num}
              animate={{ flexGrow: idx === 1 ? [1, 3.2, 1] : [1, 1, 1] }}
              transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
              className="flex-1 hover:flex-[3.5] transition-[flex] duration-300 rounded-lg border flex items-end p-2 cursor-pointer overflow-hidden"
              style={{
                background: idx === 1 ? `linear-gradient(135deg, ${accent}, ${accent2})` : surface2,
                borderColor: border,
                color: idx === 1 ? '#ffffff' : text,
              }}
            >
              <span className="text-[10px] font-mono font-bold">{num}</span>
            </motion.div>
          ))}
        </div>
      );

    case 'flip-card-3d':
      return (
        <div className="w-4/5 h-16" style={{ perspective: '800px' }}>
          <div className="dl-auto-flip3d relative w-full h-full">
            <div
              className="absolute inset-0 px-3.5 border flex items-center justify-between"
              style={{
                backfaceVisibility: 'hidden',
                backgroundColor: surface2,
                borderColor: accent,
                borderRadius: `${rCard}px`,
                color: text,
              }}
            >
              <span className="text-xs font-bold">Front Spec</span>
              <Check className="w-3.5 h-3.5" style={{ color: accent }} />
            </div>
            <div
              className="absolute inset-0 px-3.5 border flex items-center justify-between"
              style={{
                backfaceVisibility: 'hidden',
                transform: 'rotateY(180deg)',
                background: `linear-gradient(135deg, ${accent}, ${accent2})`,
                borderColor: border,
                borderRadius: `${rCard}px`,
                color: '#ffffff',
              }}
            >
              <span className="text-xs font-bold">Back Tokens</span>
              <Sparkles className="w-3.5 h-3.5" />
            </div>
          </div>
        </div>
      );

    case 'aurora-gradient':
      return (
        <div
          className="relative w-4/5 h-16 overflow-hidden border flex items-center justify-center"
          style={{ borderColor: border, borderRadius: `${rCard}px`, backgroundColor: surface2 }}
        >
          <div className="dl-orb-float-1 absolute -top-6 -left-6 w-20 h-20 rounded-full blur-xl opacity-75" style={{ backgroundColor: accent }} />
          <div className="dl-orb-float-2 absolute -bottom-6 -right-6 w-20 h-20 rounded-full blur-xl opacity-75" style={{ backgroundColor: accent2 }} />
          <div className="relative z-10 px-3 py-1 rounded-full border border-white/25 bg-white/10 backdrop-blur-md text-[10px] font-bold text-white">
            Aurora Orbs
          </div>
        </div>
      );

    case 'svg-blob-morph':
      return (
        <div className="relative flex items-center justify-center w-full h-20">
          <div
            className="dl-morph-blob w-16 h-16 flex items-center justify-center text-white text-[10px] font-mono font-bold shadow-xl"
            style={{ background: `linear-gradient(135deg, ${accent}, ${accent2})` }}
          >
            BLOB
          </div>
        </div>
      );

    case 'synth-grid-stripes':
      return (
        <div
          className="relative w-4/5 h-16 overflow-hidden border flex items-start justify-center pt-2"
          style={{ borderColor: border, borderRadius: `${rCard}px`, backgroundColor: '#090915' }}
        >
          <div className="dl-bg-grid-floor absolute bottom-0 left-0 right-0 h-12 opacity-80" />
          <div className="dl-bg-stripes relative z-10 px-2.5 py-0.5 rounded-full text-[9px] font-mono font-bold text-white">
            3D GRID
          </div>
        </div>
      );

    case 'tabs-accordion-nav':
      return (
        <div className="w-4/5 space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <div className="flex p-0.5 rounded-full border relative" style={{ backgroundColor: surface2, borderColor: border }}>
              {['CSS', 'React', 'GSAP'].map((tab, idx) => (
                <div
                  key={tab}
                  className="relative px-2 py-0.5 text-[10px] font-bold rounded-full z-10"
                  style={{ color: activeTab === idx ? '#ffffff' : muted }}
                >
                  {activeTab === idx && (
                    <motion.span
                      layoutId="motion-demo-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                      className="absolute inset-0 rounded-full -z-10"
                      style={{ backgroundColor: accent }}
                    />
                  )}
                  {tab}
                </div>
              ))}
            </div>
            <div className="p-1.5 rounded border" style={{ backgroundColor: surface2, borderColor: border }}>
              <div className="w-3.5 h-2.5 flex flex-col justify-between">
                <span
                  className="h-0.5 w-full bg-current transition-transform duration-200"
                  style={{ color: text, transform: burgerOpen ? 'translateY(4px) rotate(45deg)' : 'none' }}
                />
                <span
                  className="h-0.5 w-full bg-current transition-opacity duration-150"
                  style={{ color: text, opacity: burgerOpen ? 0 : 1 }}
                />
                <span
                  className="h-0.5 w-full bg-current transition-transform duration-200"
                  style={{ color: text, transform: burgerOpen ? 'translateY(-4px) rotate(-45deg)' : 'none' }}
                />
              </div>
            </div>
          </div>
          <div
            className="grid transition-[grid-template-rows] duration-300 px-2.5 py-1 rounded border text-[10px]"
            style={{ gridTemplateRows: faqOpen ? '1fr' : '0fr', backgroundColor: surface2, borderColor: border, color: muted }}
          >
            <div className="overflow-hidden truncate">Grid Accordion Smooth Expand</div>
          </div>
        </div>
      );

    // --- BUFFERING SUITE (ALL TYPES) ---
    case 'dual-ring-buffer':
      return (
        <div className="relative w-12 h-12 flex items-center justify-center">
          <div className="dl-buf-dual-outer absolute inset-0" />
          <div className="dl-buf-dual-inner w-7 h-7" />
        </div>
      );

    case 'ios-spinner-blade':
      return (
        <div className="relative w-10 h-10 flex items-center justify-center">
          {Array.from({ length: 12 }).map((_, i) => (
            <span
              key={i}
              className="dl-buf-ios-blade absolute w-[2.5px] h-2.5 rounded-full"
              style={{
                backgroundColor: text,
                transform: `rotate(${i * 30}deg) translateY(-13px)`,
                animationDelay: `${(-11 + i) * 0.083}s`,
              }}
            />
          ))}
        </div>
      );

    case 'material-dash-arc':
      return (
        <svg viewBox="0 0 50 50" className="dl-buf-material-svg w-11 h-11" aria-hidden="true">
          <circle
            cx="25"
            cy="25"
            r="19"
            fill="none"
            stroke={accent}
            strokeWidth="4"
            strokeLinecap="round"
            className="dl-buf-material-arc"
          />
        </svg>
      );

    case 'orbital-atom-spinner':
      return (
        <div className="relative w-14 h-14 flex items-center justify-center" style={{ perspective: '240px' }}>
          <div
            className="dl-buf-orbit-a absolute inset-1 rounded-full border-t-[3px] border-l-[3px] border-transparent"
            style={{ borderTopColor: accent, borderLeftColor: accent }}
          />
          <div
            className="dl-buf-orbit-b absolute inset-1 rounded-full border-t-[3px] border-l-[3px] border-transparent"
            style={{ borderTopColor: accent2, borderLeftColor: accent2 }}
          />
          <div
            className="dl-buf-orbit-c absolute inset-1 rounded-full border-t-[3px] border-l-[3px] border-transparent"
            style={{ borderTopColor: text, borderLeftColor: text }}
          />
          <span className="w-2 h-2 rounded-full" style={{ backgroundColor: accent }} />
        </div>
      );

    case 'youtube-buffer-bar': {
      const playPct = 22 + (autoPhase % 5) * 14;
      const bufPct = Math.min(96, playPct + 24);
      return (
        <div
          className="w-4/5 p-3 border flex flex-col gap-2.5"
          style={{ backgroundColor: surface2, borderColor: border, borderRadius: `${Math.min(rCard, 12)}px` }}
        >
          <div className="flex items-center justify-between text-[10px] font-mono" style={{ color: muted }}>
            <span className="flex items-center gap-1.5">
              <span className="dl-ring-spinner w-3.5 h-3.5 inline-block" />
              Buffering stream...
            </span>
            <span style={{ color: text }}>{playPct}%</span>
          </div>
          <div className="relative h-2 w-full rounded-full overflow-hidden bg-black/40">
            <div
              className="absolute inset-y-0 left-0 rounded-full transition-all duration-500"
              style={{ width: `${bufPct}%`, backgroundColor: accent2, opacity: 0.35 }}
            />
            <div
              className="absolute inset-y-0 left-0 rounded-full transition-all duration-300"
              style={{ width: `${playPct}%`, backgroundColor: accent }}
            />
          </div>
        </div>
      );
    }

    case 'netflix-pulse-ring':
      return (
        <div className="relative w-20 h-20 flex items-center justify-center">
          {[0, 0.65, 1.3].map((delay, i) => (
            <span
              key={i}
              className="dl-buf-sonar-ring absolute w-10 h-10 rounded-full border-2"
              style={{ borderColor: i === 1 ? accent2 : accent, animationDelay: `${delay}s` }}
            />
          ))}
          <div
            className="w-5 h-5 rounded-full flex items-center justify-center text-[9px] font-bold text-white"
            style={{ backgroundColor: accent }}
          >
            HD
          </div>
        </div>
      );

    case 'shimmer-card-skeleton':
      return (
        <div
          className="w-4/5 p-2.5 border flex items-center gap-2.5"
          style={{ backgroundColor: surface2, borderColor: border, borderRadius: `${Math.min(rCard, 12)}px` }}
        >
          <div className="dl-skeleton w-9 h-9 rounded-full shrink-0" />
          <div className="flex-1 space-y-1.5">
            <div className="dl-skeleton h-2.5 w-3/4 rounded" />
            <div className="dl-skeleton h-2 w-1/2 rounded" />
            <div className="dl-skeleton h-2 w-5/6 rounded" />
          </div>
        </div>
      );

    case 'typing-chat-bubble':
      return (
        <div
          className="px-4 py-2.5 rounded-2xl rounded-bl-sm border flex items-center gap-1.5"
          style={{ backgroundColor: surface2, borderColor: accent }}
        >
          {[0, 0.18, 0.36].map((delay, i) => (
            <span
              key={i}
              className="dl-dot-bounce w-2 h-2 rounded-full"
              style={{ backgroundColor: i === 1 ? accent2 : accent, animationDelay: `${delay}s` }}
            />
          ))}
        </div>
      );

    case 'newton-cradle-dots':
      return (
        <div className="flex items-center justify-center gap-1 pt-4">
          <span className="dl-buf-newton-left w-3 h-3 rounded-full" style={{ backgroundColor: accent }} />
          <span className="w-3 h-3 rounded-full" style={{ backgroundColor: text, opacity: 0.7 }} />
          <span className="w-3 h-3 rounded-full" style={{ backgroundColor: text, opacity: 0.7 }} />
          <span className="dl-buf-newton-right w-3 h-3 rounded-full" style={{ backgroundColor: accent2 }} />
        </div>
      );

    case 'gooey-metaball-merge':
      return (
        <div className="relative w-36 h-12 flex items-center justify-center">
          <motion.div
            animate={{ x: [-22, 0, -22], scale: [1, 1.18, 1] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            className="w-6 h-6 rounded-full"
            style={{ backgroundColor: accent }}
          />
          <motion.div
            animate={{ x: [22, 0, 22], scale: [1, 1.18, 1] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            className="w-6 h-6 rounded-full -ml-2"
            style={{ backgroundColor: accent2 }}
          />
        </div>
      );

    case 'infinity-path-loop':
      return (
        <svg viewBox="0 0 120 50" className="w-28 h-12" aria-hidden="true">
          <path
            d="M30,25 C30,10 10,10 10,25 C10,40 30,40 45,25 C60,10 80,10 90,25 C100,40 110,35 110,25 C110,15 100,10 90,25 C80,40 60,40 45,25 Z"
            fill="none"
            stroke={border}
            strokeWidth="4"
          />
          <path
            d="M30,25 C30,10 10,10 10,25 C10,40 30,40 45,25 C60,10 80,10 90,25 C100,40 110,35 110,25 C110,15 100,10 90,25 C80,40 60,40 45,25 Z"
            fill="none"
            stroke={accent}
            strokeWidth="4"
            strokeLinecap="round"
            className="dl-buf-infinity"
          />
        </svg>
      );

    case 'indeterminate-rail':
      return (
        <div
          className="w-4/5 p-3 border space-y-2"
          style={{ backgroundColor: surface2, borderColor: border, borderRadius: `${Math.min(rCard, 12)}px` }}
        >
          <div className="h-1.5 w-full rounded-full overflow-hidden bg-black/30 relative">
            <div
              className="dl-buf-indeterminate h-full w-1/2 rounded-full"
              style={{ background: `linear-gradient(90deg, ${accent}, ${accent2})` }}
            />
          </div>
          <div className="text-[10px] font-mono text-center" style={{ color: muted }}>
            Loading route chunk...
          </div>
        </div>
      );

    case 'hour-sand-flip':
      return (
        <div
          className="dl-buf-cube w-10 h-10"
          style={{
            background: `linear-gradient(135deg, ${accent}, ${accent2})`,
            borderRadius: `${Math.min(rCard, 10)}px`,
          }}
        />
      );

    case 'dna-helix-wave':
      return (
        <div className="flex items-center justify-center gap-2 h-14">
          {Array.from({ length: 8 }).map((_, i) => (
            <span
              key={i}
              className="dl-buf-dna-dot w-2 h-2 rounded-full"
              style={{
                backgroundColor: i % 2 === 0 ? accent : accent2,
                animationDelay: `${i * 0.11}s`,
              }}
            />
          ))}
        </div>
      );

    case 'orbiting-planets-loader':
      return (
        <div className="relative w-16 h-16 flex items-center justify-center">
          <span className="w-3 h-3 rounded-full" style={{ backgroundColor: accent }} />
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 1.7, repeat: Infinity, ease: 'linear' }}
            className="absolute w-9 h-9 rounded-full border"
            style={{ borderColor: border }}
          >
            <span
              className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full"
              style={{ backgroundColor: accent2 }}
            />
          </motion.div>
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 2.8, repeat: Infinity, ease: 'linear' }}
            className="absolute w-14 h-14 rounded-full border"
            style={{ borderColor: border }}
          >
            <span
              className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full"
              style={{ backgroundColor: accent }}
            />
          </motion.div>
        </div>
      );

    case 'stepped-terminal-spinner': {
      const glyph = ['⠋', '⠙', '⠹', '⠸', '⠼', '⠴'][autoPhase % 6];
      const blocks = (autoPhase % 6) + 3;
      const pct = Math.min(98, blocks * 12);
      return (
        <div
          className="w-4/5 px-3 py-2 border font-mono text-[11px]"
          style={{ backgroundColor: surface2, borderColor: border, borderRadius: '8px', color: accent2 }}
        >
          <div>
            {glyph} [{`${'█'.repeat(blocks)}${'░'.repeat(8 - blocks)}`}] {pct}%
          </div>
        </div>
      );
    }

    // --- INTERNET-WIDE TRANSITIONS & MICRO-INTERACTIONS ---
    case 'view-transition-morph': {
      const expanded = autoPhase % 2 === 1;
      return (
        <motion.div
          animate={{
            width: expanded ? '86%' : '46%',
            height: expanded ? '80px' : '46px',
            borderRadius: expanded ? `${rCard}px` : '9999px',
          }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="border flex items-center justify-center px-3 text-xs font-bold overflow-hidden"
          style={{
            background: expanded ? `linear-gradient(135deg, ${accent}, ${accent2})` : surface2,
            borderColor: border,
            color: expanded ? '#ffffff' : text,
          }}
        >
          {expanded ? 'Detail Hero View' : 'Compact Tile'}
        </motion.div>
      );
    }

    case 'curtain-split-reveal':
      return (
        <div
          className="relative w-4/5 h-16 border overflow-hidden flex items-center justify-center"
          style={{ backgroundColor: surface2, borderColor: border, borderRadius: `${Math.min(rCard, 12)}px` }}
        >
          <span className="text-xs font-extrabold" style={{ color: text }}>Scene Unveiled</span>
          <div
            className="dl-buf-curtain-l absolute inset-y-0 left-0 w-1/2 border-r"
            style={{ backgroundColor: accent, borderColor: 'rgba(255,255,255,0.2)' }}
          />
          <div
            className="dl-buf-curtain-r absolute inset-y-0 right-0 w-1/2 border-l"
            style={{ backgroundColor: accent2, borderColor: 'rgba(255,255,255,0.2)' }}
          />
        </div>
      );

    case 'iris-shutter-wipe': {
      const open = autoPhase % 2 === 1;
      return (
        <div
          className="relative w-4/5 h-16 border overflow-hidden flex items-center justify-center"
          style={{ backgroundColor: surface2, borderColor: border, borderRadius: `${Math.min(rCard, 12)}px` }}
        >
          <span className="text-xs font-bold" style={{ color: text }}>Shutter Reveal</span>
          <div className="absolute inset-0 grid grid-rows-4 pointer-events-none">
            {[0, 1, 2, 3].map((row) => (
              <motion.div
                key={row}
                animate={{ scaleY: open ? 0 : 1 }}
                transition={{ duration: 0.35, delay: row * 0.06, ease: [0.16, 1, 0.3, 1] }}
                style={{ originY: 0, backgroundColor: row % 2 === 0 ? accent : accent2 }}
              />
            ))}
          </div>
        </div>
      );
    }

    case 'pixel-dissolve-grid': {
      const hidden = autoPhase % 2 === 1;
      return (
        <div className="relative w-4/5 h-16 border overflow-hidden flex items-center justify-center" style={{ backgroundColor: surface2, borderColor: border, borderRadius: `${Math.min(rCard, 12)}px` }}>
          <span className="text-xs font-mono font-bold" style={{ color: text }}>NEXT FRAME</span>
          <div className="absolute inset-0 grid grid-cols-4 grid-rows-3 pointer-events-none">
            {Array.from({ length: 12 }).map((_, idx) => (
              <motion.div
                key={idx}
                animate={{ opacity: hidden ? 0 : 1, scale: hidden ? 0.5 : 1 }}
                transition={{ duration: 0.24, delay: (idx % 4) * 0.05 + Math.floor(idx / 4) * 0.05 }}
                style={{ backgroundColor: idx % 2 === 0 ? accent : accent2 }}
              />
            ))}
          </div>
        </div>
      );
    }

    case 'drawer-sheet-slide': {
      const open = autoPhase % 2 === 1;
      return (
        <div
          className="relative w-32 h-24 border overflow-hidden flex items-end"
          style={{ backgroundColor: surface, borderColor: border, borderRadius: '14px' }}
        >
          <div className="w-full text-center pb-10 text-[9px] font-mono" style={{ color: muted }}>
            App View
          </div>
          <motion.div
            animate={{ y: open ? 0 : 48 }}
            transition={{ type: 'spring', stiffness: 320, damping: 26 }}
            className="absolute bottom-0 inset-x-0 h-14 p-2 border-t flex flex-col items-center justify-between"
            style={{ backgroundColor: surface2, borderColor: accent, borderRadius: '12px 12px 0 0' }}
          >
            <span className="w-7 h-1 rounded-full bg-white/30" />
            <span className="text-[10px] font-bold" style={{ color: text }}>Action Sheet</span>
          </motion.div>
        </div>
      );
    }

    case 'command-palette-pop': {
      const rowIdx = autoPhase % 3;
      const visible = autoPhase % 5 !== 4;
      return (
        <motion.div
          animate={{ scale: visible ? 1 : 0.9, opacity: visible ? 1 : 0.25 }}
          transition={{ duration: 0.22 }}
          className="w-4/5 p-2 border space-y-1 text-[10px] font-mono"
          style={{ backgroundColor: surface2, borderColor: border, borderRadius: `${Math.min(rCard, 12)}px` }}
        >
          <div className="flex items-center justify-between px-1.5 pb-1 border-b" style={{ borderColor: border, color: muted }}>
            <span>Search commands...</span>
            <span>⌘K</span>
          </div>
          {['Apply Motion', 'Switch Palette', 'Export Spec'].map((cmd, idx) => (
            <div
              key={cmd}
              className="px-2 py-0.5 rounded flex justify-between"
              style={{
                backgroundColor: rowIdx === idx ? accent : 'transparent',
                color: rowIdx === idx ? '#ffffff' : text,
              }}
            >
              <span>{cmd}</span>
            </div>
          ))}
        </motion.div>
      );
    }

    case 'pill-elastic-tabs': {
      const idx = autoPhase % 3;
      return (
        <div
          className="flex p-1 rounded-full border relative"
          style={{ backgroundColor: surface2, borderColor: border }}
        >
          {['Day', 'Week', 'Year'].map((label, i) => (
            <div
              key={label}
              className="relative px-3 py-1 text-[11px] font-bold rounded-full z-10"
              style={{ color: idx === i ? '#ffffff' : muted }}
            >
              {idx === i && (
                <motion.span
                  layoutId="elastic-pill-loop"
                  transition={{ type: 'spring', stiffness: 450, damping: 22 }}
                  className="absolute inset-0 rounded-full -z-10"
                  style={{ backgroundColor: accent }}
                />
              )}
              {label}
            </div>
          ))}
        </div>
      );
    }

    case 'confetti-like-heart': {
      const liked = autoPhase % 2 === 1;
      return (
        <div className="relative flex items-center justify-center">
          {liked && (
            <motion.span
              initial={{ scale: 0.4, opacity: 0.9 }}
              animate={{ scale: 2.1, opacity: 0 }}
              transition={{ duration: 0.55 }}
              className="absolute w-7 h-7 rounded-full border-2 border-rose-400"
            />
          )}
          <motion.div
            animate={{ scale: liked ? [0.75, 1.32, 1] : 1 }}
            transition={{ duration: 0.4 }}
          >
            <Heart
              className="w-7 h-7"
              style={{ color: liked ? '#f43f5e' : muted, fill: liked ? '#f43f5e' : 'none' }}
            />
          </motion.div>
        </div>
      );
    }

    case 'holographic-foil-card':
      return (
        <div
          className="dl-buf-holo w-4/5 h-16 px-4 border flex items-center justify-between"
          style={{ borderColor: accent2, borderRadius: `${rCard}px`, backgroundColor: surface2, color: text }}
        >
          <div>
            <div className="text-xs font-extrabold">Holo Pass</div>
            <div className="text-[10px] font-mono" style={{ color: muted }}>Prism Foil</div>
          </div>
          <Sparkles className="w-4 h-4" style={{ color: accent2 }} />
        </div>
      );

    case 'neomorphic-soft-press': {
      const pressed = autoPhase % 2 === 1;
      return (
        <div
          className="px-5 py-2.5 text-xs font-bold transition-all duration-150"
          style={{
            backgroundColor: surface2,
            borderRadius: `${Math.min(rCard, 14)}px`,
            color: pressed ? accent : text,
            boxShadow: pressed
              ? 'inset 4px 4px 10px rgba(0,0,0,0.6), inset -3px -3px 8px rgba(255,255,255,0.06)'
              : '6px 6px 14px rgba(0,0,0,0.5), -4px -4px 10px rgba(255,255,255,0.06)',
          }}
        >
          {pressed ? 'Pressed' : 'Soft Pad'}
        </div>
      );
    }

    case 'magnetic-dock-bounce': {
      const bump = autoPhase % 2 === 1;
      return (
        <motion.div
          animate={{ y: bump ? -4 : 0, scale: bump ? 1.08 : 1 }}
          transition={{ type: 'spring', stiffness: 420, damping: 18 }}
          className="relative p-3 border"
          style={{ backgroundColor: surface2, borderColor: border, borderRadius: `${Math.min(rCard, 14)}px` }}
        >
          <Bell className="w-5 h-5" style={{ color: text }} />
          <motion.span
            animate={{ scale: bump ? 1.25 : 1 }}
            transition={{ type: 'spring', stiffness: 460, damping: 16 }}
            className="absolute -top-1.5 -right-1.5 px-1.5 py-0.5 rounded-full text-[9px] font-bold text-white"
            style={{ backgroundColor: accent }}
          >
            {(autoPhase % 5) + 1}
          </motion.span>
        </motion.div>
      );
    }

    case 'parallax-layers-depth': {
      const shift = autoPhase % 2 === 1;
      return (
        <div className="relative w-4/5 h-16 flex items-center justify-center">
          <motion.div
            animate={{ x: shift ? -6 : 6, y: shift ? -2 : 2 }}
            transition={{ duration: 0.9, ease: 'easeInOut' }}
            className="absolute inset-2 border opacity-40"
            style={{ borderColor: border, borderRadius: `${Math.min(rCard, 10)}px`, backgroundColor: surface }}
          />
          <motion.div
            animate={{ x: shift ? 8 : -8, y: shift ? 3 : -3 }}
            transition={{ duration: 0.9, ease: 'easeInOut' }}
            className="relative px-4 py-2 border shadow-lg text-xs font-bold"
            style={{ backgroundColor: surface2, borderColor: accent, borderRadius: `${Math.min(rCard, 10)}px`, color: text }}
          >
            Z-Depth Stack
          </motion.div>
        </div>
      );
    }

    case 'ken-burns-zoom':
      return (
        <div
          className="w-4/5 h-16 border overflow-hidden relative flex items-center justify-center"
          style={{ borderColor: border, borderRadius: `${Math.min(rCard, 12)}px` }}
        >
          <div
            className="dl-buf-kenburns absolute inset-0"
            style={{ background: `linear-gradient(135deg, ${accent}, ${surface2}, ${accent2})` }}
          />
          <span className="relative z-10 px-2.5 py-0.5 rounded bg-black/50 text-[10px] font-mono text-white">
            KEN BURNS 1.22x
          </span>
        </div>
      );

    case 'carousel-coverflow-3d': {
      const active = autoPhase % 3;
      return (
        <div className="flex items-center justify-center gap-1.5 w-full" style={{ perspective: '420px' }}>
          {[0, 1, 2].map((i) => {
            const offset = i - active;
            return (
              <motion.div
                key={i}
                animate={{
                  rotateY: offset === 0 ? 0 : offset < 0 ? 32 : -32,
                  scale: offset === 0 ? 1.08 : 0.82,
                  opacity: offset === 0 ? 1 : 0.65,
                }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="w-12 h-14 border flex items-center justify-center text-[10px] font-bold"
                style={{
                  backgroundColor: offset === 0 ? accent : surface2,
                  borderColor: border,
                  borderRadius: '10px',
                  color: offset === 0 ? '#ffffff' : text,
                }}
              >
                0{i + 1}
              </motion.div>
            );
          })}
        </div>
      );
    }

    case 'sticky-shrink-navbar': {
      const compact = autoPhase % 2 === 1;
      return (
        <motion.div
          animate={{
            width: compact ? '66%' : '92%',
            borderRadius: compact ? '9999px' : '10px',
            paddingLeft: compact ? '12px' : '10px',
            paddingRight: compact ? '12px' : '10px',
          }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="h-9 border flex items-center justify-between text-[10px] font-bold"
          style={{ backgroundColor: surface2, borderColor: compact ? accent : border, color: text }}
        >
          <span>NAV</span>
          <span className="px-2 py-0.5 rounded-full text-white text-[9px]" style={{ backgroundColor: accent }}>
            {compact ? 'Pill' : 'Full'}
          </span>
        </motion.div>
      );
    }

    case 'masonry-bento-shift': {
      const wideFirst = autoPhase % 2 === 0;
      return (
        <div className="grid grid-cols-3 gap-1.5 w-4/5 h-16">
          <motion.div
            layout
            transition={{ type: 'spring', stiffness: 320, damping: 26 }}
            className={`${wideFirst ? 'col-span-2' : 'col-span-1'} rounded-lg border flex items-center justify-center text-[10px] font-bold`}
            style={{ backgroundColor: accent, borderColor: border, color: '#ffffff' }}
          >
            A
          </motion.div>
          <motion.div
            layout
            transition={{ type: 'spring', stiffness: 320, damping: 26 }}
            className={`${wideFirst ? 'col-span-1' : 'col-span-2'} rounded-lg border flex items-center justify-center text-[10px] font-bold`}
            style={{ backgroundColor: surface2, borderColor: border, color: text }}
          >
            B
          </motion.div>
        </div>
      );
    }

    case 'glitch-cyber-slice':
      return (
        <div className="px-4 py-2 font-mono text-base font-black tracking-widest" style={{ color: text }}>
          <span className="dl-buf-glitch" data-text="SYS://GLITCH">
            SYS://GLITCH
          </span>
        </div>
      );

    case 'counter-odometer': {
      const digits = ['0', '1', '2', '3', '4', '5'];
      const offset = autoPhase % 6;
      return (
        <div
          className="px-4 py-2 border flex items-center gap-1 font-mono text-lg font-extrabold"
          style={{ backgroundColor: surface2, borderColor: border, borderRadius: `${Math.min(rCard, 12)}px`, color: accent }}
        >
          <span>$</span>
          <span>9</span>
          <div className="h-6 overflow-hidden">
            <motion.div
              animate={{ y: -offset * 24 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col leading-6"
            >
              {digits.map((d) => (
                <span key={d}>{d}</span>
              ))}
            </motion.div>
          </div>
          <span>K</span>
        </div>
      );
    }

    case 'blur-word-stagger': {
      const words = ['Design', 'tokens', 'stream', 'live'];
      const visibleCount = (autoPhase % 5) + 1;
      return (
        <div className="flex flex-wrap items-center justify-center gap-1.5 px-3 text-xs font-bold" style={{ color: text }}>
          {words.map((w, i) => {
            const shown = i < visibleCount;
            return (
              <span
                key={w}
                className="transition-all duration-300"
                style={{
                  opacity: shown ? 1 : 0.15,
                  filter: shown ? 'blur(0px)' : 'blur(6px)',
                  transform: shown ? 'translateY(0)' : 'translateY(4px)',
                  color: i === 2 ? accent : text,
                }}
              >
                {w}
              </span>
            );
          })}
        </div>
      );
    }

    case 'pull-to-refresh': {
      const pulling = autoPhase % 3 !== 0;
      return (
        <div
          className="w-4/5 h-20 border overflow-hidden flex flex-col"
          style={{ backgroundColor: surface, borderColor: border, borderRadius: `${Math.min(rCard, 12)}px` }}
        >
          <motion.div
            animate={{ height: pulling ? 28 : 0, opacity: pulling ? 1 : 0 }}
            transition={{ duration: 0.3 }}
            className="flex items-center justify-center overflow-hidden"
            style={{ backgroundColor: surface2 }}
          >
            <div className="dl-ring-spinner w-4 h-4" />
          </motion.div>
          <div className="flex-1 flex items-center justify-center text-[10px] font-mono" style={{ color: muted }}>
            {pulling ? 'Refreshing feed...' : 'Pull down'}
          </div>
        </div>
      );
    }

    case 'upload-dropzone-progress': {
      const step = autoPhase % 4;
      const pct = step === 0 ? 25 : step === 1 ? 68 : 100;
      const done = pct === 100;
      return (
        <div
          className="w-4/5 p-2.5 border space-y-2"
          style={{ backgroundColor: surface2, borderColor: done ? '#34d399' : border, borderRadius: `${Math.min(rCard, 12)}px` }}
        >
          <div className="flex items-center justify-between text-[10px] font-mono">
            <span style={{ color: text }}>bundle.json</span>
            <span style={{ color: done ? '#34d399' : accent2 }}>{done ? 'Uploaded ✓' : `${pct}%`}</span>
          </div>
          <div className="h-1.5 w-full rounded-full overflow-hidden bg-black/30">
            <div
              className="h-full rounded-full transition-all duration-500"
              style={{ width: `${pct}%`, backgroundColor: done ? '#34d399' : accent }}
            />
          </div>
        </div>
      );
    }

    case 'kinetic-marquee-tilt':
      return (
        <div className="w-full h-20 overflow-hidden flex flex-col justify-center gap-1.5 relative">
          <div className="dl-kf-marquee gap-2 -rotate-3">
            {['SYSTEM', 'MOTION', 'TOKENS', 'SYSTEM', 'MOTION', 'TOKENS'].map((t, i) => (
              <span
                key={`a-${i}`}
                className="px-2 py-0.5 text-[9px] font-mono font-bold text-white"
                style={{ backgroundColor: accent }}
              >
                {t}
              </span>
            ))}
          </div>
          <div className="dl-kf-marquee gap-2 rotate-3" style={{ animationDirection: 'reverse' }}>
            {['WEBGL', 'GRID', 'BUFFER', 'WEBGL', 'GRID', 'BUFFER'].map((t, i) => (
              <span
                key={`b-${i}`}
                className="px-2 py-0.5 text-[9px] font-mono font-bold border"
                style={{ backgroundColor: surface2, borderColor: border, color: text }}
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      );

    case 'mesh-lava-canvas':
      return (
        <div
          className="dl-buf-mesh-bg w-4/5 h-16 border flex items-center justify-center"
          style={{ borderColor: border, borderRadius: `${rCard}px` }}
        >
          <span className="px-2.5 py-0.5 rounded-full bg-black/45 backdrop-blur-sm text-[10px] font-mono font-bold text-white">
            Mesh Flow
          </span>
        </div>
      );

    case 'sonar-radar-sweep':
      return (
        <div className="relative w-16 h-16 rounded-full border overflow-hidden flex items-center justify-center" style={{ borderColor: accent2, backgroundColor: surface }}>
          <div className="dl-buf-radar-sweep absolute inset-0" />
          <span className="w-10 h-10 rounded-full border pointer-events-none" style={{ borderColor: border }} />
          <span className="w-1.5 h-1.5 rounded-full absolute top-3 right-4" style={{ backgroundColor: accent2 }} />
          <span className="w-1.5 h-1.5 rounded-full relative z-10" style={{ backgroundColor: accent }} />
        </div>
      );

    case 'breathing-glass-card':
      return (
        <div
          className="relative w-4/5 h-16 border overflow-hidden flex items-center justify-center backdrop-blur-md"
          style={{ backgroundColor: 'rgba(255,255,255,0.06)', borderColor: 'rgba(255,255,255,0.2)', borderRadius: `${rCard}px` }}
        >
          <div className="dl-buf-glass-rim absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/35 to-transparent" />
          <span className="text-xs font-bold text-white">Glass Specular</span>
        </div>
      );

    case 'spotlight-beam-hero':
      return (
        <div
          className="relative w-4/5 h-16 border overflow-hidden flex items-center justify-center"
          style={{ backgroundColor: '#090a0e', borderColor: border, borderRadius: `${Math.min(rCard, 12)}px` }}
        >
          <motion.div
            animate={{ rotate: [-14, 10, -14] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -top-2 left-6 w-14 h-20 opacity-40 blur-sm pointer-events-none"
            style={{
              background: `linear-gradient(180deg, ${accent}, transparent)`,
              clipPath: 'polygon(35% 0%, 65% 0%, 100% 100%, 0% 100%)',
            }}
          />
          <motion.div
            animate={{ rotate: [14, -10, 14] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -top-2 right-6 w-14 h-20 opacity-40 blur-sm pointer-events-none"
            style={{
              background: `linear-gradient(180deg, ${accent2}, transparent)`,
              clipPath: 'polygon(35% 0%, 65% 0%, 100% 100%, 0% 100%)',
            }}
          />
          <span className="relative z-10 text-xs font-bold text-white">Stage Beams</span>
        </div>
      );

    case 'halftone-swell':
      return (
        <div
          className="relative w-4/5 h-16 border overflow-hidden grid grid-cols-6 place-items-center p-2 cursor-crosshair"
          style={{ backgroundColor: surface, borderColor: border, borderRadius: `${Math.min(rCard, 12)}px` }}
          onClick={() => setSwitchOn((s) => !s)}
        >
          {Array.from({ length: 18 }).map((_, idx) => {
            const dist = Math.abs((idx % 6) - (switchOn ? 4 : 1)) + Math.abs(Math.floor(idx / 6) - 1);
            const scale = Math.max(0.35, 1.45 - dist * 0.25);
            return (
              <span
                key={idx}
                className="w-2 h-2 rounded-full transition-transform duration-300"
                style={{
                  backgroundColor: idx % 2 === 0 ? accent : accent2,
                  transform: `scale(${scale.toFixed(2)})`,
                }}
              />
            );
          })}
        </div>
      );

    case 'perspective-lattice':
      return (
        <div
          className="relative w-4/5 h-16 border overflow-hidden flex items-end justify-center"
          style={{ backgroundColor: '#050814', borderColor: accent, borderRadius: `${Math.min(rCard, 12)}px` }}
        >
          <div
            className="w-full h-12 opacity-60"
            style={{
              backgroundImage: `linear-gradient(${accent} 1px, transparent 1px), linear-gradient(90deg, ${accent} 1px, transparent 1px)`,
              backgroundSize: '14px 10px',
              transform: 'perspective(120px) rotateX(56deg) scale(1.4)',
              transformOrigin: 'bottom',
            }}
          />
          <motion.span
            animate={{ scale: [0.4, 2.2], opacity: [0.85, 0] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeOut' }}
            className="absolute bottom-2 w-8 h-3 rounded-full border pointer-events-none"
            style={{ borderColor: accent2 }}
          />
          <span className="relative z-10 mb-1.5 text-[10px] font-mono text-white">fwidth() Grid</span>
        </div>
      );

    case 'kepler-orrery':
      return (
        <div className="relative w-16 h-16 flex items-center justify-center">
          <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: accent2 }} />
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 2.4, repeat: Infinity, ease: 'linear' }}
            className="absolute w-8 h-8 rounded-full border"
            style={{ borderColor: accent }}
          >
            <span className="block w-1.5 h-1.5 rounded-full -mt-0.5 ml-3" style={{ backgroundColor: accent }} />
          </motion.div>
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 7.5, repeat: Infinity, ease: 'linear' }}
            className="absolute w-14 h-14 rounded-full border opacity-80"
            style={{ borderColor: accent2 }}
          >
            <span className="block w-1.5 h-1.5 rounded-full -mt-0.5 ml-6" style={{ backgroundColor: text }} />
          </motion.div>
        </div>
      );

    case 'grain-morph-switch':
      return (
        <button
          type="button"
          onClick={() => setSwitchOn((s) => !s)}
          className="px-3 py-2 border flex items-center gap-2 cursor-pointer transition-all"
          style={{
            backgroundColor: surface2,
            borderColor: accent,
            borderRadius: switchOn ? '9999px' : `${Math.min(rCard, 8)}px`,
            color: text,
          }}
        >
          <div className="flex items-center gap-1">
            {[0, 1, 2, 3].map((dot) => (
              <span
                key={dot}
                className="w-1.5 h-1.5 rounded-full transition-transform duration-300"
                style={{
                  backgroundColor: dot % 2 === 0 ? accent : accent2,
                  transform: switchOn ? `translateY(${dot % 2 === 0 ? -3 : 3}px)` : 'translateY(0px)',
                }}
              />
            ))}
          </div>
          <span className="text-[10px] font-mono font-bold">
            {switchOn ? 'DIAL MODE' : 'TRACK MODE'}
          </span>
        </button>
      );

    default:
      return null;
  }
};
