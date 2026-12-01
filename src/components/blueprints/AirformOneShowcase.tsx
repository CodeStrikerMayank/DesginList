import React, { useEffect, useState } from 'react';
import { AIRFORM_SITE_CONFIG } from '@/data/airformConfig';
import {
  Check,
  Droplets,
  EyeOff,
  Layers,
  Minus,
  Plus,
  Send,
  Wind,
} from 'lucide-react';

interface AirformOneShowcaseProps {
  compact?: boolean;
}

/** Procedural architectural monobloc pump visualization responding cleanly to pointer & cutaway offset. */
function AirformUnitGraphic({
  explodeLevel,
  pointerX,
  pointerY,
  reducedMotion,
}: {
  explodeLevel: number;
  pointerX: number;
  pointerY: number;
  reducedMotion: boolean;
}) {
  const tx = reducedMotion ? 0 : pointerX * 8;
  const ty = reducedMotion ? 0 : pointerY * 5;
  const layerGap = explodeLevel * 9;

  return (
    <svg
      viewBox="0 0 420 260"
      className="w-full h-56 sm:h-64 block select-none"
      role="img"
      aria-label="Illustrative procedural Airform One architectural enclosure"
    >
      <defs>
        <linearGradient id="afAlu" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F8F9FA" />
          <stop offset="55%" stopColor="#E4E7EB" />
          <stop offset="100%" stopColor="#CBD2D9" />
        </linearGradient>
        <linearGradient id="afShadow" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#18191B" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#18191B" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Subtle architectural plinth line */}
      <line x1="28" y1="224" x2="392" y2="224" stroke="#D8DADD" strokeWidth="1" />
      <ellipse cx="210" cy="224" rx="126" ry="12" fill="url(#afShadow)" />

      {/* Back Hydronic & Exchanger Layer (slides left with cutaway) */}
      <g
        transform={`translate(${tx - layerGap * 0.8}, ${ty})`}
        style={{ transition: reducedMotion ? 'none' : 'transform 320ms cubic-bezier(0.22,1,0.36,1)' }}
      >
        <rect x="115" y="42" width="160" height="172" rx="3" fill="#2A2D32" stroke="#18191B" strokeWidth="1" />
        {Array.from({ length: 10 }).map((_, idx) => (
          <line
            key={idx}
            x1="126"
            y1={56 + idx * 14}
            x2="264"
            y2={56 + idx * 14}
            stroke="#64676B"
            strokeWidth="1"
          />
        ))}
      </g>

      {/* Mid Axial Impeller Chamber */}
      <g
        transform={`translate(${tx}, ${ty})`}
        style={{ transition: reducedMotion ? 'none' : 'transform 320ms cubic-bezier(0.22,1,0.36,1)' }}
      >
        <rect x="128" y="48" width="150" height="162" rx="3" fill="#3B3F46" stroke="#18191B" strokeWidth="1" />
        <circle cx="203" cy="126" r="46" fill="#18191B" stroke="#64676B" strokeWidth="1.5" />
        <circle cx="203" cy="126" r="14" fill="#CBD2D9" />
      </g>

      {/* Front Architectural Shell (slides right when exploded) */}
      <g
        transform={`translate(${tx + layerGap}, ${ty})`}
        style={{ transition: reducedMotion ? 'none' : 'transform 360ms cubic-bezier(0.22,1,0.36,1)' }}
      >
        <rect x="138" y="54" width="154" height="158" rx="4" fill="url(#afAlu)" stroke="#18191B" strokeWidth="1.2" />
        {/* Precision Vertical Ventilation Louvers */}
        {Array.from({ length: 11 }).map((_, idx) => (
          <line
            key={idx}
            x1={154 + idx * 6}
            y1="72"
            x2={154 + idx * 6}
            y2="196"
            stroke="#18191B"
            strokeOpacity="0.22"
            strokeWidth="2"
          />
        ))}
        {/* Corner emblem badge */}
        <text x="234" y="84" fill="#18191B" fontSize="8" fontFamily="monospace" letterSpacing="1.6">
          AIRFORM 01
        </text>
        <circle cx="268" cy="192" r="2.5" fill="#16A34A" />
      </g>

      <text x="34" y="246" fill="#64676B" fontSize="9" fontFamily="monospace">
        ILLUSTRATIVE ARCHITECTURAL MODEL · CUTAWAY STEP 0{explodeLevel + 1}/05
      </text>
    </svg>
  );
}

export const AirformOneShowcase: React.FC<AirformOneShowcaseProps> = ({ compact = false }) => {
  const [mode, setMode] = useState<'residential' | 'multihome'>('residential');
  const [lang, setLang] = useState<'EN' | 'DE'>('EN');
  const [cutawayStep, setCutawayStep] = useState(0);
  const [flowActive, setFlowActive] = useState(true);
  const [targetTempC, setTargetTempC] = useState(21.5);
  const [controllerMode, setControllerMode] = useState<'Heating' | 'Eco' | 'DHW'>('Heating');
  const [selectedFinishId, setSelectedFinishId] = useState(AIRFORM_SITE_CONFIG.materials[0].id);
  const [pointer, setPointer] = useState({ x: 0, y: 0 });
  const [reducedMotion, setReducedMotion] = useState(false);

  // Inquiry state
  const [inquirySent, setInquirySent] = useState(false);
  const [inquiryEmail, setInquiryEmail] = useState('');
  const [inquiryName, setInquiryName] = useState('');
  const [inquiryError, setInquiryError] = useState('');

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
        <div className="flex items-center justify-between border-b border-[var(--border)] pb-2">
          <span className="font-bold tracking-widest text-[10px]">AIRFORM ONE</span>
          <span className="text-[9px] font-mono text-[var(--muted)]">SWISS HYDRONIC</span>
        </div>
        <div className="p-3 bg-[var(--surface)] border border-[var(--border)] flex items-center justify-between">
          <div>
            <div className="text-[9px] font-mono text-[var(--muted)]">CUTAWAY</div>
            <div className="font-bold text-xs">Architectural Monobloc</div>
          </div>
          <span className="px-2 py-1 bg-[#121315] text-white font-mono text-[10px]">21.5°C</span>
        </div>
      </div>
    );
  }

  const activeLayer = AIRFORM_SITE_CONFIG.cutawayLayers[cutawayStep];
  const activeModeData = AIRFORM_SITE_CONFIG.modes[mode];
  const activeMaterial =
    AIRFORM_SITE_CONFIG.materials.find((m) => m.id === selectedFinishId) ??
    AIRFORM_SITE_CONFIG.materials[0];

  const handleInquiry = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inquiryName.trim() || !inquiryEmail.includes('@')) {
      setInquiryError('Please provide a valid contact name and email address.');
      return;
    }
    setInquiryError('');
    setInquirySent(true);
  };

  return (
    <div
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / Math.max(rect.width, 1) - 0.5) * 2;
        const y = ((e.clientY - rect.top) / Math.max(rect.height, 1) - 0.5) * 2;
        setPointer({ x, y });
      }}
      className="w-full bg-[var(--bg)] text-[var(--text)] font-body border-t border-[var(--border)]"
    >
      {/* A. Minimal Sticky Header */}
      <header className="sticky top-0 z-20 px-5 sm:px-10 py-3.5 bg-[var(--bg)]/92 backdrop-blur-md border-b border-[var(--border)] flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-4">
          <span className="text-xs font-extrabold tracking-[0.22em]">{AIRFORM_SITE_CONFIG.brand.name}</span>
          <span className="text-[11px] text-[var(--muted)] hidden md:inline">
            {lang === 'EN' ? 'Architectural Climate System' : 'Architektonisches Wärmepumpensystem'}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex border border-[var(--border)] bg-[var(--surface)] p-0.5 text-[11px]">
            <button
              type="button"
              onClick={() => setMode('residential')}
              className={`px-2.5 py-1 transition-colors cursor-pointer ${
                mode === 'residential' ? 'bg-[var(--text)] text-[var(--bg)] font-semibold' : 'text-[var(--muted)]'
              }`}
            >
              {lang === 'EN' ? 'Residential' : 'Eigenheim'}
            </button>
            <button
              type="button"
              onClick={() => setMode('multihome')}
              className={`px-2.5 py-1 transition-colors cursor-pointer ${
                mode === 'multihome' ? 'bg-[var(--text)] text-[var(--bg)] font-semibold' : 'text-[var(--muted)]'
              }`}
            >
              {lang === 'EN' ? 'Multihome' : 'Mehrfamilienhaus'}
            </button>
          </div>

          <button
            type="button"
            onClick={() => setLang((l) => (l === 'EN' ? 'DE' : 'EN'))}
            className="px-2.5 py-1.5 border border-[var(--border)] font-mono text-[10px] hover:bg-[var(--surface)] cursor-pointer"
          >
            {lang}
          </button>

          <button
            type="button"
            onClick={() => setReducedMotion((v) => !v)}
            className="px-2.5 py-1.5 border border-[var(--border)] font-mono text-[10px] flex items-center gap-1 cursor-pointer"
          >
            <EyeOff className="w-3 h-3" />
            <span>{reducedMotion ? 'Static' : 'Fluid'}</span>
          </button>
        </div>
      </header>

      {/* B. Hero — The Product as Architecture */}
      <section className="px-6 sm:px-12 py-12 sm:py-16 bg-gradient-to-b from-[var(--bg)] to-[var(--surface)] border-b border-[var(--border)]">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 space-y-5">
            <span className="text-[10px] font-mono uppercase tracking-[0.22em] text-[var(--muted)]">
              {activeModeData.label} · ARCHITECTURE SERIES 01
            </span>
            <h1 className="text-4xl sm:text-6xl font-black font-heading tracking-[var(--tracking)] leading-[0.96]">
              {lang === 'EN' ? 'Thermal precision shaped for modern facades.' : 'Präzise Wärmeform für moderne Architektur.'}
            </h1>
            <p className="text-sm sm:text-base text-[var(--muted)] max-w-lg leading-relaxed">
              {activeModeData.tagline}
            </p>
            <div className="p-3 border border-[var(--border)] bg-[var(--bg)] text-[11px] font-mono text-[var(--muted)] space-y-1">
              <div className="font-semibold text-[var(--text)]">{activeModeData.moduleCount}</div>
              <div>{activeModeData.footNote}</div>
            </div>
          </div>

          <div
            className="lg:col-span-6 card p-5 border border-[var(--border)] bg-[var(--bg)]"
          >
            <AirformUnitGraphic
              explodeLevel={cutawayStep}
              pointerX={pointer.x}
              pointerY={pointer.y}
              reducedMotion={reducedMotion}
            />
          </div>
        </div>
      </section>

      {/* C. Product Story — One System, Two Parts & D. Exploded Engineering Cutaway */}
      <section className="px-6 sm:px-12 py-12 border-b border-[var(--border)] max-w-6xl mx-auto space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[var(--border)] pb-4">
          <div>
            <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[var(--muted)]">
              INTERNAL ARCHITECTURE // ILLUSTRATIVE EXPLODED VIEW
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold font-heading mt-1">
              {lang === 'EN' ? 'Five layered structural assemblies' : 'Fünf präzise Baugruppen'}
            </h2>
          </div>
          <span className="text-[11px] font-mono text-[var(--muted)]">
            {activeLayer.illustrativeNote}
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-5 space-y-2">
            {AIRFORM_SITE_CONFIG.cutawayLayers.map((layer, idx) => {
              const selected = idx === cutawayStep;
              return (
                <button
                  key={layer.id}
                  type="button"
                  onClick={() => setCutawayStep(idx)}
                  className={`w-full text-left p-3.5 border transition-colors cursor-pointer ${
                    selected
                      ? 'border-[var(--text)] bg-[var(--surface)]'
                      : 'border-[var(--border)] bg-[var(--bg)] hover:bg-[var(--surface)]/60'
                  }`}
                >
                  <div className="flex items-center justify-between font-mono text-[10px] text-[var(--muted)]">
                    <span>LAYER {layer.step}</span>
                    <span>{layer.material}</span>
                  </div>
                  <div className="font-bold text-sm mt-1">{layer.name}</div>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-7 p-6 border border-[var(--border)] bg-[var(--surface)] space-y-5">
            <div className="flex items-center justify-between font-mono text-xs border-b border-[var(--border)] pb-3">
              <span className="flex items-center gap-2 font-bold">
                <Layers className="w-4 h-4" />
                <span>{activeLayer.name}</span>
              </span>
              <span className="text-[var(--muted)]">STEP {activeLayer.step}</span>
            </div>
            <p className="text-sm text-[var(--text)] leading-relaxed">{activeLayer.summary}</p>
            <div className="space-y-2">
              <div className="flex items-center justify-between text-[11px] font-mono text-[var(--muted)]">
                <span>Manual Cutaway Scrubber</span>
                <span>Separation: {activeLayer.offsetPx} mm (Visual)</span>
              </div>
              <input
                type="range"
                min={0}
                max={AIRFORM_SITE_CONFIG.cutawayLayers.length - 1}
                value={cutawayStep}
                onChange={(e) => setCutawayStep(Number(e.target.value))}
                aria-label="Inspect internal cutaway layer"
                className="w-full accent-[#18191B] cursor-pointer"
              />
            </div>

            {/* E. Restrained Hydronic Water Flow Diagram */}
            <div className="p-4 border border-[var(--border)] bg-[var(--bg)] space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs font-semibold">
                  <Droplets className="w-4 h-4 text-[#0284C7]" />
                  <span>Sealed Hydronic Thermal Circuit</span>
                </div>
                <button
                  type="button"
                  onClick={() => setFlowActive((f) => !f)}
                  className="px-2.5 py-1 border border-[var(--border)] font-mono text-[10px] cursor-pointer"
                >
                  {flowActive ? 'Loop Active' : 'Paused'}
                </button>
              </div>
              <div className="grid grid-cols-3 gap-2 text-[10px] font-mono text-center">
                <div className="p-2 border border-[var(--border)] bg-[var(--surface)]">Outdoor Absorber</div>
                <div className="p-2 border border-[#0284C7]/40 bg-[#0284C7]/5 text-[#0369A1]">
                  {flowActive && !reducedMotion ? 'Flow -> Supply' : 'Supply Conduit'}
                </div>
                <div className="p-2 border border-[var(--border)] bg-[var(--surface)]">Indoor Manifold</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* F. Smart Control — High-Contrast Dark Charcoal Section (#121315) */}
      <section className="px-6 sm:px-12 py-12 bg-[#121315] text-[#F4F5F7] border-b border-white/10">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-6 space-y-4">
            <span className="text-[10px] font-mono uppercase tracking-[0.22em] text-white/50">
              WALL INTERFACE // INTERACTIVE DEMO CONTROLLER
            </span>
            <h2 className="text-2xl sm:text-4xl font-bold font-heading">
              Tactile room intelligence without app clutter.
            </h2>
            <p className="text-xs sm:text-sm text-white/65 leading-relaxed">
              Adjust the physical dial simulation to preview state transitions between comfort heating, Eco modulation, and domestic hot water priority. (UI demonstration only.)
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              {(['Heating', 'Eco', 'DHW'] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setControllerMode(m)}
                  className={`px-3 py-1.5 font-mono text-[11px] border transition-colors cursor-pointer ${
                    controllerMode === m
                      ? 'bg-white text-[#121315] border-white font-bold'
                      : 'border-white/20 text-white/70 hover:text-white'
                  }`}
                >
                  {m}
                </button>
              ))}
            </div>
          </div>

          <div className="md:col-span-6 flex justify-center">
            <div
              className="w-64 h-64 card rounded-full border border-white/20 bg-[#1B1D21] p-6 flex flex-col items-center justify-between shadow-2xl"
            >
              <span className="font-mono text-[10px] tracking-widest text-white/50 uppercase">
                MODE: {controllerMode}
              </span>
              <div className="text-center">
                <div className="text-4xl font-bold font-heading tabular-nums">
                  {targetTempC.toFixed(1)}°C
                </div>
                <div className="font-mono text-[10px] text-white/45 mt-1">
                  AMBIENT: 20.0°C · TARGET
                </div>
              </div>
              <div className="flex items-center gap-4">
                <button
                  type="button"
                  aria-label="Decrease target temperature"
                  onClick={() => setTargetTempC((t) => Math.max(16, Number((t - 0.5).toFixed(1))))}
                  className="w-9 h-9 rounded-full border border-white/25 flex items-center justify-center hover:bg-white hover:text-[#121315] cursor-pointer transition-colors"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  aria-label="Increase target temperature"
                  onClick={() => setTargetTempC((t) => Math.min(28, Number((t + 0.5).toFixed(1))))}
                  className="w-9 h-9 rounded-full border border-white/25 flex items-center justify-center hover:bg-white hover:text-[#121315] cursor-pointer transition-colors"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* G. Materials, H/I. Editable Specifications & J. Inquiry */}
      <section className="px-6 sm:px-12 py-12 max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7 space-y-6">
          <div className="space-y-3">
            <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[var(--muted)]">
              MATERIALS &amp; TECHNICAL SCHEDULE
            </span>
            <div className="flex flex-wrap gap-2">
              {AIRFORM_SITE_CONFIG.materials.map((mat) => (
                <button
                  key={mat.id}
                  type="button"
                  onClick={() => setSelectedFinishId(mat.id)}
                  className={`px-3 py-2 border text-left text-xs flex items-center gap-2.5 cursor-pointer ${
                    selectedFinishId === mat.id ? 'border-[var(--text)] bg-[var(--surface)] font-semibold' : 'border-[var(--border)]'
                  }`}
                >
                  <span className="w-4 h-4 border border-black/20 shrink-0" style={{ backgroundColor: mat.hexPreview }} />
                  <span>{mat.name}</span>
                </button>
              ))}
            </div>
            <p className="text-xs text-[var(--muted)]">
              <strong>{activeMaterial.finish}:</strong> {activeMaterial.detail}
            </p>
          </div>

          <div className="border-t border-[var(--border)]">
            {AIRFORM_SITE_CONFIG.specifications.map((row) => (
              <div key={row.parameter} className="py-2.5 border-b border-[var(--border)] flex flex-wrap justify-between gap-2 text-xs">
                <span className="text-[var(--muted)] font-mono">{row.category} · {row.parameter}</span>
                <span className="font-mono font-semibold">{row.placeholderValue}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 p-6 border border-[var(--border)] bg-[var(--surface)] space-y-4">
          <div className="flex items-center gap-2 text-xs font-mono uppercase text-[var(--muted)]">
            <Wind className="w-3.5 h-3.5" />
            <span>ARCHITECTURAL INQUIRY</span>
          </div>
          <h3 className="text-xl font-bold font-heading">Reserve Specification Packet</h3>
          {inquirySent ? (
            <div className="py-6 text-center space-y-2">
              <Check className="w-6 h-6 mx-auto text-emerald-600" />
              <p className="text-xs font-semibold">Demo inquiry prepared locally for {inquiryName}.</p>
              <button
                type="button"
                onClick={() => setInquirySent(false)}
                className="text-[11px] font-mono underline cursor-pointer"
              >
                Edit request
              </button>
            </div>
          ) : (
            <form onSubmit={handleInquiry} className="space-y-3">
              <input
                type="text"
                placeholder="Architect / Homeowner Name"
                value={inquiryName}
                onChange={(e) => setInquiryName(e.target.value)}
                className="w-full px-3 py-2 border border-[var(--border)] bg-[var(--bg)] text-xs outline-none"
              />
              <input
                type="email"
                placeholder="Studio or Project Email"
                value={inquiryEmail}
                onChange={(e) => setInquiryEmail(e.target.value)}
                className="w-full px-3 py-2 border border-[var(--border)] bg-[var(--bg)] text-xs outline-none"
              />
              {inquiryError && <p className="text-[11px] text-red-600">{inquiryError}</p>}
              <button
                type="submit"
                className="w-full py-2.5 bg-[var(--text)] text-[var(--bg)] text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Request Architectural Specs</span>
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
};
