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
  AlertTriangle,
  Play,
  SlidersHorizontal,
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
  replaySeed: number;
}

const SCRAMBLE_TARGET = 'DEPLOY MOTION 2.0';
const SCRAMBLE_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%&';

export const EffectSandbox: React.FC<EffectSandboxProps> = ({
  effectId,
  palette,
  radius,
  replaySeed,
}) => {
  const accent = palette.accent;
  const accent2 = palette.accent2;
  const surface = palette.surface;
  const surface2 = palette.surface2;
  const text = palette.text;
  const muted = palette.muted;
  const border = palette.border;

  // Interactive states shared selectively per sandbox type
  const [spotlightPos, setSpotlightPos] = useState({ x: 50, y: 50, active: false });
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50 });
  const [magnetic, setMagnetic] = useState({ x: 0, y: 0 });
  const [scrambleText, setScrambleText] = useState(SCRAMBLE_TARGET);
  const [attentionKey, setAttentionKey] = useState<'pulse' | 'ping' | 'heartbeat' | 'jello' | 'tada'>('ping');
  const [attentionTick, setAttentionTick] = useState(0);
  const [dismissedCards, setDismissedCards] = useState<string[]>([]);
  const [shakeTick, setShakeTick] = useState(0);
  const [emailInput, setEmailInput] = useState('mayank@studio.dev');
  const [toasts, setToasts] = useState<Array<{ id: number; label: string }>>([]);
  const [switchOn, setSwitchOn] = useState(true);
  const [scrollPct, setScrollPct] = useState(18);
  const [comparePos, setComparePos] = useState(52);
  const [flipped, setFlipped] = useState(false);
  const [activeTab, setActiveTab] = useState(0);
  const [burgerOpen, setBurgerOpen] = useState(false);
  const [faqOpen, setFaqOpen] = useState<number | null>(0);
  const [ripples, setRipples] = useState<Array<{ id: number; x: number; y: number }>>([]);
  const [annualPlan, setAnnualPlan] = useState(false);
  const [themeDark, setThemeDark] = useState(true);
  const [ringPct, setRingPct] = useState(74);
  const [deckIndex, setDeckIndex] = useState(0);
  const [dockHover, setDockHover] = useState<number | null>(null);
  const scrambleTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (scrambleTimerRef.current !== null) {
        window.clearInterval(scrambleTimerRef.current);
      }
    };
  }, []);

  const runScramble = () => {
    if (scrambleTimerRef.current !== null) {
      window.clearInterval(scrambleTimerRef.current);
    }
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
      iter += 0.5;
      if (iter >= SCRAMBLE_TARGET.length) {
        setScrambleText(SCRAMBLE_TARGET);
        if (scrambleTimerRef.current !== null) {
          window.clearInterval(scrambleTimerRef.current);
          scrambleTimerRef.current = null;
        }
      }
    }, 30);
  };

  const triggerToast = () => {
    const id = Date.now();
    setToasts((prev) => [...prev.slice(-1), { id, label: 'Design token copied' }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 2400);
  };

  const rCard = Math.min(Math.max(radius, 4), 22);

  switch (effectId) {
    case 'fade-up':
      return (
        <div
          key={replaySeed}
          className="dl-kf-fade-up px-4 py-3 border shadow-sm text-center w-4/5"
          style={{
            backgroundColor: surface2,
            borderColor: border,
            borderRadius: `${rCard}px`,
            color: text,
          }}
        >
          <div className="text-[10px] uppercase tracking-widest font-mono" style={{ color: accent }}>
            Fade Up · 700ms
          </div>
          <div className="text-sm font-bold mt-0.5">Smooth Arrival</div>
        </div>
      );

    case 'stagger-cascade':
      return (
        <div key={replaySeed} className="grid grid-cols-3 gap-2 w-full px-3">
          {['0ms', '90ms', '180ms'].map((delay, i) => (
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
              <div className="w-5 h-5 mx-auto rounded-full mb-1.5" style={{ backgroundColor: i === 1 ? accent2 : accent }} />
              <div className="text-[10px] font-mono" style={{ color: muted }}>{delay}</div>
            </div>
          ))}
        </div>
      );

    case 'blur-in':
      return (
        <div key={replaySeed} className="dl-kf-blur-in text-center px-4">
          <div className="text-lg font-extrabold tracking-tight" style={{ color: text }}>
            Crystal Clarity
          </div>
          <div className="text-[11px] font-mono mt-0.5" style={{ color: accent }}>
            blur(20px) -&gt; blur(0)
          </div>
        </div>
      );

    case 'clip-wipe':
      return (
        <div
          key={replaySeed}
          className="dl-kf-wipe-right w-4/5 h-20 flex items-center justify-between px-4 border overflow-hidden"
          style={{
            background: `linear-gradient(135deg, ${accent}, ${accent2})`,
            borderColor: border,
            borderRadius: `${rCard}px`,
            color: '#ffffff',
          }}
        >
          <div>
            <div className="text-[10px] font-mono opacity-80">CLIP-PATH WIPE</div>
            <div className="text-sm font-extrabold">Editorial Curtain</div>
          </div>
          <Sparkles className="w-5 h-5 opacity-90" />
        </div>
      );

    case 'circle-reveal':
      return (
        <div
          key={replaySeed}
          className="dl-kf-circle-reveal w-4/5 h-20 flex flex-col items-center justify-center border"
          style={{
            background: `radial-gradient(circle, ${accent2}, ${accent})`,
            borderColor: border,
            borderRadius: `${rCard}px`,
            color: '#ffffff',
          }}
        >
          <div className="text-xs font-extrabold tracking-wide">IRIS REVEAL</div>
          <div className="text-[10px] opacity-85 font-mono">circle(0% -&gt; 75%)</div>
        </div>
      );

    case 'zoom-back':
      return (
        <div
          key={replaySeed}
          className="dl-kf-zoom-in px-4 py-2.5 font-bold text-xs shadow-lg flex items-center gap-2"
          style={{
            backgroundColor: accent,
            color: '#ffffff',
            borderRadius: `${rCard}px`,
          }}
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>Overshoot Scale Pop</span>
        </div>
      );

    case 'bounce-in':
      return (
        <div
          key={replaySeed}
          className="dl-kf-bounce-in px-3.5 py-2 border font-mono text-xs font-bold flex items-center gap-2"
          style={{
            backgroundColor: surface2,
            borderColor: accent2,
            color: accent2,
            borderRadius: '9999px',
          }}
        >
          <span className="w-2 h-2 rounded-full" style={{ backgroundColor: accent2 }} />
          NEW DROP · v1.0
        </div>
      );

    case 'flip-x':
      return (
        <div
          key={replaySeed}
          className="dl-kf-flip-x px-4 py-3 border w-4/5 flex items-center justify-between"
          style={{
            backgroundColor: surface2,
            borderColor: border,
            borderRadius: `${rCard}px`,
            color: text,
          }}
        >
          <div>
            <div className="text-[10px] font-mono" style={{ color: muted }}>CONVERSION</div>
            <div className="text-base font-extrabold">+42.8%</div>
          </div>
          <div className="text-[10px] font-mono px-2 py-0.5 rounded" style={{ backgroundColor: surface, color: accent }}>
            rotateX
          </div>
        </div>
      );

    case 'skew-slide':
      return (
        <div
          key={replaySeed}
          className="dl-kf-skew-slide px-4 py-2 border font-extrabold text-sm italic tracking-tight"
          style={{
            backgroundColor: surface2,
            borderColor: accent,
            color: text,
            borderRadius: `${Math.min(rCard, 12)}px`,
          }}
        >
          KINETIC SKEW ENTRY &rarr;
        </div>
      );

    case 'btn-lift':
      return (
        <button
          type="button"
          className="dl-hover-lift px-5 py-2.5 text-xs font-bold cursor-pointer"
          style={{
            backgroundColor: accent,
            color: '#ffffff',
            borderRadius: `${Math.min(rCard, 16)}px`,
          }}
        >
          Hover &amp; Press Me
        </button>
      );

    case 'shine-sweep':
      return (
        <button
          type="button"
          className="dl-hover-shine px-5 py-2.5 text-xs font-bold border cursor-pointer"
          style={{
            background: `linear-gradient(135deg, ${accent}, ${accent2})`,
            borderColor: 'rgba(255,255,255,0.2)',
            color: '#ffffff',
            borderRadius: `${Math.min(rCard, 16)}px`,
          }}
        >
          Hover For Gloss Sweep
        </button>
      );

    case 'fill-sweep':
      return (
        <button
          type="button"
          className="dl-hover-sweep px-5 py-2.5 text-xs font-bold border cursor-pointer transition-colors"
          style={{
            borderColor: accent,
            color: text,
            borderRadius: `${Math.min(rCard, 16)}px`,
          }}
        >
          Hover For Fill Sweep
        </button>
      );

    case 'border-draw':
      return (
        <div
          className="dl-hover-border-draw px-5 py-3 text-xs font-semibold cursor-pointer"
          style={{
            backgroundColor: surface2,
            color: text,
            borderRadius: `${Math.min(rCard, 14)}px`,
          }}
        >
          Hover To Trace Border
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
          className="relative w-4/5 h-24 p-3.5 border overflow-hidden flex flex-col justify-between cursor-crosshair select-none"
          style={{
            backgroundColor: surface2,
            borderColor: border,
            borderRadius: `${rCard}px`,
            color: text,
          }}
        >
          <div
            className="pointer-events-none absolute inset-0 transition-opacity duration-200"
            style={{
              opacity: spotlightPos.active ? 1 : 0.25,
              background: `radial-gradient(130px circle at ${spotlightPos.x}% ${spotlightPos.y}%, color-mix(in srgb, ${accent} 45%, transparent), transparent 70%)`,
            }}
          />
          <div className="relative z-10 text-[10px] font-mono" style={{ color: accent }}>
            MOVE CURSOR INSIDE CARD
          </div>
          <div className="relative z-10 text-xs font-bold">
            --mx: {spotlightPos.x}% · --my: {spotlightPos.y}%
          </div>
        </div>
      );

    case 'glare-tilt':
      return (
        <div
          onPointerMove={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            const nx = (e.clientX - rect.left) / rect.width - 0.5;
            const ny = (e.clientY - rect.top) / rect.height - 0.5;
            setTilt({
              rx: Math.round(-ny * 20),
              ry: Math.round(nx * 20),
              gx: Math.round((nx + 0.5) * 100),
              gy: Math.round((ny + 0.5) * 100),
            });
          }}
          onPointerLeave={() => setTilt({ rx: 0, ry: 0, gx: 50, gy: 50 })}
          className="relative w-4/5 h-24 p-3.5 border flex flex-col justify-between cursor-pointer select-none overflow-hidden"
          style={{
            backgroundColor: surface2,
            borderColor: border,
            borderRadius: `${rCard}px`,
            color: text,
            transform: `perspective(600px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
            transition: 'transform 140ms ease-out',
          }}
        >
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background: `radial-gradient(110px circle at ${tilt.gx}% ${tilt.gy}%, rgba(255,255,255,0.22), transparent 70%)`,
            }}
          />
          <span className="relative z-10 text-[10px] font-mono" style={{ color: accent2 }}>
            3D PERSPECTIVE TILT
          </span>
          <span className="relative z-10 text-xs font-bold">
            rotateX({tilt.rx}deg) rotateY({tilt.ry}deg)
          </span>
        </div>
      );

    case 'magnetic-btn':
      return (
        <div
          onPointerMove={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.32;
            const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.32;
            setMagnetic({ x: Math.round(dx), y: Math.round(dy) });
          }}
          onPointerLeave={() => setMagnetic({ x: 0, y: 0 })}
          className="w-full h-24 flex items-center justify-center"
        >
          <motion.button
            type="button"
            animate={{ x: magnetic.x, y: magnetic.y }}
            transition={{ type: 'spring', stiffness: 260, damping: 18 }}
            className="px-4 py-2 text-xs font-bold flex items-center gap-1.5 cursor-pointer shadow-lg"
            style={{
              backgroundColor: accent,
              color: '#ffffff',
              borderRadius: '9999px',
            }}
          >
            <span>Magnetic Pull</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </motion.button>
        </div>
      );

    case 'conic-border':
      return (
        <div
          className="dl-conic-border px-5 py-3 text-center"
          style={{ borderRadius: `${rCard}px`, color: text }}
        >
          <div className="text-[10px] font-mono" style={{ color: accent2 }}>@property --angle</div>
          <div className="text-xs font-bold">Luminous Conic Halo</div>
        </div>
      );

    case 'text-roll':
      return (
        <div className="flex items-center gap-5">
          <button
            type="button"
            className="dl-hover-roll text-xs font-bold cursor-pointer"
            style={{ color: text }}
          >
            <span>
              Hover Link<br />
              <span style={{ color: accent }}>Explore Docs</span>
            </span>
          </button>
          <span
            className="dl-hover-underline text-xs font-bold cursor-pointer"
            style={{ color: text }}
          >
            Slide Underline
          </span>
        </div>
      );

    case 'dim-siblings':
      return (
        <div className="dl-dim-grid flex items-center gap-2 px-3">
          {['Pick', 'Mix', 'Ship'].map((label, i) => (
            <div
              key={label}
              className="dl-dim-item px-3 py-2 border text-xs font-bold cursor-pointer"
              style={{
                backgroundColor: surface2,
                borderColor: i === 1 ? accent : border,
                borderRadius: `${Math.min(rCard, 12)}px`,
                color: text,
              }}
            >
              {label}
            </div>
          ))}
        </div>
      );

    case 'press-3d':
      return (
        <div className="flex items-center gap-3">
          <button
            type="button"
            className="dl-btn-3d px-4 py-2 text-xs font-extrabold cursor-pointer"
            style={{
              backgroundColor: accent,
              color: '#ffffff',
              borderRadius: `${Math.min(rCard, 12)}px`,
            }}
          >
            Click 3D Key
          </button>
          <div
            className="dl-spring-card px-3 py-2 border text-[11px] font-bold cursor-pointer"
            style={{
              backgroundColor: surface2,
              borderColor: border,
              borderRadius: `${Math.min(rCard, 12)}px`,
              color: text,
            }}
          >
            Spring Hover
          </div>
        </div>
      );

    case 'typewriter':
      return (
        <div
          key={replaySeed}
          className="px-3 py-2 border font-mono text-xs"
          style={{
            backgroundColor: surface2,
            borderColor: border,
            borderRadius: `${Math.min(rCard, 10)}px`,
            color: accent2,
          }}
        >
          <span className="dl-kf-typewriter">$ npm run deploy:motion</span>
        </div>
      );

    case 'gradient-text':
      return (
        <div className="text-center px-3">
          <div className="dl-kf-gradient-text text-xl font-black tracking-tight">
            Fluid Chromatic Type
          </div>
        </div>
      );

    case 'text-scramble':
      return (
        <button
          type="button"
          onClick={runScramble}
          onMouseEnter={runScramble}
          className="px-4 py-2.5 border font-mono text-xs font-bold tracking-wider cursor-pointer transition-colors"
          style={{
            backgroundColor: surface2,
            borderColor: accent,
            color: text,
            borderRadius: `${Math.min(rCard, 12)}px`,
          }}
        >
          {scrambleText}
          <span className="block text-[9px] font-normal mt-0.5" style={{ color: muted }}>
            Hover or click to decode
          </span>
        </button>
      );

    case 'rotating-words':
      return (
        <div className="text-sm font-bold flex items-center gap-1.5" style={{ color: text }}>
          <span>Ship</span>
          <span
            className="dl-kf-rotator px-2 py-0.5 rounded"
            style={{ backgroundColor: surface2, color: accent }}
          >
            <span className="dl-kf-rotator-track">
              <span>Interfaces</span>
              <span>Animations</span>
              <span>MCP Tools</span>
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
          <div className="dl-kf-marquee gap-2.5">
            {['EASING', 'SPRING', 'STAGGER', 'KEYFRAMES', 'PARALLAX', 'EASING', 'SPRING', 'STAGGER', 'KEYFRAMES', 'PARALLAX'].map(
              (item, i) => (
                <span
                  key={`${item}-${i}`}
                  className="px-2.5 py-1 border text-[10px] font-mono font-bold whitespace-nowrap"
                  style={{
                    backgroundColor: surface2,
                    borderColor: border,
                    borderRadius: '9999px',
                    color: i % 2 === 0 ? accent : text,
                  }}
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
        <div key={replaySeed} className="text-sm font-semibold px-4 text-center" style={{ color: text }}>
          Motion builds{' '}
          <span className="dl-kf-highlight px-1 font-extrabold">spatial confidence</span>{' '}
          faster.
        </div>
      );

    case 'attention-seekers':
      return (
        <div className="flex flex-col items-center gap-2.5 w-full px-3">
          <div key={`${attentionKey}-${attentionTick}`} className="flex items-center justify-center h-10">
            {attentionKey === 'ping' ? (
              <span
                className="dl-kf-ping inline-flex items-center justify-center w-4 h-4 rounded-full"
                style={{ backgroundColor: accent, color: accent }}
              />
            ) : attentionKey === 'heartbeat' ? (
              <Heart className="w-7 h-7 dl-kf-heartbeat" style={{ color: '#f43f5e', fill: '#f43f5e' }} />
            ) : (
              <div
                className={`px-3.5 py-1.5 text-xs font-bold ${
                  attentionKey === 'pulse'
                    ? 'dl-kf-pulse'
                    : attentionKey === 'jello'
                    ? 'dl-kf-jello'
                    : 'dl-kf-tada'
                }`}
                style={{
                  backgroundColor: accent,
                  color: '#ffffff',
                  borderRadius: '9999px',
                }}
              >
                {attentionKey.toUpperCase()}
              </div>
            )}
          </div>
          <div className="flex flex-wrap justify-center gap-1">
            {(['ping', 'pulse', 'heartbeat', 'jello', 'tada'] as const).map((k) => (
              <button
                key={k}
                type="button"
                onClick={() => {
                  setAttentionKey(k);
                  setAttentionTick((t) => t + 1);
                }}
                className="px-2 py-0.5 rounded text-[10px] font-mono border cursor-pointer"
                style={{
                  backgroundColor: attentionKey === k ? accent : surface2,
                  borderColor: border,
                  color: attentionKey === k ? '#fff' : muted,
                }}
              >
                {k}
              </button>
            ))}
          </div>
        </div>
      );

    case 'exit-animations': {
      const items = ['Card Alpha', 'Card Beta'].filter((id) => !dismissedCards.includes(id));
      return (
        <div className="w-full px-3 flex flex-col gap-1.5 items-center">
          <AnimatePresence mode="popLayout">
            {items.map((item) => (
              <motion.div
                key={item}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, x: 80, rotate: 14, transition: { duration: 0.35 } }}
                className="w-full max-w-[210px] px-3 py-1.5 border flex items-center justify-between text-xs"
                style={{
                  backgroundColor: surface2,
                  borderColor: border,
                  borderRadius: `${Math.min(rCard, 12)}px`,
                  color: text,
                }}
              >
                <span>{item}</span>
                <button
                  type="button"
                  onClick={() => setDismissedCards((d) => [...d, item])}
                  className="p-0.5 rounded hover:bg-white/10 cursor-pointer"
                  aria-label={`Dismiss ${item}`}
                >
                  <X className="w-3.5 h-3.5" style={{ color: muted }} />
                </button>
              </motion.div>
            ))}
          </AnimatePresence>
          {items.length < 2 && (
            <button
              type="button"
              onClick={() => setDismissedCards([])}
              className="text-[10px] font-mono underline cursor-pointer mt-0.5"
              style={{ color: accent }}
            >
              Restore cards
            </button>
          )}
        </div>
      );
    }

    case 'error-shake':
      return (
        <div className="w-4/5 space-y-2">
          <div key={shakeTick} className={shakeTick > 0 ? 'dl-kf-shake' : ''}>
            <input
              type="text"
              value={emailInput}
              onChange={(e) => setEmailInput(e.target.value)}
              aria-label="Validation shake input"
              className="w-full px-3 py-1.5 text-xs border outline-none transition-colors"
              style={{
                backgroundColor: surface2,
                borderColor: shakeTick > 0 ? '#f43f5e' : border,
                borderRadius: `${Math.min(rCard, 10)}px`,
                color: text,
              }}
            />
          </div>
          <button
            type="button"
            onClick={() => setShakeTick((s) => s + 1)}
            className="text-[10px] font-mono px-2.5 py-1 rounded border flex items-center gap-1 cursor-pointer mx-auto"
            style={{ borderColor: '#f43f5e', color: '#fb7185' }}
          >
            <AlertTriangle className="w-3 h-3" />
            Trigger Validation Shake
          </button>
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
              <span
                key={i}
                className="dl-dot-bounce w-2 h-2 rounded-full"
                style={{ backgroundColor: accent2, animationDelay: `${delay}s` }}
              />
            ))}
          </div>
          <div className="dl-skeleton w-14 h-6 rounded-md" />
        </div>
      );

    case 'svg-check-ring': {
      const dashOffset = Math.round(150 - (150 * ringPct) / 100);
      return (
        <div key={replaySeed} className="w-4/5 flex items-center gap-4">
          <svg viewBox="0 0 56 56" className="w-12 h-12 shrink-0 -rotate-90" aria-hidden="true">
            <circle cx="28" cy="28" r="24" fill="none" stroke={border} strokeWidth="4" />
            <circle
              cx="28"
              cy="28"
              r="24"
              fill="none"
              stroke={accent}
              strokeWidth="4"
              strokeLinecap="round"
              strokeDasharray="150"
              strokeDashoffset={dashOffset}
              style={{ transition: 'stroke-dashoffset 450ms var(--ease-out-expo)' }}
            />
          </svg>
          <div className="flex-1 space-y-1">
            <div className="flex justify-between text-[11px] font-bold" style={{ color: text }}>
              <span>Ring Progress</span>
              <span className="font-mono" style={{ color: accent2 }}>{ringPct}%</span>
            </div>
            <input
              type="range"
              min={5}
              max={100}
              value={ringPct}
              aria-label="Progress ring percentage"
              onChange={(e) => setRingPct(Number(e.target.value))}
              className="w-full h-1.5 accent-indigo-500 cursor-pointer"
            />
          </div>
        </div>
      );
    }

    case 'toast-ripple':
      return (
        <div className="relative w-full h-24 flex flex-col items-center justify-center gap-2 px-3 overflow-hidden">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={triggerToast}
              className="px-3 py-1.5 text-xs font-bold flex items-center gap-1.5 cursor-pointer"
              style={{
                backgroundColor: accent,
                color: '#ffffff',
                borderRadius: `${Math.min(rCard, 12)}px`,
              }}
            >
              <Bell className="w-3.5 h-3.5" />
              Fire Toast
            </button>
            <button
              type="button"
              onClick={() => setSwitchOn((v) => !v)}
              aria-label="Toggle switch demo"
              className="w-11 h-6 rounded-full p-0.5 transition-colors cursor-pointer flex items-center"
              style={{ backgroundColor: switchOn ? accent2 : border }}
            >
              <motion.span
                layout
                transition={{ type: 'spring', stiffness: 420, damping: 24 }}
                className="w-5 h-5 rounded-full bg-white shadow"
                style={{ marginLeft: switchOn ? 'auto' : '0px' }}
              />
            </button>
          </div>
          <AnimatePresence>
            {toasts.slice(-1).map((t) => (
              <motion.div
                key={t.id}
                initial={{ opacity: 0, y: 12, scale: 0.92 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, x: 40 }}
                className="px-3 py-1 rounded-full border text-[10px] font-mono flex items-center gap-1.5"
                style={{ backgroundColor: surface2, borderColor: accent2, color: text }}
              >
                <Check className="w-3 h-3" style={{ color: accent2 }} />
                {t.label}
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      );

    case 'scroll-progress-reveal':
      return (
        <div
          className="w-4/5 h-24 border overflow-y-auto relative"
          style={{
            backgroundColor: surface2,
            borderColor: border,
            borderRadius: `${Math.min(rCard, 12)}px`,
          }}
          onScroll={(e) => {
            const el = e.currentTarget;
            const max = el.scrollHeight - el.clientHeight;
            setScrollPct(max > 0 ? Math.round((el.scrollTop / max) * 100) : 100);
          }}
        >
          <div className="sticky top-0 left-0 right-0 h-1 bg-black/20 z-10">
            <div
              className="h-full transition-[width] duration-75"
              style={{ width: `${scrollPct}%`, backgroundColor: accent }}
            />
          </div>
          <div className="p-2.5 space-y-2 text-[11px]" style={{ color: text }}>
            <div className="font-mono text-[10px]" style={{ color: accent }}>
              SCROLL INSIDE BOX ({scrollPct}%)
            </div>
            {[1, 2, 3, 4].map((row) => (
              <div
                key={row}
                className="px-2 py-1 rounded border text-[10px]"
                style={{ backgroundColor: surface, borderColor: border }}
              >
                Reveal Block #{row}
              </div>
            ))}
          </div>
        </div>
      );

    case 'before-after':
      return (
        <div className="w-4/5 space-y-1.5">
          <div
            className="relative h-16 border overflow-hidden select-none"
            style={{ borderColor: border, borderRadius: `${Math.min(rCard, 12)}px` }}
          >
            <div
              className="absolute inset-0 flex items-center justify-end pr-3 text-[11px] font-mono"
              style={{ backgroundColor: surface2, color: muted }}
            >
              WIREFRAME
            </div>
            <div
              className="absolute inset-0 flex items-center pl-3 text-[11px] font-extrabold text-white"
              style={{
                background: `linear-gradient(135deg, ${accent}, ${accent2})`,
                clipPath: `inset(0 ${100 - comparePos}% 0 0)`,
              }}
            >
              STYLED UI
            </div>
            <div
              className="absolute top-0 bottom-0 w-0.5 bg-white shadow"
              style={{ left: `${comparePos}%` }}
            />
          </div>
          <input
            type="range"
            min={5}
            max={95}
            value={comparePos}
            aria-label="Before after comparison slider"
            onChange={(e) => setComparePos(Number(e.target.value))}
            className="w-full h-1.5 accent-indigo-500 cursor-pointer"
          />
        </div>
      );

    case 'expanding-panels':
      return (
        <div className="flex gap-1.5 w-4/5 h-20">
          {['01', '02', '03'].map((num, idx) => (
            <div
              key={num}
              className="flex-1 hover:flex-[3] transition-[flex] duration-500 ease-out rounded-lg border flex items-end p-2 cursor-pointer overflow-hidden"
              style={{
                background: idx === 1 ? `linear-gradient(135deg, ${accent}, ${accent2})` : surface2,
                borderColor: border,
                color: idx === 1 ? '#ffffff' : text,
              }}
            >
              <span className="text-[10px] font-mono font-bold">{num}</span>
            </div>
          ))}
        </div>
      );

    case 'flip-card-3d':
      return (
        <button
          type="button"
          onClick={() => setFlipped((f) => !f)}
          className="w-4/5 h-20 cursor-pointer text-left"
          style={{ perspective: '800px' }}
        >
          <div
            className="relative w-full h-full transition-transform duration-500"
            style={{
              transformStyle: 'preserve-3d',
              transform: flipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
            }}
          >
            <div
              className="absolute inset-0 p-3 border flex flex-col justify-between"
              style={{
                backfaceVisibility: 'hidden',
                backgroundColor: surface2,
                borderColor: accent,
                borderRadius: `${rCard}px`,
                color: text,
              }}
            >
              <span className="text-[10px] font-mono" style={{ color: accent }}>FRONT FACE · CLICK TO FLIP</span>
              <span className="text-xs font-bold">Pro Annual Plan</span>
            </div>
            <div
              className="absolute inset-0 p-3 border flex flex-col justify-between"
              style={{
                backfaceVisibility: 'hidden',
                transform: 'rotateY(180deg)',
                background: `linear-gradient(135deg, ${accent}, ${accent2})`,
                borderColor: border,
                borderRadius: `${rCard}px`,
                color: '#ffffff',
              }}
            >
              <span className="text-[10px] font-mono opacity-85">BACK FACE · SPEC</span>
              <span className="text-xs font-bold">Includes MCP + Team Tokens</span>
            </div>
          </div>
        </button>
      );

    case 'aurora-gradient':
      return (
        <div
          className="relative w-4/5 h-20 overflow-hidden border flex items-center justify-center"
          style={{ borderColor: border, borderRadius: `${rCard}px`, backgroundColor: surface2 }}
        >
          <div
            className="dl-orb-float-1 absolute -top-6 -left-6 w-24 h-24 rounded-full blur-xl opacity-70"
            style={{ backgroundColor: accent }}
          />
          <div
            className="dl-orb-float-2 absolute -bottom-6 -right-6 w-24 h-24 rounded-full blur-xl opacity-70"
            style={{ backgroundColor: accent2 }}
          />
          <div className="relative z-10 px-3 py-1 rounded-full border border-white/25 bg-white/10 backdrop-blur-md text-[11px] font-bold text-white">
            Glass Over Drifting Orbs
          </div>
        </div>
      );

    case 'synth-grid-stripes':
      return (
        <div
          className="relative w-4/5 h-20 overflow-hidden border flex items-start justify-center pt-2"
          style={{ borderColor: border, borderRadius: `${rCard}px`, backgroundColor: '#090915' }}
        >
          <div className="dl-bg-grid-floor absolute bottom-0 left-0 right-0 h-14 opacity-80" />
          <div className="dl-bg-stripes relative z-10 px-3 py-0.5 rounded-full text-[10px] font-mono font-bold text-white">
            HORIZON GRID + STRIPES
          </div>
        </div>
      );

    case 'tabs-accordion-nav':
      return (
        <div className="w-4/5 space-y-2">
          <div className="flex items-center justify-between gap-2">
            <div className="flex p-0.5 rounded-full border relative" style={{ backgroundColor: surface2, borderColor: border }}>
              {['CSS', 'React', 'GSAP'].map((tab, idx) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveTab(idx)}
                  className="relative px-2.5 py-0.5 text-[10px] font-bold rounded-full z-10 cursor-pointer"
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
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => setBurgerOpen((o) => !o)}
              aria-label="Toggle burger icon"
              className="p-1.5 rounded border cursor-pointer"
              style={{ backgroundColor: surface2, borderColor: border }}
            >
              <div className="w-4 h-3 flex flex-col justify-between">
                <span
                  className="h-0.5 w-full bg-current transition-transform duration-200"
                  style={{
                    color: text,
                    transform: burgerOpen ? 'translateY(5px) rotate(45deg)' : 'none',
                  }}
                />
                <span
                  className="h-0.5 w-full bg-current transition-opacity duration-150"
                  style={{ color: text, opacity: burgerOpen ? 0 : 1 }}
                />
                <span
                  className="h-0.5 w-full bg-current transition-transform duration-200"
                  style={{
                    color: text,
                    transform: burgerOpen ? 'translateY(-5px) rotate(-45deg)' : 'none',
                  }}
                />
              </div>
            </button>
          </div>
          <button
            type="button"
            onClick={() => setFaqOpen((prev) => (prev === 0 ? null : 0))}
            className="w-full text-left px-2.5 py-1.5 rounded border text-[10px] cursor-pointer"
            style={{ backgroundColor: surface2, borderColor: border, color: text }}
          >
            <div className="flex justify-between items-center font-semibold">
              <span>Accordion Grid Transition</span>
              <span className={`transition-transform duration-200 ${faqOpen === 0 ? 'rotate-45' : ''}`}>+</span>
            </div>
            <div
              className="grid transition-[grid-template-rows] duration-300"
              style={{ gridTemplateRows: faqOpen === 0 ? '1fr' : '0fr' }}
            >
              <div className="overflow-hidden text-[10px]" style={{ color: muted }}>
                Smooth height animation using grid-template-rows: 0fr -&gt; 1fr.
              </div>
            </div>
          </button>
        </div>
      );

    case 'image-caption-overlay':
      return (
        <div
          className="dl-image-reveal-card relative w-4/5 h-24 overflow-hidden border cursor-pointer"
          style={{ borderColor: border, borderRadius: `${rCard}px` }}
        >
          <div
            className="dl-image-reveal-thumb absolute inset-0"
            style={{
              background: `linear-gradient(135deg, ${accent}, ${accent2} 60%, ${surface2})`,
            }}
          />
          <div className="dl-image-reveal-caption absolute inset-0 bg-black/55 backdrop-blur-[2px] p-3 flex flex-col justify-end text-white">
            <div className="text-[10px] font-mono opacity-80">CASE STUDY · HOVER</div>
            <div className="text-xs font-bold flex items-center justify-between">
              <span>Slide-Up Caption</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </div>
        </div>
      );

    case 'confetti-click':
      return (
        <motion.button
          type="button"
          whileHover={{ scale: 1.05, y: -2 }}
          whileTap={{ scale: 0.92 }}
          onClick={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            const x = (rect.left + rect.width / 2) / window.innerWidth;
            const y = (rect.top + rect.height / 2) / window.innerHeight;
            confetti({
              particleCount: 40,
              spread: 65,
              origin: { x, y },
              colors: [accent, accent2, '#ffffff', '#f472b6'],
              disableForReducedMotion: true,
            });
          }}
          className="px-4 py-2 text-xs font-extrabold shadow-lg flex items-center gap-2 cursor-pointer"
          style={{
            background: `linear-gradient(135deg, ${accent}, ${accent2})`,
            color: '#ffffff',
            borderRadius: `${Math.min(rCard, 16)}px`,
          }}
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>Click For Confetti</span>
        </motion.button>
      );

    case 'ripple-click':
      return (
        <button
          type="button"
          onClick={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            const id = Date.now() + Math.random();
            setRipples((r) => [...r.slice(-3), { id, x: e.clientX - rect.left, y: e.clientY - rect.top }]);
            window.setTimeout(() => setRipples((r) => r.filter((item) => item.id !== id)), 600);
          }}
          className="relative overflow-hidden w-4/5 h-16 border flex flex-col items-center justify-center cursor-pointer select-none"
          style={{
            backgroundColor: accent,
            borderColor: 'rgba(255,255,255,0.2)',
            color: '#ffffff',
            borderRadius: `${rCard}px`,
          }}
        >
          {ripples.map((rp) => (
            <span key={rp.id} className="dl-ripple-ring" style={{ left: rp.x, top: rp.y }} />
          ))}
          <span className="text-xs font-extrabold">Click Anywhere Inside</span>
          <span className="text-[10px] opacity-80 font-mono">Coordinate Wave Ripple</span>
        </button>
      );

    case 'liquid-fill':
      return (
        <button
          type="button"
          className="dl-liquid-btn px-5 py-2.5 border text-xs font-extrabold cursor-pointer"
          style={{
            borderColor: accent2,
            color: text,
            borderRadius: '9999px',
            backgroundColor: surface2,
          }}
        >
          <span className="dl-liquid-wave" />
          <span className="relative z-10">Hover Liquid Rise</span>
        </button>
      );

    case 'circle-theme':
      return (
        <button
          type="button"
          onClick={() => setThemeDark((d) => !d)}
          className="w-4/5 h-20 border relative overflow-hidden p-3 flex items-center justify-between cursor-pointer transition-colors duration-500"
          style={{
            backgroundColor: themeDark ? '#0b0c15' : '#f8fafc',
            borderColor: themeDark ? border : '#cbd5e1',
            color: themeDark ? '#f8fafc' : '#0f172a',
            borderRadius: `${rCard}px`,
          }}
        >
          <div className="text-left">
            <div className="text-[10px] font-mono opacity-70">VIEW TRANSITION MOCK</div>
            <div className="text-xs font-extrabold">
              {themeDark ? 'Dark Canvas · Click Swap' : 'Light Canvas · Click Swap'}
            </div>
          </div>
          <motion.div
            key={themeDark ? 'moon' : 'sun'}
            initial={{ rotate: -90, scale: 0.4, opacity: 0 }}
            animate={{ rotate: 0, scale: 1, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 320, damping: 18 }}
            className="w-9 h-9 rounded-full flex items-center justify-center"
            style={{ backgroundColor: accent, color: '#ffffff' }}
          >
            {themeDark ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
          </motion.div>
        </button>
      );

    case 'arrow-slide-cta':
      return (
        <button
          type="button"
          className="dl-cta-arrow-spin px-4 py-2 border flex items-center gap-2.5 text-xs font-bold cursor-pointer"
          style={{
            backgroundColor: surface2,
            borderColor: accent,
            color: text,
            borderRadius: '9999px',
          }}
        >
          <span
            className="dl-cta-icon w-6 h-6 rounded-full flex items-center justify-center text-white"
            style={{ backgroundColor: accent }}
          >
            <Zap className="w-3.5 h-3.5" />
          </span>
          <span>Launch Tokens</span>
          <ArrowRight className="dl-cta-arrow w-4 h-4" style={{ color: accent2 }} />
        </button>
      );

    case 'pricing-roll':
      return (
        <div
          className="w-4/5 px-3.5 py-2.5 border flex items-center justify-between gap-2"
          style={{
            backgroundColor: surface2,
            borderColor: border,
            borderRadius: `${rCard}px`,
            color: text,
          }}
        >
          <div>
            <div className="text-[10px] font-mono" style={{ color: accent2 }}>
              {annualPlan ? 'BILLED YEARLY' : 'MONTHLY'}
            </div>
            <div className="text-lg font-black leading-none flex items-baseline gap-0.5 overflow-hidden h-6">
              <span>$</span>
              <AnimatePresence mode="wait">
                <motion.span
                  key={annualPlan ? '15' : '19'}
                  initial={{ y: 16, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -16, opacity: 0 }}
                  transition={{ duration: 0.22 }}
                >
                  {annualPlan ? '15' : '19'}
                </motion.span>
              </AnimatePresence>
              <span className="text-[10px] font-normal opacity-60">/mo</span>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setAnnualPlan((a) => !a)}
            className="px-2.5 py-1 rounded-full text-[10px] font-bold cursor-pointer"
            style={{ backgroundColor: accent, color: '#ffffff' }}
          >
            {annualPlan ? 'Switch Monthly' : 'Save 20%'}
          </button>
        </div>
      );

    case 'swipe-deck': {
      const deckItems = ['Bento Motion', 'Spring Drag', 'View Wipe'];
      const currentLabel = deckItems[deckIndex % deckItems.length];
      return (
        <div className="w-full h-24 flex flex-col items-center justify-center relative select-none">
          <div className="relative w-44 h-16">
            <div
              className="absolute inset-0 translate-y-1.5 scale-95 border opacity-55"
              style={{ backgroundColor: surface, borderColor: border, borderRadius: `${Math.min(rCard, 14)}px` }}
            />
            <motion.div
              key={deckIndex}
              drag="x"
              dragConstraints={{ left: -40, right: 40 }}
              dragElastic={0.45}
              whileDrag={{ rotate: 6, scale: 1.03 }}
              onDragEnd={(_, info) => {
                if (Math.abs(info.offset.x) > 30) setDeckIndex((i) => i + 1);
              }}
              onClick={() => setDeckIndex((i) => i + 1)}
              className="relative w-full h-full px-3.5 py-2 border flex items-center justify-between cursor-grab active:cursor-grabbing shadow-lg"
              style={{
                background: `linear-gradient(135deg, ${surface2}, ${surface})`,
                borderColor: accent,
                borderRadius: `${Math.min(rCard, 14)}px`,
                color: text,
              }}
            >
              <div>
                <div className="text-[9px] font-mono" style={{ color: accent2 }}>DRAG OR CLICK</div>
                <div className="text-xs font-extrabold">{currentLabel}</div>
              </div>
              <ArrowRight className="w-3.5 h-3.5" style={{ color: accent }} />
            </motion.div>
          </div>
        </div>
      );
    }

    case 'dock-magnify': {
      const icons = [Sparkles, Layers, Zap, Compass, Terminal];
      return (
        <div
          onMouseLeave={() => setDockHover(null)}
          className="px-3 py-2 rounded-2xl border flex items-end gap-2"
          style={{ backgroundColor: surface2, borderColor: border }}
        >
          {icons.map((Icon, i) => {
            const dist = dockHover === null ? 99 : Math.abs(dockHover - i);
            const scale = dist === 0 ? 1.45 : dist === 1 ? 1.2 : 1;
            return (
              <motion.button
                key={i}
                type="button"
                onMouseEnter={() => setDockHover(i)}
                animate={{ scale, y: dist === 0 ? -5 : 0 }}
                transition={{ type: 'spring', stiffness: 360, damping: 20 }}
                className="w-8 h-8 rounded-xl flex items-center justify-center cursor-pointer"
                style={{
                  backgroundColor: dist === 0 ? accent : surface,
                  color: dist === 0 ? '#ffffff' : text,
                }}
              >
                <Icon className="w-4 h-4" />
              </motion.button>
            );
          })}
        </div>
      );
    }

    case 'animated-chart':
      return (
        <div key={replaySeed} className="w-4/5 h-20 flex items-end justify-between gap-2 px-3 pb-1 border-b" style={{ borderColor: border }}>
          {[38, 65, 52, 88, 72, 96].map((pct, i) => (
            <motion.div
              key={i}
              initial={{ height: 0, opacity: 0.4 }}
              animate={{ height: `${pct}%`, opacity: 1 }}
              transition={{ duration: 0.45, delay: i * 0.06, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ scaleY: 1.08 }}
              className="flex-1 rounded-t-md origin-bottom cursor-pointer"
              style={{
                background: i % 2 === 0 ? accent : accent2,
              }}
            />
          ))}
        </div>
      );

    case 'svg-blob-morph':
      return (
        <div className="relative flex items-center justify-center w-full h-24">
          <div
            className="dl-morph-blob w-20 h-20 flex items-center justify-center text-white text-[10px] font-mono font-bold shadow-xl"
            style={{
              background: `linear-gradient(135deg, ${accent}, ${accent2})`,
            }}
          >
            MORPH SVG
          </div>
        </div>
      );

    default:
      return (
        <div
          className="px-4 py-2 rounded border text-xs font-mono flex items-center gap-1.5"
          style={{ backgroundColor: surface2, borderColor: border, color: text }}
        >
          <Play className="w-3 h-3" />
          <SlidersHorizontal className="w-3 h-3" />
          <span>{effectId}</span>
        </div>
      );
  }
};
