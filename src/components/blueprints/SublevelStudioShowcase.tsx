import React, { useEffect, useRef, useState } from 'react';
import {
  SUBLEVEL_SITE_CONFIG,
  SublevelProject,
} from '@/data/sublevelConfig';
import {
  ArrowRight,
  Check,
  Command,
  EyeOff,
  Maximize2,
  Terminal,
  X,
} from 'lucide-react';

interface SublevelStudioShowcaseProps {
  compact?: boolean;
}

/** Tactile monochrome wireframe 3D prism rendered on HTML5 canvas with pointer & reduced-motion awareness. */
function SublevelArtifactCanvas({
  pointer,
  reducedMotion,
}: {
  pointer: { x: number; y: number };
  reducedMotion: boolean;
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerRef = useRef(pointer);
  pointerRef.current = pointer;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let raf = 0;
    let angleY = 0.55;
    let angleX = 0.35;

    // Cube + inner diamond vertices & edge pairs for monochrome CAD sculpture
    const vertices: [number, number, number][] = [
      [-1, -1, -1],
      [1, -1, -1],
      [1, 1, -1],
      [-1, 1, -1],
      [-1, -1, 1],
      [1, -1, 1],
      [1, 1, 1],
      [-1, 1, 1],
      [0, -1.42, 0],
      [0, 1.42, 0],
      [-1.42, 0, 0],
      [1.42, 0, 0],
    ];
    const edges: [number, number][] = [
      [0, 1], [1, 2], [2, 3], [3, 0],
      [4, 5], [5, 6], [6, 7], [7, 4],
      [0, 4], [1, 5], [2, 6], [3, 7],
      [8, 10], [8, 11], [9, 10], [9, 11],
      [10, 4], [11, 5], [10, 0], [11, 1],
    ];

    const renderFrame = (time: number) => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = canvas.clientWidth || 320;
      const height = canvas.clientHeight || 260;
      if (canvas.width !== Math.floor(width * dpr) || canvas.height !== Math.floor(height * dpr)) {
        canvas.width = Math.floor(width * dpr);
        canvas.height = Math.floor(height * dpr);
      }

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, width, height);

      if (!reducedMotion) {
        angleY = 0.55 + time * 0.00035 + pointerRef.current.x * 0.5;
        angleX = 0.35 + pointerRef.current.y * 0.35;
      }

      const cosY = Math.cos(angleY);
      const sinY = Math.sin(angleY);
      const cosX = Math.cos(angleX);
      const sinX = Math.sin(angleX);
      const scale = Math.min(width, height) * 0.25;

      const projected = vertices.map(([vx, vy, vz]) => {
        const x1 = vx * cosY - vz * sinY;
        const z1 = vx * sinY + vz * cosY;
        const y2 = vy * cosX - z1 * sinX;
        const z2 = vy * sinX + z1 * cosX;
        const persp = 3.2 / (3.2 + z2 * 0.55);
        return {
          x: width * 0.5 + x1 * scale * persp,
          y: height * 0.5 + y2 * scale * persp,
          z: z2,
        };
      });

      // Subtle drafting crosshair
      ctx.strokeStyle = 'rgba(10,10,10,0.14)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(width * 0.5, 12);
      ctx.lineTo(width * 0.5, height - 12);
      ctx.moveTo(12, height * 0.5);
      ctx.lineTo(width - 12, height * 0.5);
      ctx.stroke();

      // Wireframe sculpture
      ctx.strokeStyle = '#0A0A0A';
      ctx.lineWidth = 1.15;
      for (const [a, b] of edges) {
        const p1 = projected[a];
        const p2 = projected[b];
        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.stroke();
      }

      // Vertex micro-markers
      ctx.fillStyle = '#0A0A0A';
      for (const p of projected) {
        ctx.fillRect(p.x - 1.5, p.y - 1.5, 3, 3);
      }

      ctx.restore();
    };

    if (reducedMotion) {
      renderFrame(0);
      return;
    }

    const tick = (t: number) => {
      renderFrame(t);
      raf = window.requestAnimationFrame(tick);
    };
    raf = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(raf);
  }, [reducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-label="Monochrome interactive wireframe sculpture"
      className="w-full h-56 sm:h-64 block"
    />
  );
}

/** Abstract editorial pattern preview inside asymmetric OS project frames (zero random placeholder URLs). */
function SublevelProjectThumbnail({ pattern }: { pattern: SublevelProject['visualPattern'] }) {
  if (pattern === 'signal-bars') {
    return (
      <div className="w-full h-36 bg-[#0A0A0A] p-4 flex items-end gap-1.5 border-b border-[var(--border)]">
        {[24, 52, 38, 78, 60, 92, 46, 70, 84, 34, 66, 54].map((h, idx) => (
          <div
            key={idx}
            className="flex-1 bg-[#F5F5F3]/90 transition-all duration-300 group-hover:bg-white"
            style={{ height: `${h}%` }}
          />
        ))}
      </div>
    );
  }
  if (pattern === 'grid-monolith') {
    return (
      <div className="w-full h-36 bg-[#EBEBE7] p-4 grid grid-cols-4 grid-rows-3 gap-1 border-b border-[var(--border)]">
        <div className="col-span-2 row-span-3 bg-[#0A0A0A] flex items-end p-2 text-[9px] font-mono text-[#F5F5F3]">
          GRID // 04
        </div>
        <div className="col-span-2 bg-white border border-[#0A0A0A]/30" />
        <div className="bg-[#0A0A0A]/25" />
        <div className="bg-white border border-[#0A0A0A]/30" />
        <div className="col-span-2 bg-[#282828]" />
      </div>
    );
  }
  if (pattern === 'cad-frame') {
    return (
      <div className="w-full h-36 bg-[#FFFFFF] relative overflow-hidden flex items-center justify-center border-b border-[var(--border)]">
        <div className="w-20 h-20 border border-[#0A0A0A] rotate-12 flex items-center justify-center">
          <div className="w-11 h-11 border border-[#0A0A0A] -rotate-12" />
        </div>
        <span className="absolute bottom-2 right-2 text-[9px] font-mono text-[#555555]">
          ORTHO // Z-LOCK
        </span>
      </div>
    );
  }
  return (
    <div
      className="w-full h-36 border-b border-[var(--border)] relative"
      style={{
        backgroundImage: 'radial-gradient(#0A0A0A 1px, transparent 1px)',
        backgroundSize: '8px 8px',
        backgroundColor: '#F5F5F3',
      }}
    >
      <div className="absolute inset-4 bg-[#0A0A0A] text-[#F5F5F3] p-3 flex flex-col justify-between">
        <span className="text-[9px] font-mono tracking-widest">BAYER // 4x4</span>
        <span className="text-xs font-bold tracking-tight">HALFTONE DENSITY</span>
      </div>
    </div>
  );
}

export const SublevelStudioShowcase: React.FC<SublevelStudioShowcaseProps> = ({ compact = false }) => {
  const [bootDone, setBootDone] = useState(true);
  const [activeNav, setActiveNav] = useState<(typeof SUBLEVEL_SITE_CONFIG.navigation)[number]['id']>('work');
  const [selectedProject, setSelectedProject] = useState<SublevelProject | null>(null);
  const [openCapId, setOpenCapId] = useState<string>(SUBLEVEL_SITE_CONFIG.capabilities[0].id);
  const [pointer, setPointer] = useState({ x: 0, y: 0 });
  const [reducedMotion, setReducedMotion] = useState(false);

  // Interactive Lab state
  const [ditherStep, setDitherStep] = useState<4 | 8 | 12>(8);
  const [trackingTight, setTrackingTight] = useState(true);

  // Contact terminal state
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    projectType: 'Flagship Interactive Site',
    budget: '$40k – $80k',
    message: '',
  });
  const [formState, setFormState] = useState<'idle' | 'submitting' | 'sent' | 'error'>('idle');
  const [formError, setFormError] = useState('');

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener?.('change', onChange);
    return () => mq.removeEventListener?.('change', onChange);
  }, []);

  if (compact) {
    return (
      <div className="p-4 space-y-3 text-xs bg-[var(--bg)] text-[var(--text)] font-body h-full overflow-hidden select-none">
        <div className="flex items-center justify-between border-b border-[var(--border)] pb-2 font-mono text-[10px]">
          <span className="px-1.5 py-0.5 bg-[var(--text)] text-[var(--bg)] font-bold">SUBLEVEL_OS</span>
          <span className="text-[var(--muted)]">MONOCHROME // v4.2</span>
        </div>
        <div className="grid grid-cols-12 gap-2">
          <div className="col-span-7 border border-[var(--border)] bg-[var(--surface)] p-2.5">
            <p className="font-mono text-[9px] text-[var(--muted)]">PRJ_01</p>
            <p className="font-bold text-xs tracking-tight mt-0.5">KRONO ARCHIVE</p>
          </div>
          <div className="col-span-5 border border-[var(--border)] bg-[var(--text)] text-[var(--bg)] p-2.5 flex flex-col justify-between">
            <span className="font-mono text-[9px] opacity-70">SYS</span>
            <span className="font-mono text-[10px] font-bold">04. ACTIVE</span>
          </div>
        </div>
      </div>
    );
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactForm.name.trim() || !contactForm.email.includes('@') || !contactForm.message.trim()) {
      setFormError('REQUIRED: Valid name, email address, and project transmission brief.');
      setFormState('error');
      return;
    }
    setFormError('');
    setFormState('submitting');
    setTimeout(() => setFormState('sent'), 160);
  };

  const activeProjectIdx = selectedProject
    ? SUBLEVEL_SITE_CONFIG.projects.findIndex((p) => p.id === selectedProject.id)
    : -1;

  return (
    <div
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / Math.max(rect.width, 1) - 0.5) * 2;
        const y = ((e.clientY - rect.top) / Math.max(rect.height, 1) - 0.5) * 2;
        setPointer({ x: Number(x.toFixed(2)), y: Number(y.toFixed(2)) });
      }}
      className="w-full bg-[var(--bg)] text-[var(--text)] font-body border-t border-[var(--border)] relative"
    >
      {/* A. Top System Status Bar */}
      <header className="sticky top-0 z-20 px-4 sm:px-6 py-2.5 bg-[var(--bg)]/95 backdrop-blur-sm border-b border-[var(--border)] flex flex-wrap items-center justify-between gap-3 font-mono text-[11px]">
        <div className="flex items-center gap-3">
          <span className="px-2 py-0.5 bg-[var(--text)] text-[var(--bg)] font-bold tracking-wider">
            {SUBLEVEL_SITE_CONFIG.brand.name}
          </span>
          <span className="text-[var(--muted)] hidden sm:inline">{SUBLEVEL_SITE_CONFIG.brand.systemTag}</span>
        </div>

        <div className="flex items-center gap-4 text-[10px] text-[var(--muted)]">
          <span>
            CURSOR [{pointer.x >= 0 ? `+${pointer.x}` : pointer.x}, {pointer.y >= 0 ? `+${pointer.y}` : pointer.y}]
          </span>
          <button
            type="button"
            onClick={() => setBootDone((v) => !v)}
            className="px-2 py-0.5 border border-[var(--border)] text-[var(--text)] hover:bg-[var(--text)] hover:text-[var(--bg)] transition-colors cursor-pointer"
          >
            {bootDone ? 'Replay Init' : 'Skip Init'}
          </button>
          <button
            type="button"
            onClick={() => setReducedMotion((v) => !v)}
            className="flex items-center gap-1 px-2 py-0.5 border border-[var(--border)] text-[var(--text)] cursor-pointer"
          >
            <EyeOff className="w-3 h-3" />
            <span>{reducedMotion ? 'Static' : '60fps'}</span>
          </button>
        </div>
      </header>

      {/* Optional compact system initialization banner */}
      {!bootDone && (
        <div className="px-6 py-4 bg-[#0A0A0A] text-[#F5F5F3] border-b border-[var(--border)] font-mono text-xs flex flex-wrap items-center justify-between gap-3">
          <div className="space-y-1">
            {SUBLEVEL_SITE_CONFIG.bootSequence.map((line) => (
              <div key={line} className="text-[11px] opacity-85">
                &gt; {line}
              </div>
            ))}
          </div>
          <button
            type="button"
            onClick={() => setBootDone(true)}
            className="px-3 py-1.5 bg-[#F5F5F3] text-[#0A0A0A] font-bold text-[11px] uppercase tracking-wider cursor-pointer"
          >
            Enter Desktop [Esc]
          </button>
        </div>
      )}

      {/* B. Desktop Hero — Digital Environment */}
      <section className="p-6 sm:p-10 border-b border-[var(--border)] grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        <div className="lg:col-span-7 space-y-5">
          <div className="inline-flex items-center gap-2 px-2.5 py-1 border border-[var(--border)] bg-[var(--surface)] font-mono text-[10px] uppercase tracking-widest">
            <span className="w-1.5 h-1.5 bg-[var(--text)]" />
            <span>{SUBLEVEL_SITE_CONFIG.brand.location}</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black font-heading tracking-[var(--tracking)] leading-[0.98]">
            Tactile computing &amp; brutalist systems for flagship software.
          </h1>

          <p className="text-sm sm:text-base text-[var(--muted)] max-w-xl leading-relaxed">
            {SUBLEVEL_SITE_CONFIG.brand.tagline}
          </p>

          {/* C. Tactile Utility Dock */}
          <nav
            aria-label="Sublevel Dock"
            className="inline-flex flex-wrap items-center gap-1 p-1.5 border border-[var(--border)] bg-[var(--surface)]"
          >
            <Command className="w-3.5 h-3.5 mx-1.5 text-[var(--muted)]" />
            {SUBLEVEL_SITE_CONFIG.navigation.map((item) => {
              const active = activeNav === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveNav(item.id)}
                  className={`px-3 py-1.5 font-mono text-[11px] transition-transform active:translate-y-0.5 cursor-pointer ${
                    active
                      ? 'bg-[var(--text)] text-[var(--bg)] font-bold'
                      : 'text-[var(--text)] hover:bg-[var(--surface2)]'
                  }`}
                >
                  [{item.key}] {item.label}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="lg:col-span-5 border border-[var(--border)] bg-[var(--surface)] p-4">
          <div className="flex items-center justify-between border-b border-[var(--border)] pb-2 mb-2 font-mono text-[10px] text-[var(--muted)]">
            <span>OBJ // ICOSAHEDRON RIG</span>
            <span>CANVAS WIREFRAME</span>
          </div>
          <SublevelArtifactCanvas pointer={pointer} reducedMotion={reducedMotion} />
        </div>
      </section>

      {/* D. Asymmetric Modular Project Workspace Grid */}
      <section className="p-6 sm:p-10 border-b border-[var(--border)] space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[var(--border)] pb-3">
          <div>
            <span className="font-mono text-[10px] uppercase tracking-widest text-[var(--muted)]">
              01 // MODULAR WORKSPACE
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold font-heading tracking-tight">Selected Systems</h2>
          </div>
          <span className="font-mono text-[11px] text-[var(--muted)]">
            Click any module to launch expanded project window
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
          {SUBLEVEL_SITE_CONFIG.projects.map((proj) => (
            <button
              key={proj.id}
              type="button"
              onClick={() => setSelectedProject(proj)}
              className={`${proj.spanClass} card group text-left border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--text)] transition-colors flex flex-col justify-between cursor-pointer`}
            >
              <SublevelProjectThumbnail pattern={proj.visualPattern} />
              <div className="p-4 sm:p-5 space-y-2">
                <div className="flex items-center justify-between font-mono text-[10px] text-[var(--muted)]">
                  <span>
                    {proj.number} · {proj.client}
                  </span>
                  <span>{proj.year}</span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-lg font-bold font-heading tracking-tight">{proj.name}</h3>
                  <Maximize2 className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100 shrink-0" />
                </div>
                <p className="text-xs text-[var(--muted)] leading-relaxed">{proj.summary}</p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* E. Capabilities Diagnostic Interface + F. Studio Directory */}
      <section className="p-6 sm:p-10 border-b border-[var(--border)] grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7 space-y-4">
          <span className="font-mono text-[10px] uppercase tracking-widest text-[var(--muted)]">
            02 // DIAGNOSTIC CAPABILITIES
          </span>
          <h2 className="text-2xl font-bold font-heading">Engineering Stack &amp; Practice</h2>

          <div className="border-t border-[var(--border)]">
            {SUBLEVEL_SITE_CONFIG.capabilities.map((cap) => {
              const isOpen = openCapId === cap.id;
              return (
                <div key={cap.id} className="border-b border-[var(--border)]">
                  <button
                    type="button"
                    onClick={() => setOpenCapId(cap.id)}
                    className="w-full py-3.5 flex items-center justify-between gap-3 text-left cursor-pointer hover:bg-[var(--surface)] px-2 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-[10px] px-1.5 py-0.5 border border-[var(--border)]">
                        {cap.code}
                      </span>
                      <span className="font-bold text-sm">{cap.title}</span>
                    </div>
                    <span className="font-mono text-xs text-[var(--muted)]">{isOpen ? '[-]' : '[+]'}</span>
                  </button>
                  {isOpen && (
                    <div className="px-2 pb-4 space-y-2.5 text-xs bg-[var(--surface)]/70 p-3">
                      <p className="text-[var(--text)] leading-relaxed">{cap.summary}</p>
                      <p className="font-mono text-[11px] text-[var(--muted)]">
                        APPROACH: {cap.approach}
                      </p>
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {cap.disciplines.map((d) => (
                          <span key={d} className="px-2 py-0.5 border border-[var(--border)] font-mono text-[10px]">
                            {d}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* F. Curated Studio Directory */}
        <div className="lg:col-span-5 space-y-4">
          <span className="font-mono text-[10px] uppercase tracking-widest text-[var(--muted)]">
            03 // STUDIO DIRECTORY
          </span>
          <h2 className="text-2xl font-bold font-heading">Principal Practice</h2>
          <div className="space-y-3">
            {SUBLEVEL_SITE_CONFIG.team.map((member) => (
              <div
                key={member.id}
                className="card p-4 border border-[var(--border)] bg-[var(--surface)] flex items-start gap-4"
              >
                <div className="w-11 h-11 bg-[var(--text)] text-[var(--bg)] font-mono font-bold text-xs flex items-center justify-center shrink-0">
                  {member.initials}
                </div>
                <div className="space-y-1">
                  <div className="font-mono text-[10px] text-[var(--muted)]">{member.handle}</div>
                  <div className="font-bold text-sm">{member.name}</div>
                  <div className="text-xs font-medium">{member.role}</div>
                  <div className="text-[11px] text-[var(--muted)]">{member.expertise}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* G. Lab / Interactive Playground + H. Contact Terminal */}
      <section className="p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-6 space-y-4">
          <span className="font-mono text-[10px] uppercase tracking-widest text-[var(--muted)]">
            04 // EXPERIMENTAL LAB
          </span>
          <h2 className="text-2xl font-bold font-heading">Interactive Studies</h2>
          <div className="space-y-3">
            {SUBLEVEL_SITE_CONFIG.labExperiments.map((exp) => (
              <div key={exp.id} className="p-4 border border-[var(--border)] bg-[var(--surface)] space-y-2.5">
                <div className="flex items-center justify-between font-mono text-[10px] text-[var(--muted)]">
                  <span>{exp.code}</span>
                  <span>{exp.kind}</span>
                </div>
                <div className="font-bold text-sm">{exp.title}</div>
                <p className="text-xs text-[var(--muted)]">{exp.notes}</p>
                {exp.interactiveMode === 'dither' && (
                  <button
                    type="button"
                    onClick={() => setDitherStep((s) => (s === 4 ? 8 : s === 8 ? 12 : 4))}
                    className="w-full py-3 border border-[var(--border)] font-mono text-[10px] cursor-pointer"
                    style={{
                      backgroundImage: 'radial-gradient(#0A0A0A 1px, transparent 1px)',
                      backgroundSize: `${ditherStep}px ${ditherStep}px`,
                    }}
                  >
                    <span className="px-2 py-0.5 bg-[var(--bg)] border border-[var(--border)]">
                      PITCH: {ditherStep}px (Click to cycle)
                    </span>
                  </button>
                )}
                {exp.interactiveMode === 'kinetic-type' && (
                  <button
                    type="button"
                    onClick={() => setTrackingTight((t) => !t)}
                    className={`w-full py-2.5 border border-[var(--border)] font-heading font-bold text-sm transition-all cursor-pointer ${
                      trackingTight ? 'tracking-[-0.04em]' : 'tracking-[0.2em]'
                    }`}
                  >
                    {trackingTight ? 'COMPRESSED // CLICK TO EXPAND' : 'EXPANDED // CLICK TO COMPRESS'}
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-6 space-y-4">
          <span className="font-mono text-[10px] uppercase tracking-widest text-[var(--muted)]">
            05 // COMMAND DISPATCH
          </span>
          <h2 className="text-2xl font-bold font-heading flex items-center gap-2">
            <Terminal className="w-5 h-5" />
            <span>Initialize Project Inquiry</span>
          </h2>
          <form onSubmit={handleSubmit} className="p-5 border border-[var(--border)] bg-[var(--surface)] space-y-3">
            {formState === 'sent' ? (
              <div className="py-8 text-center space-y-3">
                <Check className="w-6 h-6 mx-auto" />
                <p className="font-mono text-xs font-bold">DISPATCH LOGGED (LOCAL PREVIEW DEMO)</p>
                <p className="text-xs text-[var(--muted)]">
                  No backend endpoint is attached in blueprint preview; wire your API handler in siteConfig.
                </p>
                <button
                  type="button"
                  onClick={() => setFormState('idle')}
                  className="px-3 py-1.5 border border-[var(--border)] font-mono text-[11px] cursor-pointer"
                >
                  New Transmission
                </button>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <label className="block space-y-1">
                    <span className="font-mono text-[10px] uppercase">Name</span>
                    <input
                      type="text"
                      value={contactForm.name}
                      onChange={(e) => setContactForm((p) => ({ ...p, name: e.target.value }))}
                      placeholder="Ada Lovelace"
                      className="w-full px-3 py-2 border border-[var(--border)] bg-[var(--bg)] text-xs outline-none focus:border-[var(--text)]"
                    />
                  </label>
                  <label className="block space-y-1">
                    <span className="font-mono text-[10px] uppercase">Email</span>
                    <input
                      type="email"
                      value={contactForm.email}
                      onChange={(e) => setContactForm((p) => ({ ...p, email: e.target.value }))}
                      placeholder="ada@studio.org"
                      className="w-full px-3 py-2 border border-[var(--border)] bg-[var(--bg)] text-xs outline-none focus:border-[var(--text)]"
                    />
                  </label>
                </div>
                <label className="block space-y-1">
                  <span className="font-mono text-[10px] uppercase">Project Brief</span>
                  <textarea
                    rows={3}
                    value={contactForm.message}
                    onChange={(e) => setContactForm((p) => ({ ...p, message: e.target.value }))}
                    placeholder="Scope, timeline, interactive objectives..."
                    className="w-full px-3 py-2 border border-[var(--border)] bg-[var(--bg)] text-xs outline-none focus:border-[var(--text)]"
                  />
                </label>
                {formState === 'error' && (
                  <p className="font-mono text-[11px] text-red-700">{formError}</p>
                )}
                <button
                  type="submit"
                  className="w-full py-2.5 bg-[var(--text)] text-[var(--bg)] font-mono text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-2 cursor-pointer hover:opacity-90"
                >
                  <span>Execute Transmission</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </>
            )}
          </form>
        </div>
      </section>

      {/* Expanded OS Project Workspace Window Overlay */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Project Workspace: ${selectedProject.name}`}
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setSelectedProject(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl bg-[var(--bg)] text-[var(--text)] border border-[var(--text)] shadow-2xl overflow-hidden"
          >
            <div className="px-4 py-2.5 bg-[var(--text)] text-[var(--bg)] flex items-center justify-between font-mono text-xs">
              <span>
                WINDOW // {selectedProject.number} — {selectedProject.name}
              </span>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project window"
                className="p-1 hover:opacity-75 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <SublevelProjectThumbnail pattern={selectedProject.visualPattern} />
            <div className="p-6 space-y-4 text-xs">
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pb-3 border-b border-[var(--border)] font-mono text-[10px]">
                <div>
                  <div className="text-[var(--muted)]">CLIENT</div>
                  <div className="font-bold">{selectedProject.client}</div>
                </div>
                <div>
                  <div className="text-[var(--muted)]">DISCIPLINE</div>
                  <div className="font-bold">{selectedProject.category}</div>
                </div>
                <div>
                  <div className="text-[var(--muted)]">YEAR</div>
                  <div className="font-bold">{selectedProject.year}</div>
                </div>
              </div>
              <p className="text-sm font-medium leading-relaxed">{selectedProject.objectives}</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                <div>
                  <div className="font-mono text-[10px] text-[var(--muted)] mb-1">CREATIVE DIRECTION</div>
                  <p className="text-[var(--text)]/90 leading-relaxed">{selectedProject.direction}</p>
                </div>
                <div>
                  <div className="font-mono text-[10px] text-[var(--muted)] mb-1">EXECUTION</div>
                  <p className="text-[var(--text)]/90 leading-relaxed">{selectedProject.execution}</p>
                </div>
              </div>
              <div className="flex items-center justify-between pt-3 border-t border-[var(--border)]">
                <div className="flex flex-wrap gap-1.5">
                  {selectedProject.stack.map((tech) => (
                    <span key={tech} className="px-2 py-0.5 border border-[var(--border)] font-mono text-[10px]">
                      {tech}
                    </span>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => {
                    const nextIdx = (activeProjectIdx + 1) % SUBLEVEL_SITE_CONFIG.projects.length;
                    setSelectedProject(SUBLEVEL_SITE_CONFIG.projects[nextIdx]);
                  }}
                  className="px-3 py-1.5 bg-[var(--text)] text-[var(--bg)] font-mono text-[10px] font-bold cursor-pointer shrink-0"
                >
                  Next Module &rarr;
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
