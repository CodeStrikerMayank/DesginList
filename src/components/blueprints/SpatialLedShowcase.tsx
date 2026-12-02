import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { SPATIAL_LED_CONFIG, LedInstallationSpec } from '@/data/spatialLedConfig';
import {
  ArrowRight,
  Check,
  Compass,
  Cpu,
  EyeOff,
  Film,
  Layers,
  Maximize2,
  Send,
  X,
} from 'lucide-react';

interface SpatialLedShowcaseProps {
  compact?: boolean;
}

interface TunnelParticle {
  angle: number;
  ringRadius: number;
  z: number;
  size: number;
  hueBand: 0 | 1 | 2; // 0 = cyan volumetric, 1 = off-white core, 2 = magenta depth accent
}

function buildParticles(count: number): TunnelParticle[] {
  const particles: TunnelParticle[] = [];
  for (let i = 0; i < count; i++) {
    // Deterministic Fibonacci-spiral distribution around cylindrical camera bore
    const t = (i + 0.5) / count;
    const angle = i * 2.39996323;
    const ringRadius = 3.2 + (1 - Math.pow(t, 0.7)) * SPATIAL_LED_CONFIG.webgl.tunnelRadius;
    const z = ((i * 37) % SPATIAL_LED_CONFIG.webgl.tunnelDepth) / SPATIAL_LED_CONFIG.webgl.tunnelDepth;
    const size = 1.6 + (i % 5) * 0.9;
    const hueBand: 0 | 1 | 2 = i % 9 === 0 ? 2 : i % 3 === 0 ? 1 : 0;
    particles.push({ angle, ringRadius, z, size, hueBand });
  }
  return particles;
}

const VERTEX_SHADER_SRC = `
  attribute float aAngle;
  attribute float aRadius;
  attribute float aZ;
  attribute float aSize;
  attribute float aHue;
  uniform float uScroll;
  uniform float uTime;
  uniform float uAspect;
  uniform float uPixelRatio;
  varying float vDepth;
  varying float vHue;

  void main() {
    float zNorm = fract(aZ - uScroll * 1.45 + uTime * 0.025);
    float zDepth = 0.08 + zNorm * 1.95;
    float spin = aAngle + uScroll * 1.35 + (1.0 - zNorm) * 0.45;
    float x = cos(spin) * aRadius / (uAspect * zDepth * 3.8);
    float y = sin(spin) * aRadius / (zDepth * 3.8);

    gl_Position = vec4(x, y, 0.0, 1.0);
    gl_PointSize = clamp((aSize * uPixelRatio * 2.6) / zDepth, 1.5, 22.0);
    vDepth = 1.0 - smoothstep(0.05, 1.0, zNorm);
    vHue = aHue;
  }
`;

const FRAGMENT_SHADER_SRC = `
  precision mediump float;
  varying float vDepth;
  varying float vHue;

  void main() {
    vec2 uv = gl_PointCoord - vec2(0.5);
    float d = length(uv);
    if (d > 0.5) discard;
    float bokeh = smoothstep(0.5, 0.08, d);
    vec3 cyan = vec3(0.118, 0.890, 0.812);
    vec3 whiteCore = vec3(0.949, 0.957, 0.969);
    vec3 magenta = vec3(1.0, 0.165, 0.522);
    vec3 color = vHue > 1.5 ? magenta : (vHue > 0.5 ? whiteCore : cyan);
    float alpha = bokeh * (0.18 + 0.72 * vDepth);
    gl_FragColor = vec4(color, alpha);
  }
`;

const InstallationVisual: React.FC<{ project: LedInstallationSpec }> = ({ project }) => {
  const accent = project.accentColor;

  if (project.visualType === 'table') {
    return (
      <svg viewBox="0 0 360 190" className="w-full h-44" aria-hidden="true">
        <defs>
          <radialGradient id="capitolGlow" cx="50%" cy="55%" r="55%">
            <stop offset="0%" stopColor={accent} stopOpacity="0.38" />
            <stop offset="100%" stopColor="#08090B" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect x="0" y="0" width="360" height="190" fill="url(#capitolGlow)" />
        <polygon
          points="56,126 112,72 304,72 248,126"
          fill="#0F1116"
          stroke={accent}
          strokeWidth="1.4"
        />
        <line x1="94" y1="90" x2="270" y2="90" stroke="#F2F4F7" strokeOpacity="0.22" strokeWidth="1" />
        <line x1="80" y1="108" x2="256" y2="108" stroke={accent} strokeOpacity="0.55" strokeWidth="1" />
        <circle cx="150" cy="96" r="14" fill="none" stroke={accent} strokeWidth="1.2" />
        <circle cx="150" cy="96" r="4" fill={accent} />
        <circle cx="222" cy="100" r="18" fill="none" stroke="#FF2A85" strokeWidth="1" strokeDasharray="3 3" />
        <text x="56" y="154" fill="#8E95A5" fontSize="9" fontFamily="monospace">
          CAPACITIVE MICROLED TABLE · 0.9MM COB ARRAY
        </text>
      </svg>
    );
  }

  if (project.visualType === 'sphere') {
    return (
      <svg viewBox="0 0 360 190" className="w-full h-44" aria-hidden="true">
        <circle cx="180" cy="92" r="56" fill="#0F1116" stroke="#FF2A85" strokeWidth="1.2" />
        <ellipse cx="180" cy="92" rx="56" ry="22" fill="none" stroke="#1EE3CF" strokeWidth="1" strokeOpacity="0.65" />
        <ellipse cx="180" cy="92" rx="22" ry="56" fill="none" stroke="#F2F4F7" strokeWidth="1" strokeOpacity="0.4" />
        <circle cx="180" cy="92" r="72" fill="none" stroke="#FF2A85" strokeOpacity="0.25" strokeDasharray="2 6" />
        {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => {
          const rad = (deg * Math.PI) / 180;
          const cx = 180 + Math.cos(rad) * 42;
          const cy = 92 + Math.sin(rad) * 42;
          return <circle key={deg} cx={cx} cy={cy} r="2.2" fill={deg % 90 === 0 ? '#1EE3CF' : '#F2F4F7'} />;
        })}
        <text x="54" y="172" fill="#8E95A5" fontSize="9" fontFamily="monospace">
          GEODESIC LUMINANCE SPHERE · SMPTE TIMECODE LOCK
        </text>
      </svg>
    );
  }

  if (project.visualType === 'hypercube') {
    return (
      <svg viewBox="0 0 360 190" className="w-full h-44" aria-hidden="true">
        <polygon points="122,42 238,42 238,136 122,136" fill="none" stroke="#1EE3CF" strokeWidth="1.3" />
        <polygon points="150,64 210,64 210,114 150,114" fill="#1EE3CF" fillOpacity="0.08" stroke="#F2F4F7" strokeWidth="1.1" />
        <line x1="122" y1="42" x2="150" y2="64" stroke="#1EE3CF" strokeOpacity="0.65" />
        <line x1="238" y1="42" x2="210" y2="64" stroke="#1EE3CF" strokeOpacity="0.65" />
        <line x1="238" y1="136" x2="210" y2="114" stroke="#1EE3CF" strokeOpacity="0.65" />
        <line x1="122" y1="136" x2="150" y2="114" stroke="#1EE3CF" strokeOpacity="0.65" />
        <text x="64" y="168" fill="#8E95A5" fontSize="9" fontFamily="monospace">
          CANTILEVERED 90° MITER DIODES · 1.5MM CARBON SPINE
        </text>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 360 190" className="w-full h-44" aria-hidden="true">
      <rect x="44" y="38" width="272" height="104" fill="#0F1116" stroke="#FF3B30" strokeWidth="1.2" />
      <rect x="64" y="54" width="232" height="72" fill="#08090B" stroke="#1E232E" />
      <line x1="64" y1="90" x2="296" y2="90" stroke="#FF3B30" strokeOpacity="0.7" strokeWidth="1.5" />
      <line x1="180" y1="54" x2="180" y2="126" stroke="#1EE3CF" strokeOpacity="0.45" strokeWidth="1" />
      <text x="58" y="166" fill="#8E95A5" fontSize="9" fontFamily="monospace">
        MATTE-BLACK OPTICAL RESIN · 34 FT CURATORIAL SPAN
      </text>
    </svg>
  );
};

export const SpatialLedShowcase: React.FC<SpatialLedShowcaseProps> = ({ compact = false }) => {
  const [scrollProgress, setScrollProgress] = useState(0.18);
  const [activeProcessIdx, setActiveProcessIdx] = useState(0);
  const [selectedProjectId, setSelectedProjectId] = useState(
    SPATIAL_LED_CONFIG.installations[0].id
  );
  const [dossierOpen, setDossierOpen] = useState(false);
  const [reducedMotionOverride, setReducedMotionOverride] = useState(false);
  const [systemReducedMotion, setSystemReducedMotion] = useState(false);
  const [inquiry, setInquiry] = useState({
    name: '',
    organization: '',
    email: '',
    brief: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const sectionRefs = useRef<Record<string, HTMLElement | null>>({});

  const effectiveReducedMotion = systemReducedMotion || reducedMotionOverride;

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setSystemReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setSystemReducedMotion(e.matches);
    mq.addEventListener?.('change', onChange);
    return () => mq.removeEventListener?.('change', onChange);
  }, []);

  const currentSection = useMemo(() => {
    if (scrollProgress < 0.22) return SPATIAL_LED_CONFIG.navSections[0];
    if (scrollProgress < 0.48) return SPATIAL_LED_CONFIG.navSections[1];
    if (scrollProgress < 0.72) return SPATIAL_LED_CONFIG.navSections[2];
    if (scrollProgress < 0.88) return SPATIAL_LED_CONFIG.navSections[3];
    return SPATIAL_LED_CONFIG.navSections[4];
  }, [scrollProgress]);

  const scrollToSection = useCallback((sectionId: string) => {
    const idx = SPATIAL_LED_CONFIG.navSections.findIndex((s) => s.id === sectionId);
    if (idx !== -1) {
      setScrollProgress(Math.min(1, idx * 0.24 + 0.05));
    }
    const el = sectionRefs.current[sectionId];
    if (el && typeof el.scrollIntoView === 'function') {
      el.scrollIntoView({ behavior: effectiveReducedMotion ? 'auto' : 'smooth', block: 'start' });
    }
  }, [effectiveReducedMotion]);

  // Keyboard camera journey navigation (ArrowUp/ArrowDown + 1..5 section keys)
  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const tag = (e.target as HTMLElement)?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA') return;

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setScrollProgress((p) => Math.min(1, Number((p + 0.08).toFixed(2))));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setScrollProgress((p) => Math.max(0, Number((p - 0.08).toFixed(2))));
    } else if (/^[1-5]$/.test(e.key)) {
      const target = SPATIAL_LED_CONFIG.navSections[Number(e.key) - 1];
      if (target) scrollToSection(target.id);
    }
  };

  // Update camera depth progress from natural page scroll when mounted in Prototype
  useEffect(() => {
    if (compact || typeof window === 'undefined') return;
    const onScroll = () => {
      const host = containerRef.current;
      if (!host) return;
      const rect = host.getBoundingClientRect();
      const maxTravel = Math.max(1, rect.height - window.innerHeight * 0.5);
      const passed = Math.max(0, -rect.top + window.innerHeight * 0.15);
      const next = Math.min(1, Math.max(0, passed / maxTravel));
      setScrollProgress(next);
      if (next >= 0.18 && next < 0.52) {
        const stageSlice = Math.min(2, Math.floor(((next - 0.18) / 0.34) * 3));
        setActiveProcessIdx(stageSlice);
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [compact]);

  const scrollProgressRef = useRef(scrollProgress);

  useEffect(() => {
    scrollProgressRef.current = scrollProgress;
  }, [scrollProgress]);

  // WebGL Point-Cloud Tunnel + 2D Perspective Atmospheric Fallback
  useEffect(() => {
    if (compact || typeof window === 'undefined') return;
    const canvas = canvasRef.current;
    if (!canvas) return;

    const dpr = Math.min(window.devicePixelRatio || 1, SPATIAL_LED_CONFIG.webgl.maxPixelRatio);
    const isMobile = window.innerWidth <= SPATIAL_LED_CONFIG.webgl.mobileBreakpointPx;
    const count = isMobile
      ? SPATIAL_LED_CONFIG.webgl.mobileParticleCount
      : SPATIAL_LED_CONFIG.webgl.desktopParticleCount;
    const particles = buildParticles(count);

    const resize = () => {
      const w = canvas.clientWidth || 800;
      const h = canvas.clientHeight || 420;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
    };
    resize();

    let gl: WebGLRenderingContext | null = null;
    try {
      gl = canvas.getContext('webgl', { alpha: true, antialias: true });
    } catch {
      gl = null;
    }

    let animId = 0;
    const startTime = performance.now();

    if (gl) {
      const compile = (type: number, src: string) => {
        const shader = gl!.createShader(type);
        if (!shader) return null;
        gl!.shaderSource(shader, src);
        gl!.compileShader(shader);
        if (!gl!.getShaderParameter(shader, gl!.COMPILE_STATUS)) {
          gl!.deleteShader(shader);
          return null;
        }
        return shader;
      };
      const vs = compile(gl.VERTEX_SHADER, VERTEX_SHADER_SRC);
      const fs = compile(gl.FRAGMENT_SHADER, FRAGMENT_SHADER_SRC);
      const prog = vs && fs ? gl.createProgram() : null;
      if (prog && vs && fs) {
        gl.attachShader(prog, vs);
        gl.attachShader(prog, fs);
        gl.linkProgram(prog);
      }

      if (prog && gl.getProgramParameter(prog, gl.LINK_STATUS)) {
        gl.useProgram(prog);
        const data = new Float32Array(count * 5);
        particles.forEach((p, idx) => {
          const base = idx * 5;
          data[base] = p.angle;
          data[base + 1] = p.ringRadius;
          data[base + 2] = p.z;
          data[base + 3] = p.size;
          data[base + 4] = p.hueBand;
        });

        const buf = gl.createBuffer();
        gl.bindBuffer(gl.ARRAY_BUFFER, buf);
        gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);

        const stride = 5 * 4;
        const bindAttr = (name: string, offset: number) => {
          const loc = gl!.getAttribLocation(prog, name);
          if (loc >= 0) {
            gl!.enableVertexAttribArray(loc);
            gl!.vertexAttribPointer(loc, 1, gl!.FLOAT, false, stride, offset * 4);
          }
        };
        bindAttr('aAngle', 0);
        bindAttr('aRadius', 1);
        bindAttr('aZ', 2);
        bindAttr('aSize', 3);
        bindAttr('aHue', 4);

        const uScrollLoc = gl.getUniformLocation(prog, 'uScroll');
        const uTimeLoc = gl.getUniformLocation(prog, 'uTime');
        const uAspectLoc = gl.getUniformLocation(prog, 'uAspect');
        const uDprLoc = gl.getUniformLocation(prog, 'uPixelRatio');

        gl.enable(gl.BLEND);
        gl.blendFunc(gl.SRC_ALPHA, gl.ONE);

        const renderGl = (now: number) => {
          resize();
          gl!.viewport(0, 0, canvas.width, canvas.height);
          gl!.clearColor(0.031, 0.035, 0.043, 1.0);
          gl!.clear(gl!.COLOR_BUFFER_BIT);
          const elapsed = effectiveReducedMotion ? 0 : (now - startTime) * 0.001;
          gl!.uniform1f(uScrollLoc, scrollProgressRef.current);
          gl!.uniform1f(uTimeLoc, elapsed);
          gl!.uniform1f(uAspectLoc, canvas.width / Math.max(1, canvas.height));
          gl!.uniform1f(uDprLoc, dpr);
          gl!.drawArrays(gl!.POINTS, 0, count);
          if (!effectiveReducedMotion) {
            animId = window.requestAnimationFrame(renderGl);
          }
        };
        animId = window.requestAnimationFrame(renderGl);

        window.addEventListener('resize', resize);
        return () => {
          window.cancelAnimationFrame(animId);
          window.removeEventListener('resize', resize);
          gl?.deleteBuffer(buf);
          gl?.deleteProgram(prog);
          if (vs) gl?.deleteShader(vs);
          if (fs) gl?.deleteShader(fs);
        };
      }
      if (vs) gl.deleteShader(vs);
      if (fs) gl.deleteShader(fs);
      if (prog) gl.deleteProgram(prog);
    }

    // 2D Canvas atmospheric perspective fallback
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const render2d = (now: number) => {
      resize();
      const w = canvas.width;
      const h = canvas.height;
      ctx.fillStyle = '#08090B';
      ctx.fillRect(0, 0, w, h);

      const elapsed = effectiveReducedMotion ? 0 : (now - startTime) * 0.001;
      const progressNow = scrollProgressRef.current;
      const cx = w * 0.5;
      const cy = h * 0.52;

      const arcGrad = ctx.createRadialGradient(cx, cy * 0.85, w * 0.04, cx, cy, w * 0.42);
      arcGrad.addColorStop(0, 'rgba(30, 227, 207, 0.22)');
      arcGrad.addColorStop(0.55, 'rgba(255, 42, 133, 0.08)');
      arcGrad.addColorStop(1, 'rgba(8, 9, 11, 0)');
      ctx.fillStyle = arcGrad;
      ctx.fillRect(0, 0, w, h);

      for (const p of particles) {
        const zNorm = (p.z - progressNow * 1.45 + elapsed * 0.03 + 10) % 1;
        const depth = 0.1 + zNorm * 1.9;
        const spin = p.angle + progressNow * 1.3;
        const px = cx + (Math.cos(spin) * p.ringRadius * w * 0.08) / depth;
        const py = cy + (Math.sin(spin) * p.ringRadius * h * 0.12) / depth;
        const r = Math.max(0.8, (p.size * dpr) / depth);
        const alpha = (1 - zNorm) * 0.72;
        ctx.fillStyle =
          p.hueBand === 2
            ? `rgba(255,42,133,${alpha})`
            : p.hueBand === 1
            ? `rgba(242,244,247,${alpha * 0.85})`
            : `rgba(30,227,207,${alpha})`;
        ctx.beginPath();
        ctx.arc(px, py, r, 0, Math.PI * 2);
        ctx.fill();
      }
      if (!effectiveReducedMotion) {
        animId = window.requestAnimationFrame(render2d);
      }
    };
    animId = window.requestAnimationFrame(render2d);
    window.addEventListener('resize', resize);
    return () => {
      window.cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, [compact, effectiveReducedMotion]);

  const activeInstallation =
    SPATIAL_LED_CONFIG.installations.find((p) => p.id === selectedProjectId) ??
    SPATIAL_LED_CONFIG.installations[0];

  const activeStage = SPATIAL_LED_CONFIG.processStages[activeProcessIdx];

  if (compact) {
    return (
      <div className="p-4 space-y-3 text-xs bg-[var(--bg)] text-[var(--text)] font-body h-full overflow-hidden select-none">
        <div className="flex items-center justify-between border-b border-[var(--border)] pb-2">
          <div className="flex items-center gap-2">
            <span className="px-1.5 py-0.5 text-[9px] font-mono font-bold tracking-widest border border-[var(--accent)] text-[var(--accent)]">
              5 TEN
            </span>
            <span className="font-bold text-[11px]">Immersive LED</span>
          </div>
          <span className="text-[9px] font-mono text-[var(--muted)]">0.9mm–1.5mm</span>
        </div>

        <div className="relative h-20 border border-[var(--border)] bg-[var(--surface)] overflow-hidden flex items-center justify-center">
          <div
            className="w-24 h-12 rounded-t-full border-t-2 border-[var(--accent)] opacity-80"
            style={{ boxShadow: '0 -8px 24px color-mix(in srgb, var(--accent) 45%, transparent)' }}
          />
          <span className="absolute bottom-1.5 left-2 text-[9px] font-mono tracking-widest text-[var(--muted)]">
            00 // POINT-CLOUD TUNNEL
          </span>
        </div>

        <div className="grid grid-cols-2 gap-1.5 text-[9px] font-mono">
          <div className="p-1.5 border border-[var(--border)] bg-[var(--surface)] truncate">
            01 Virginia Capitol
          </div>
          <div className="p-1.5 border border-[var(--border)] bg-[var(--surface)] truncate">
            02 NYE Ball · 03 Hypercube
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      tabIndex={0}
      onKeyDown={handleKeyDown}
      aria-label="5 TEN Immersive LED Systems Spatial Experience"
      className="w-full bg-[var(--bg)] text-[var(--text)] font-body focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--accent)] selection:bg-[var(--accent)]/25"
    >
      {/* Translucent Dark Top Nav Bar + Compact 5 TEN Mark + Section Indicator */}
      <nav
        aria-label="Spatial Journey Sections"
        className="sticky top-0 z-30 px-4 sm:px-8 py-3 bg-[var(--bg)]/82 backdrop-blur-xl border-b border-[var(--border)] flex flex-wrap items-center justify-between gap-3"
      >
        <div className="flex items-center gap-3">
          <span className="px-2 py-0.5 border border-[var(--accent)] text-[var(--accent)] font-mono text-xs font-extrabold tracking-[0.22em]">
            {SPATIAL_LED_CONFIG.brand.mark}
          </span>
          <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[var(--muted)] hidden sm:inline">
            Immersive LED Systems
          </span>
        </div>

        <div className="flex items-center gap-1 overflow-x-auto scrollbar-none">
          {SPATIAL_LED_CONFIG.navSections.map((sec, idx) => {
            const active = currentSection.id === sec.id;
            return (
              <button
                key={sec.id}
                type="button"
                onClick={() => scrollToSection(sec.id)}
                className={`px-2.5 py-1 text-[10px] font-mono uppercase tracking-[0.16em] border transition-colors cursor-pointer ${
                  active
                    ? 'border-[var(--accent)] text-[var(--accent)] bg-[var(--surface)]'
                    : 'border-transparent text-[var(--muted)] hover:text-[var(--text)]'
                }`}
              >
                {idx + 1}. {sec.label}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => setReducedMotionOverride((v) => !v)}
          className={`flex items-center gap-1.5 px-2.5 py-1 border text-[10px] font-mono uppercase tracking-wider cursor-pointer ${
            effectiveReducedMotion
              ? 'border-amber-400/50 text-amber-300 bg-amber-500/10'
              : 'border-[var(--border)] text-[var(--muted)] hover:text-[var(--text)]'
          }`}
          title="Toggle static atmospheric fallback for prefers-reduced-motion"
        >
          <EyeOff className="w-3 h-3" />
          <span>{effectiveReducedMotion ? 'Static Depth' : '60fps WebGL'}</span>
        </button>
      </nav>

      {/* 1. LUMINOUS POINT-CLOUD TUNNEL HERO */}
      <section
        ref={(el) => {
          sectionRefs.current.tunnel = el;
        }}
        className="relative min-h-[460px] sm:min-h-[540px] border-b border-[var(--border)] overflow-hidden flex flex-col justify-between p-6 sm:p-12"
      >
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="absolute inset-0 w-full h-full pointer-events-none"
        />

        {/* Volumetric Arc Highlight Overlay */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-12 mx-auto w-[72%] h-64 rounded-t-full border-t border-[var(--accent)]/45"
          style={{
            background:
              'radial-gradient(ellipse at 50% 0%, color-mix(in srgb, var(--accent) 22%, transparent), transparent 70%)',
          }}
        />

        <div className="relative z-10 flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.24em] text-[var(--muted)]">
          <span>SECTION {currentSection.numeral} // SPATIAL CAMERA</span>
          <span>{SPATIAL_LED_CONFIG.brand.coordinates}</span>
        </div>

        <div className="relative z-10 max-w-4xl space-y-5 my-auto py-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 border border-[var(--border)] bg-[var(--bg)]/75 backdrop-blur-md text-[10px] font-mono uppercase tracking-[0.22em] text-[var(--accent)]">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
            <span>Architectural LED &amp; Volumetric Light</span>
          </div>

          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black font-heading tracking-[var(--tracking)] leading-[0.98] text-[var(--text)]">
            Architecture written in sub-millimeter light.
          </h1>

          <p className="text-sm sm:text-base text-[var(--muted)] max-w-2xl leading-relaxed">
            {SPATIAL_LED_CONFIG.brand.tagline}
          </p>
        </div>

        {/* Camera Tunnel Depth Scrubber + Keyboard Hint */}
        <div className="relative z-10 pt-4 border-t border-[var(--border)]/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-[var(--bg)]/70 backdrop-blur-md p-3">
          <div className="flex items-center gap-3 flex-1">
            <span className="text-[10px] font-mono uppercase tracking-[0.18em] text-[var(--accent)] whitespace-nowrap">
              Tunnel Z-Depth ({Math.round(scrollProgress * 100)}%)
            </span>
            <input
              type="range"
              min={0}
              max={100}
              value={Math.round(scrollProgress * 100)}
              onChange={(e) => setScrollProgress(Number(e.target.value) / 100)}
              aria-label="Advance or reverse point-cloud camera tunnel"
              className="w-full max-w-xs h-1 bg-[var(--border)] appearance-none cursor-pointer accent-[var(--accent)]"
            />
          </div>
          <div className="text-[10px] font-mono uppercase tracking-[0.16em] text-[var(--muted)]">
            Scroll or press ↑ / ↓ · Keys 1–5
          </div>
        </div>
      </section>

      {/* 2. THREE-STAGE PROCESS NARRATIVE (01 Consulting, 02 Design Engineering, 03 Execution) */}
      <section
        ref={(el) => {
          sectionRefs.current.process = el;
        }}
        className="border-b border-[var(--border)] px-6 sm:px-12 py-12 sm:py-16 max-w-7xl mx-auto space-y-8"
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[var(--border)]">
          <div className="space-y-1.5">
            <span className="text-[10px] font-mono uppercase tracking-[0.24em] text-[var(--accent)]">
              PROCESS NARRATIVE // 01 to 03
            </span>
            <h2 className="text-2xl sm:text-4xl font-bold font-heading tracking-[var(--tracking)]">
              Precision optical pipeline from feasibility to calibration
            </h2>
          </div>
          <span className="text-[11px] font-mono text-[var(--muted)]">
            {activeStage.toleranceSpec}
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Stage Selector Column */}
          <div className="lg:col-span-6 divide-y divide-[var(--border)] border-y border-[var(--border)]">
            {SPATIAL_LED_CONFIG.processStages.map((st, idx) => {
              const active = idx === activeProcessIdx;
              return (
                <button
                  key={st.id}
                  type="button"
                  onClick={() => setActiveProcessIdx(idx)}
                  className={`w-full text-left py-5 px-3 transition-colors flex items-start gap-5 cursor-pointer ${
                    active ? 'bg-[var(--surface)]' : 'hover:bg-[var(--surface)]/50'
                  }`}
                >
                  <span
                    className={`text-3xl sm:text-5xl font-black font-heading leading-none tabular-nums ${
                      active ? 'text-[var(--accent)]' : 'text-[var(--border)]'
                    }`}
                  >
                    {st.numeral}
                  </span>
                  <div className="space-y-1.5 flex-1">
                    <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-[var(--muted)]">
                      {st.eyebrow}
                    </div>
                    <h3 className="text-lg sm:text-xl font-bold text-[var(--text)]">{st.title}</h3>
                    <p className="text-xs sm:text-sm text-[var(--muted)] leading-relaxed">
                      {st.summary}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Wireframe Schematic & Architectural Light Angle Preview */}
          <div className="lg:col-span-6 border border-[var(--border)] bg-[var(--surface)] p-6 space-y-5 relative overflow-hidden">
            <div
              aria-hidden="true"
              className="absolute inset-0 pointer-events-none transition-all duration-500"
              style={{
                background: `linear-gradient(${activeStage.lightAngleDeg}deg, color-mix(in srgb, var(--accent) 16%, transparent), transparent 58%)`,
              }}
            />

            <div className="relative z-10 flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.2em] text-[var(--accent)]">
              <span>{activeStage.schematicLabel}</span>
              <span>STAGE {activeStage.numeral}</span>
            </div>

            <div className="relative z-10 border border-[var(--border)] bg-[var(--bg)]/80 p-4">
              <svg viewBox="0 0 360 150" className="w-full h-36" aria-hidden="true">
                <rect x="20" y="20" width="320" height="110" fill="none" stroke="#1E232E" strokeDasharray="4 4" />
                <line x1="20" y1="75" x2="340" y2="75" stroke="#1EE3CF" strokeOpacity="0.3" />
                <line x1="180" y1="20" x2="180" y2="130" stroke="#1EE3CF" strokeOpacity="0.3" />
                <polygon
                  points={
                    activeProcessIdx === 0
                      ? '70,112 180,34 290,112'
                      : activeProcessIdx === 1
                      ? '86,36 274,36 296,114 64,114'
                      : '54,50 306,50 306,102 54,102'
                  }
                  fill="none"
                  stroke="#1EE3CF"
                  strokeWidth="1.5"
                />
                <circle cx="180" cy="75" r={18 + activeProcessIdx * 8} fill="none" stroke="#FF2A85" strokeWidth="1" />
                <text x="28" y="124" fill="#8E95A5" fontSize="9" fontFamily="monospace">
                  {activeStage.toleranceSpec}
                </text>
              </svg>
            </div>

            <div className="relative z-10 grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-2">
              {activeStage.deliverables.map((item) => (
                <div
                  key={item}
                  className="p-2.5 border border-[var(--border)] bg-[var(--bg)]/70 text-[11px] font-mono text-[var(--text)]"
                >
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. FEATURED LED INSTALLATIONS */}
      <section
        ref={(el) => {
          sectionRefs.current.installations = el;
        }}
        className="border-b border-[var(--border)] px-6 sm:px-12 py-12 sm:py-16 max-w-7xl mx-auto space-y-8"
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[var(--border)]">
          <div className="space-y-1.5">
            <span className="text-[10px] font-mono uppercase tracking-[0.24em] text-[var(--accent)]">
              FEATURED INSTALLATIONS // 04
            </span>
            <h2 className="text-2xl sm:text-4xl font-bold font-heading tracking-[var(--tracking)]">
              Permanent architectural landmarks &amp; spatial works
            </h2>
          </div>
          <span className="text-[11px] font-mono text-[var(--muted)]">
            Select or hover row to inspect surface specs
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Interactive Project Rows */}
          <div className="lg:col-span-7 divide-y divide-[var(--border)] border-y border-[var(--border)]">
            {SPATIAL_LED_CONFIG.installations.map((proj) => {
              const selected = proj.id === activeInstallation.id;
              return (
                <button
                  key={proj.id}
                  type="button"
                  onMouseEnter={() => setSelectedProjectId(proj.id)}
                  onFocus={() => setSelectedProjectId(proj.id)}
                  onClick={() => {
                    setSelectedProjectId(proj.id);
                    setDossierOpen(true);
                  }}
                  className={`w-full text-left py-4 px-3 flex items-center justify-between gap-4 transition-colors cursor-pointer ${
                    selected ? 'bg-[var(--surface)]' : 'hover:bg-[var(--surface)]/50'
                  }`}
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <span
                      className="text-xs font-mono font-bold"
                      style={{ color: selected ? proj.accentColor : '#8E95A5' }}
                    >
                      {proj.index}
                    </span>
                    <div className="min-w-0">
                      <div className="text-sm sm:text-base font-bold text-[var(--text)] truncate">
                        {proj.title}
                      </div>
                      <div className="text-[11px] font-mono text-[var(--muted)] truncate">
                        {proj.location} · {proj.category}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <span className="text-[10px] font-mono px-2 py-0.5 border border-[var(--border)] text-[var(--text)] hidden sm:inline">
                      {proj.pixelPitch}
                    </span>
                    <ArrowRight
                      className="w-4 h-4 transition-transform"
                      style={{
                        color: selected ? proj.accentColor : '#8E95A5',
                        transform: selected ? 'translateX(3px)' : 'none',
                      }}
                    />
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Installation Spec & Spatial Canvas */}
          <div className="lg:col-span-5 border border-[var(--border)] bg-[var(--surface)] p-5 space-y-4">
            <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.2em]">
              <span style={{ color: activeInstallation.accentColor }}>
                {activeInstallation.index} // {activeInstallation.year}
              </span>
              <span className="text-[var(--muted)]">{activeInstallation.location}</span>
            </div>

            <div className="border border-[var(--border)] bg-[var(--bg)] overflow-hidden">
              <InstallationVisual project={activeInstallation} />
            </div>

            <div className="space-y-2">
              <h3 className="text-lg font-bold text-[var(--text)]">{activeInstallation.title}</h3>
              <p className="text-xs text-[var(--muted)] leading-relaxed">
                {activeInstallation.summary}
              </p>
              <p className="text-[11px] font-mono text-[var(--text)]/80 pt-1 border-t border-[var(--border)]">
                {activeInstallation.spatialNotes}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-2 pt-1 text-[10px] font-mono">
              <div className="p-2 border border-[var(--border)] bg-[var(--bg)]/60">
                <div className="text-[var(--muted)]">SURFACE SCALE</div>
                <div className="text-[var(--text)] font-bold pt-0.5">{activeInstallation.surfaceArea}</div>
              </div>
              <div className="p-2 border border-[var(--border)] bg-[var(--bg)]/60">
                <div className="text-[var(--muted)]">OUTPUT CALIBRATION</div>
                <div className="text-[var(--text)] font-bold pt-0.5">{activeInstallation.luminance}</div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setDossierOpen(true)}
              className="w-full py-2 border border-[var(--accent)]/60 text-[var(--accent)] hover:bg-[var(--accent)] hover:text-[#08090B] font-mono text-[10px] font-bold uppercase tracking-[0.18em] transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              <Maximize2 className="w-3 h-3" />
              <span>Open Installation Dossier</span>
            </button>
          </div>
        </div>
      </section>

      {/* 4. CAPABILITIES & BNY WORKSPACE FILM SECTION */}
      <section
        ref={(el) => {
          sectionRefs.current.capabilities = el;
        }}
        className="border-b border-[var(--border)] px-6 sm:px-12 py-12 sm:py-16 max-w-7xl mx-auto space-y-8"
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {SPATIAL_LED_CONFIG.capabilities.map((cap, idx) => {
            const Icon = idx === 0 ? Layers : idx === 1 ? Cpu : Compass;
            return (
              <div
                key={cap.id}
                className="card p-6 border border-[var(--border)] bg-[var(--surface)] space-y-4"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[var(--accent)]">
                    {cap.code}
                  </span>
                  <Icon className="w-4 h-4 text-[var(--accent)]" />
                </div>
                <h3 className="text-lg font-bold text-[var(--text)]">{cap.title}</h3>
                <p className="text-xs text-[var(--muted)] leading-relaxed">{cap.summary}</p>
                <div className="pt-2 border-t border-[var(--border)] space-y-1">
                  {cap.specs.map((spec) => (
                    <div key={spec} className="text-[11px] font-mono text-[var(--text)]/85">
                      · {spec}
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Atmospheric Brooklyn Navy Yard Workspace Film Panel */}
        <div className="border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8 relative overflow-hidden grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-7 space-y-3 relative z-10">
            <div className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-[0.22em] text-[var(--accent)]">
              <Film className="w-3.5 h-3.5" />
              <span>{SPATIAL_LED_CONFIG.bnyFilm.reelLabel}</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-bold font-heading text-[var(--text)]">
              {SPATIAL_LED_CONFIG.bnyFilm.facility}
            </h3>
            <p className="text-xs sm:text-sm text-[var(--muted)] leading-relaxed max-w-xl">
              {SPATIAL_LED_CONFIG.bnyFilm.summary}
            </p>
            <div className="flex flex-wrap gap-2 pt-2">
              {SPATIAL_LED_CONFIG.bnyFilm.telemetry.map((t) => (
                <span
                  key={t}
                  className="px-2.5 py-1 border border-[var(--border)] bg-[var(--bg)] text-[10px] font-mono text-[var(--text)]"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 h-44 border border-[var(--border)] bg-[var(--bg)] relative overflow-hidden flex items-center justify-center">
            <div
              className="absolute inset-0 opacity-40"
              style={{
                background:
                  'linear-gradient(135deg, rgba(30,227,207,0.18), rgba(255,42,133,0.12), transparent 70%)',
              }}
            />
            <div className="relative z-10 text-center space-y-1.5 font-mono">
              <div className="text-[10px] tracking-[0.25em] text-[var(--accent)]">DARKROOM CALIBRATION</div>
              <div className="text-lg font-bold text-[var(--text)]">BNY BAY 77 // RIG ACTIVE</div>
              <div className="text-[10px] text-[var(--muted)]">SPECTROPHOTOMETER ΔE &lt; 0.8</div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. NARRATIVE CONTACT ENDING (No Bloated Corporate Footer) */}
      <section
        ref={(el) => {
          sectionRefs.current.inquiry = el;
        }}
        className="px-6 sm:px-12 py-14 sm:py-20 max-w-4xl mx-auto space-y-8 relative"
      >
        <div className="space-y-2 text-center">
          <span className="text-[10px] font-mono uppercase tracking-[0.24em] text-[var(--accent)]">
            06 // PROJECT INQUIRY
          </span>
          <h2 className="text-3xl sm:text-5xl font-black font-heading tracking-[var(--tracking)]">
            Bring light into architecture.
          </h2>
          <p className="text-xs sm:text-sm text-[var(--muted)] max-w-lg mx-auto">
            Direct engineering studio inquiry for custom architectural LED surfaces, volumetric sculptures, and spatial media installations.
          </p>
        </div>

        {submitted ? (
          <div className="p-6 border border-[var(--accent)] bg-[var(--surface)] text-center space-y-2">
            <div className="inline-flex items-center gap-2 text-sm font-bold text-[var(--accent)]">
              <Check className="w-4 h-4" />
              <span>Specification inquiry queued cleanly</span>
            </div>
            <p className="text-xs text-[var(--muted)]">
              Thank you, {inquiry.name || 'partner'}. Configure form dispatch endpoint inside <code>spatialLedConfig.ts</code> for live production routing.
            </p>
          </div>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSubmitted(true);
            }}
            className="border border-[var(--border)] bg-[var(--surface)] p-6 space-y-4"
          >
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <label className="block space-y-1.5 text-[11px] font-mono uppercase tracking-wider text-[var(--muted)]">
                <span>Name</span>
                <input
                  type="text"
                  required
                  value={inquiry.name}
                  onChange={(e) => setInquiry({ ...inquiry, name: e.target.value })}
                  placeholder="Alex Rivera"
                  className="w-full px-3 py-2 bg-[var(--bg)] border border-[var(--border)] text-xs text-[var(--text)] focus:outline-none focus:border-[var(--accent)]"
                />
              </label>

              <label className="block space-y-1.5 text-[11px] font-mono uppercase tracking-wider text-[var(--muted)]">
                <span>Organization</span>
                <input
                  type="text"
                  required
                  value={inquiry.organization}
                  onChange={(e) => setInquiry({ ...inquiry, organization: e.target.value })}
                  placeholder="Herzog &amp; Partners"
                  className="w-full px-3 py-2 bg-[var(--bg)] border border-[var(--border)] text-xs text-[var(--text)] focus:outline-none focus:border-[var(--accent)]"
                />
              </label>

              <label className="block space-y-1.5 text-[11px] font-mono uppercase tracking-wider text-[var(--muted)]">
                <span>Email</span>
                <input
                  type="email"
                  required
                  value={inquiry.email}
                  onChange={(e) => setInquiry({ ...inquiry, email: e.target.value })}
                  placeholder="alex@studio.arch"
                  className="w-full px-3 py-2 bg-[var(--bg)] border border-[var(--border)] text-xs text-[var(--text)] focus:outline-none focus:border-[var(--accent)]"
                />
              </label>
            </div>

            <label className="block space-y-1.5 text-[11px] font-mono uppercase tracking-wider text-[var(--muted)]">
              <span>Project Brief</span>
              <textarea
                rows={3}
                required
                value={inquiry.brief}
                onChange={(e) => setInquiry({ ...inquiry, brief: e.target.value })}
                placeholder="Surface dimensions, architectural setting, viewing distance, and target timeline..."
                className="w-full px-3 py-2 bg-[var(--bg)] border border-[var(--border)] text-xs text-[var(--text)] focus:outline-none focus:border-[var(--accent)]"
              />
            </label>

            <div className="flex items-center justify-between pt-2">
              <span className="text-[10px] font-mono text-[var(--muted)]">
                {SPATIAL_LED_CONFIG.brand.studioLocation}
              </span>
              <button
                type="submit"
                className="flex items-center gap-2 px-5 py-2.5 bg-[var(--accent)] text-[#08090B] text-xs font-extrabold uppercase tracking-wider cursor-pointer hover:opacity-90 transition-opacity"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Send Inquiry</span>
              </button>
            </div>
          </form>
        )}
      </section>

      {/* Immersive Spatial Project Dossier Overlay */}
      {dossierOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Installation Dossier: ${activeInstallation.title}`}
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setDossierOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl bg-[var(--bg)] border border-[var(--accent)]/50 text-[var(--text)] overflow-hidden"
          >
            <div className="px-5 py-3 bg-[var(--surface)] border-b border-[var(--border)] flex items-center justify-between font-mono text-xs">
              <span style={{ color: activeInstallation.accentColor }}>
                DOSSIER // {activeInstallation.index}: {activeInstallation.title}
              </span>
              <button
                type="button"
                onClick={() => setDossierOpen(false)}
                aria-label="Close installation dossier"
                className="p-1 text-[var(--muted)] hover:text-[var(--text)] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="border-b border-[var(--border)] bg-black">
              <InstallationVisual project={activeInstallation} />
            </div>
            <div className="p-6 space-y-4 text-xs">
              <p className="text-sm text-[var(--text)] leading-relaxed">{activeInstallation.summary}</p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 font-mono text-[10px]">
                <div className="p-2.5 border border-[var(--border)] bg-[var(--surface)]">
                  <div className="text-[var(--muted)]">LOCATION</div>
                  <div className="font-bold pt-0.5">{activeInstallation.location}</div>
                </div>
                <div className="p-2.5 border border-[var(--border)] bg-[var(--surface)]">
                  <div className="text-[var(--muted)]">PIXEL PITCH</div>
                  <div className="font-bold pt-0.5">{activeInstallation.pixelPitch}</div>
                </div>
                <div className="p-2.5 border border-[var(--border)] bg-[var(--surface)]">
                  <div className="text-[var(--muted)]">SCALE</div>
                  <div className="font-bold pt-0.5">{activeInstallation.surfaceArea}</div>
                </div>
                <div className="p-2.5 border border-[var(--border)] bg-[var(--surface)]">
                  <div className="text-[var(--muted)]">LUMINANCE</div>
                  <div className="font-bold pt-0.5">{activeInstallation.luminance}</div>
                </div>
              </div>
              <p className="font-mono text-[11px] text-[var(--muted)] border-t border-[var(--border)] pt-3">
                ENGINEERING APPROACH: {activeInstallation.spatialNotes}
              </p>
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => {
                    const idx = SPATIAL_LED_CONFIG.installations.findIndex(
                      (i) => i.id === activeInstallation.id
                    );
                    const next =
                      SPATIAL_LED_CONFIG.installations[
                        (idx + 1) % SPATIAL_LED_CONFIG.installations.length
                      ];
                    setSelectedProjectId(next.id);
                  }}
                  className="px-4 py-2 border border-[var(--accent)] text-[var(--accent)] font-mono text-[11px] uppercase tracking-wider hover:bg-[var(--accent)] hover:text-[#08090B] transition-colors cursor-pointer"
                >
                  Next Installation &rarr;
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
