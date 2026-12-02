import React, { useEffect, useState } from 'react';
import { SCROLL_FILM_CONFIG } from '@/data/scrollFilmConfig';
import { ArrowRight, EyeOff, Film, Sparkles } from 'lucide-react';

interface CinematicScrollFilmShowcaseProps {
  compact?: boolean;
}

export const CinematicScrollFilmShowcase: React.FC<CinematicScrollFilmShowcaseProps> = ({
  compact = false,
}) => {
  const [actIndex, setActIndex] = useState(0);
  const [progress, setProgress] = useState(16);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener?.('change', onChange);
    return () => mq.removeEventListener?.('change', onChange);
  }, []);

  const currentAct = SCROLL_FILM_CONFIG.acts[actIndex] ?? SCROLL_FILM_CONFIG.acts[0];

  const handleScrub = (nextPct: number) => {
    setProgress(nextPct);
    const idx = Math.min(
      SCROLL_FILM_CONFIG.acts.length - 1,
      Math.floor((nextPct / 100) * SCROLL_FILM_CONFIG.acts.length)
    );
    setActIndex(idx);
  };

  if (compact) {
    return (
      <div className="p-4 space-y-3 text-xs bg-[var(--bg)] text-[var(--text)] font-body h-full overflow-hidden select-none">
        <div className="flex items-center justify-between border-b border-[var(--border)] pb-2 font-mono text-[10px]">
          <span className="font-bold text-[var(--accent)]">6-ACT SCROLL FILM</span>
          <span className="text-[var(--muted)]">CAMERA Z</span>
        </div>
        <div className="p-3 border border-[var(--border)] bg-[var(--surface)] space-y-1">
          <div className="font-mono text-[9px] text-[var(--accent2)]">ACT I -&gt; ACT VI</div>
          <div className="font-bold text-xs">Signal Zero to Ignition</div>
        </div>
      </div>
    );
  }

  return (
    <div
      tabIndex={0}
      onKeyDown={(e) => {
        const target = e.target as HTMLElement | null;
        if (
          target instanceof HTMLInputElement ||
          target instanceof HTMLTextAreaElement ||
          target instanceof HTMLSelectElement ||
          target?.isContentEditable
        ) {
          return;
        }
        if (/^[1-6]$/.test(e.key)) {
          const i = Number(e.key) - 1;
          setActIndex(i);
          setProgress(Math.round(((i + 0.5) / 6) * 100));
        }
      }}
      className="w-full bg-[var(--bg)] text-[var(--text)] font-body border-t border-[var(--border)] p-6 sm:p-10 space-y-8 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--accent)]"
    >
      <header className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border)] pb-4">
        <div className="flex items-center gap-3">
          <Film className="w-5 h-5 text-[var(--accent)]" />
          <div>
            <div className="font-mono text-[10px] uppercase tracking-widest text-[var(--muted)]">
              {SCROLL_FILM_CONFIG.brand.name}
            </div>
            <p className="text-xs text-[var(--muted)]">{SCROLL_FILM_CONFIG.brand.tagline}</p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setReducedMotion((v) => !v)}
          className="px-3 py-1.5 border border-[var(--border)] bg-[var(--surface)] font-mono text-xs flex items-center gap-1.5 cursor-pointer"
        >
          <EyeOff className="w-3.5 h-3.5" />
          <span>{reducedMotion ? 'Stacked Static' : 'Camera Scrub'}</span>
        </button>
      </header>

      {/* Main Sticky-Style Spatial Act Frame */}
      <div
        className="card border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-10 relative overflow-hidden space-y-6"
        style={{
          backgroundImage: `radial-gradient(circle at ${20 + progress * 0.6}% 25%, ${currentAct.accent}2e, transparent 60%), radial-gradient(circle at 80% 80%, ${currentAct.secondary}22, transparent 55%)`,
          transition: reducedMotion ? 'none' : 'background-image 400ms ease',
        }}
      >
        <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px]">
          <span
            className="px-2.5 py-0.5 border font-bold tracking-widest"
            style={{ borderColor: currentAct.accent, color: currentAct.accent }}
          >
            {currentAct.act}
          </span>
          <span className="text-[var(--muted)]">{currentAct.cameraSpec}</span>
        </div>

        <div className="space-y-3 max-w-2xl">
          <h1 className="text-3xl sm:text-5xl font-black font-heading tracking-[var(--tracking)]">
            {currentAct.title}
          </h1>
          <p className="text-sm sm:text-base text-[var(--muted)] leading-relaxed">{currentAct.narrative}</p>
          <div className="inline-flex items-center gap-2 px-3 py-1.5 border border-[var(--border)] bg-[var(--bg)]/70 font-mono text-[11px]">
            <Sparkles className="w-3.5 h-3.5" style={{ color: currentAct.secondary }} />
            <span>{currentAct.motionRule}</span>
          </div>
        </div>

        {/* Continuous Bidirectional Timeline Scrubber */}
        <div className="pt-4 border-t border-[var(--border)] flex flex-col sm:flex-row sm:items-center gap-4">
          <span className="font-mono text-[11px] text-[var(--muted)] whitespace-nowrap">
            TIMELINE ({progress}%)
          </span>
          <input
            type="range"
            min={0}
            max={100}
            value={progress}
            onChange={(e) => handleScrub(Number(e.target.value))}
            aria-label="Scrub six-act scroll film timeline"
            className="flex-1 accent-[var(--accent)] cursor-pointer"
          />
          <button
            type="button"
            onClick={() => {
              const next = (actIndex + 1) % SCROLL_FILM_CONFIG.acts.length;
              setActIndex(next);
              setProgress(Math.round(((next + 0.5) / 6) * 100));
            }}
            className="px-3.5 py-1.5 bg-[var(--accent)] text-white font-mono text-[11px] font-bold flex items-center gap-1.5 cursor-pointer shrink-0"
          >
            <span>Next Act</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Chapter Index */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
        {SCROLL_FILM_CONFIG.acts.map((act, idx) => {
          const active = idx === actIndex;
          return (
            <button
              key={act.id}
              type="button"
              onClick={() => {
                setActIndex(idx);
                setProgress(Math.round(((idx + 0.5) / 6) * 100));
              }}
              className={`card p-3 border text-left transition-colors cursor-pointer ${
                active ? 'bg-[var(--surface2)] border-[var(--accent)]' : 'bg-[var(--surface)] border-[var(--border)]'
              }`}
            >
              <div className="font-mono text-[10px]" style={{ color: act.accent }}>
                [{idx + 1}] {act.act}
              </div>
              <div className="font-bold text-xs mt-1 truncate">{act.title}</div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
