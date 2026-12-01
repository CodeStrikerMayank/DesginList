import React, { useEffect, useRef, useState } from 'react';
import { SHADER_FOUNDRY_CONFIG, ShaderFoundrySceneId } from '@/data/shaderFoundryConfig';
import { EyeOff, Layers, ShieldAlert, Sparkles } from 'lucide-react';

interface ShaderFoundryShowcaseProps {
  compact?: boolean;
}

export const ShaderFoundryShowcase: React.FC<ShaderFoundryShowcaseProps> = ({ compact = false }) => {
  const [sceneId, setSceneId] = useState<ShaderFoundrySceneId>('halftone');
  const [showGuards, setShowGuards] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [pointer, setPointer] = useState({ x: 0.5, y: 0.5 });

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerRef = useRef(pointer);
  pointerRef.current = pointer;

  const activeScene =
    SHADER_FOUNDRY_CONFIG.scenes.find((s) => s.id === sceneId) ?? SHADER_FOUNDRY_CONFIG.scenes[0];

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener?.('change', onChange);
    return () => mq.removeEventListener?.('change', onChange);
  }, []);

  useEffect(() => {
    if (compact || typeof window === 'undefined') return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let raf = 0;

    const renderFrame = (timeMs: number) => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = canvas.clientWidth || 640;
      const h = canvas.clientHeight || 320;
      if (canvas.width !== Math.floor(w * dpr) || canvas.height !== Math.floor(h * dpr)) {
        canvas.width = Math.floor(w * dpr);
        canvas.height = Math.floor(h * dpr);
      }

      const t = reducedMotion ? 1.2 : timeMs * 0.001;
      const mx = pointerRef.current.x * w;
      const my = pointerRef.current.y * h;

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.fillStyle = activeScene.bgHex;
      ctx.fillRect(0, 0, w, h);

      if (sceneId === 'halftone') {
        const cols = 22;
        const rows = 11;
        const stepX = w / cols;
        const stepY = h / rows;
        for (let r = 0; r <= rows; r++) {
          for (let c = 0; c <= cols; c++) {
            const x = c * stepX + (r % 2 === 0 ? stepX * 0.25 : 0);
            const y = r * stepY;
            const dist = Math.hypot(x - mx, y - my);
            const field = Math.max(0.06, Math.min(1, 1 - dist / (w * 0.42) + 0.18 * Math.sin(t + c * 0.35)));
            // True area-accurate halftone radius r = 0.564 * sqrt(tone)
            const radius = 0.564 * Math.sqrt(field) * Math.min(stepX, stepY) * 0.65;
            ctx.beginPath();
            ctx.arc(x, y, radius, 0, Math.PI * 2);
            ctx.fillStyle = (c + r) % 2 === 0 ? activeScene.accentHex : activeScene.secondaryHex;
            ctx.globalAlpha = 0.28 + field * 0.65;
            ctx.fill();
          }
        }
      } else if (sceneId === 'lattice') {
        const horizonY = h * 0.36;
        ctx.strokeStyle = activeScene.accentHex;
        ctx.lineWidth = 1;
        // Converging perspective rays
        for (let i = -10; i <= 10; i++) {
          ctx.globalAlpha = 0.42;
          ctx.beginPath();
          ctx.moveTo(w * 0.5 + i * 16, horizonY);
          ctx.lineTo(w * 0.5 + i * 92, h);
          ctx.stroke();
        }
        // Perspective depth horizontals
        for (let row = 0; row < 10; row++) {
          const prog = ((row + (t * 0.4) % 1) / 10) ** 1.8;
          const y = horizonY + prog * (h - horizonY);
          ctx.globalAlpha = 0.18 + prog * 0.65;
          ctx.beginPath();
          ctx.moveTo(0, y);
          ctx.lineTo(w, y);
          ctx.stroke();
        }
        // Floor pulse ripple
        const pulse = ((t * 48) % (w * 0.45)) + 16;
        ctx.strokeStyle = activeScene.secondaryHex;
        ctx.globalAlpha = Math.max(0, 1 - pulse / (w * 0.45));
        ctx.beginPath();
        ctx.ellipse(mx, Math.max(horizonY + 18, my), pulse, pulse * 0.32, 0, 0, Math.PI * 2);
        ctx.stroke();
      } else if (sceneId === 'orrery') {
        const cx = w * 0.5;
        const cy = h * 0.5;
        // Sun core
        ctx.fillStyle = activeScene.accentHex;
        ctx.beginPath();
        ctx.arc(cx, cy, 8, 0, Math.PI * 2);
        ctx.fill();
        // Kepler orbits (inner fast, outer slow: n = k / a^1.5)
        const orbits = [38, 66, 98, 134];
        orbits.forEach((a, idx) => {
          const speed = 160 / Math.pow(a, 1.5);
          const theta = t * speed * 12 + idx * 1.4;
          ctx.strokeStyle = activeScene.secondaryHex;
          ctx.globalAlpha = 0.25;
          ctx.beginPath();
          ctx.ellipse(cx, cy, a, a * 0.62, 0.14 * idx, 0, Math.PI * 2);
          ctx.stroke();

          const px = cx + Math.cos(theta) * a;
          const py = cy + Math.sin(theta) * a * 0.62;
          ctx.globalAlpha = 1;
          ctx.fillStyle = idx % 2 === 0 ? activeScene.accentHex : '#EFF4FF';
          ctx.beginPath();
          ctx.arc(px, py, 3.5, 0, Math.PI * 2);
          ctx.fill();
        });
      } else {
        // Solstice 22-degree Arctic Halo (smooth azimuth clamping)
        const sunX = mx;
        const sunY = h * 0.42;
        const grad = ctx.createRadialGradient(sunX, sunY, 8, sunX, sunY, w * 0.38);
        grad.addColorStop(0, '#FFFDF9');
        grad.addColorStop(0.25, activeScene.accentHex);
        grad.addColorStop(1, 'transparent');
        ctx.globalAlpha = 0.85;
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, w, h);

        // 22-degree halo ring
        ctx.globalAlpha = 0.65;
        ctx.strokeStyle = activeScene.secondaryHex;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(sunX, sunY, Math.min(w, h) * 0.28, 0, Math.PI * 2);
        ctx.stroke();
      }

      ctx.restore();
    };

    if (reducedMotion) {
      renderFrame(1200);
      return;
    }
    const tick = (t: number) => {
      renderFrame(t);
      raf = window.requestAnimationFrame(tick);
    };
    raf = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(raf);
  }, [activeScene, compact, reducedMotion, sceneId]);

  if (compact) {
    return (
      <div className="p-4 space-y-3 text-xs bg-[var(--bg)] text-[var(--text)] font-body h-full overflow-hidden select-none">
        <div className="flex items-center justify-between border-b border-[var(--border)] pb-2 font-mono text-[10px]">
          <span className="font-bold text-[var(--accent)]">SHADER FOUNDRY</span>
          <span className="text-[var(--muted)]">GLSL // 4 MODES</span>
        </div>
        <div className="p-3 border border-[var(--border)] bg-[var(--surface)] space-y-1">
          <div className="font-bold text-xs">Halftone · Lattice · Orrery · Halo</div>
          <div className="font-mono text-[9px] text-[var(--muted)]">0.564*sqrt(t) · fwidth() · a^-1.5</div>
        </div>
      </div>
    );
  }

  return (
    <div
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        setPointer({
          x: (e.clientX - rect.left) / Math.max(rect.width, 1),
          y: (e.clientY - rect.top) / Math.max(rect.height, 1),
        });
      }}
      className="w-full bg-[var(--bg)] text-[var(--text)] font-body border-t border-[var(--border)] p-6 sm:p-10 space-y-8"
    >
      <header className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border)] pb-4">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-[0.22em] text-[var(--accent)]">
            VIVID SITES RESEARCH // PROCEDURAL SHADERS
          </span>
          <h1 className="text-3xl sm:text-5xl font-black font-heading tracking-[var(--tracking)] mt-1">
            {SHADER_FOUNDRY_CONFIG.brand.title}
          </h1>
          <p className="text-xs sm:text-sm text-[var(--muted)] max-w-2xl mt-1">
            {SHADER_FOUNDRY_CONFIG.brand.tagline}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setShowGuards((g) => !g)}
            className="px-3 py-1.5 border border-[var(--border)] bg-[var(--surface)] text-xs font-mono flex items-center gap-1.5 cursor-pointer"
          >
            <ShieldAlert className="w-3.5 h-3.5 text-[var(--accent2)]" />
            <span>{showGuards ? 'Hide Math Guards' : 'Show Math Guards'}</span>
          </button>
          <button
            type="button"
            onClick={() => setReducedMotion((v) => !v)}
            className="px-3 py-1.5 border border-[var(--border)] bg-[var(--surface)] text-xs font-mono flex items-center gap-1.5 cursor-pointer"
          >
            <EyeOff className="w-3.5 h-3.5" />
            <span>{reducedMotion ? 'Paused' : '60fps'}</span>
          </button>
        </div>
      </header>

      {/* Interactive Shader Selector */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {SHADER_FOUNDRY_CONFIG.scenes.map((scene) => {
          const active = scene.id === activeScene.id;
          return (
            <button
              key={scene.id}
              type="button"
              onClick={() => setSceneId(scene.id)}
              className={`card p-3.5 border text-left transition-colors cursor-pointer ${
                active
                  ? 'border-[var(--accent)] bg-[var(--surface2)]'
                  : 'border-[var(--border)] bg-[var(--surface)] hover:border-[var(--muted)]'
              }`}
            >
              <div className="font-mono text-[10px] text-[var(--accent)]">{scene.code}</div>
              <div className="font-bold text-xs sm:text-sm mt-0.5">{scene.title}</div>
            </button>
          );
        })}
      </div>

      {/* Live Canvas Shader viewport */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 border border-[var(--border)] bg-[var(--surface)] overflow-hidden">
          <div className="px-4 py-2 border-b border-[var(--border)] flex items-center justify-between font-mono text-[10px] text-[var(--muted)]">
            <span className="flex items-center gap-1.5 text-[var(--accent)]">
              <Sparkles className="w-3 h-3" />
              <span>MOVE POINTER INSIDE FRAME TO DRIVE SHADER</span>
            </span>
            <span>DPR CAP &lt;= 2</span>
          </div>
          <canvas
            ref={canvasRef}
            aria-label={`Interactive shader demo: ${activeScene.title}`}
            className="w-full h-64 sm:h-72 block"
          />
        </div>

        {showGuards && (
          <div className="lg:col-span-5 card p-5 border border-[var(--border)] bg-[var(--surface)] space-y-4">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[var(--accent2)]">
              <Layers className="w-4 h-4" />
              <span>Silent Failure Guards</span>
            </div>
            <h2 className="text-lg font-bold font-heading">{activeScene.title}</h2>
            <p className="text-xs text-[var(--muted)] leading-relaxed">{activeScene.subtitle}</p>
            <pre className="p-3 bg-black/50 border border-[var(--border)] text-[11px] font-mono text-[var(--accent)] overflow-x-auto whitespace-pre-wrap">
              {activeScene.glslRule}
            </pre>
            <ul className="space-y-2 text-xs">
              {activeScene.silentFailures.map((rule) => (
                <li key={rule} className="p-2.5 border border-[var(--border)] bg-[var(--bg)]/60 leading-relaxed">
                  {rule}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};
