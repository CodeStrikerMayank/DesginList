import React from 'react';
import { ArrowRight, Layers, ShieldCheck, Type } from 'lucide-react';

export const LandingTemplate: React.FC = () => {
  return (
    <div className="w-full bg-[var(--bg)] text-[var(--text)] min-h-screen space-y-14 py-8 px-4 sm:px-12 max-w-7xl mx-auto">
      {/* Editorial Specimen Hero */}
      <section className="text-center space-y-5 pt-10 pb-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full badge-themed text-[11px] font-mono uppercase tracking-wider">
          <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
          <span>Design System Specimen</span>
        </div>

        <h1 className="text-4xl sm:text-6xl font-black tracking-[var(--tracking)] leading-[1.05] max-w-4xl mx-auto">
          Measured contrast, surface rhythm, and type hierarchy
        </h1>

        <p className="text-base sm:text-lg text-[var(--muted)] max-w-2xl mx-auto leading-relaxed">
          Evaluate card borders, elevation shadows, interactive controls, and typographic pairing live before exporting CSS custom properties.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-3">
          <button type="button" className="btn-primary py-3 px-7 text-sm font-bold shadow-[var(--shadow)] cursor-pointer">
            <span>Inspect Tokens</span>
            <ArrowRight className="w-4 h-4" />
          </button>
          <button type="button" className="btn-secondary py-3 px-7 text-sm font-semibold cursor-pointer">
            <span>Compare Palette</span>
          </button>
        </div>
      </section>

      {/* Token Baseline Strip */}
      <section className="card p-7 grid grid-cols-2 md:grid-cols-4 gap-6 text-center tabular-nums">
        <div>
          <div className="text-2xl sm:text-3xl font-extrabold text-[var(--accent)]">4.5:1+</div>
          <div className="text-xs text-[var(--muted)] pt-1">Body Contrast Target</div>
        </div>
        <div>
          <div className="text-2xl sm:text-3xl font-extrabold text-[var(--text)]">8px</div>
          <div className="text-xs text-[var(--muted)] pt-1">Spatial Grid Unit</div>
        </div>
        <div>
          <div className="text-2xl sm:text-3xl font-extrabold text-[var(--accent2)]">var(--radius)</div>
          <div className="text-xs text-[var(--muted)] pt-1 font-mono">Dynamic Corner</div>
        </div>
        <div>
          <div className="text-2xl sm:text-3xl font-extrabold text-[var(--success)]">GPU</div>
          <div className="text-xs text-[var(--muted)] pt-1">Transform &amp; Opacity</div>
        </div>
      </section>

      {/* Surface Anatomy Grid */}
      <section className="space-y-6">
        <div className="text-center space-y-1.5">
          <h2 className="text-2xl sm:text-3xl font-extrabold">Component Anatomy</h2>
          <p className="text-xs sm:text-sm text-[var(--muted)]">
            Every role resolves directly from your active palette, geometry, and motion selection
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-[var(--gap)]">
          <div className="card p-6 space-y-3.5">
            <div className="w-11 h-11 rounded-[var(--radius)] bg-[var(--surface2)] border border-[var(--border)] flex items-center justify-center text-[var(--accent)]">
              <Layers className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold">Surface Separation</h3>
            <p className="text-xs text-[var(--muted)] leading-relaxed">
              Primary canvas, elevated card, and secondary well maintain distinct luminance separation across dark and light modes.
            </p>
          </div>

          <div className="card p-6 space-y-3.5">
            <div className="w-11 h-11 rounded-[var(--radius)] bg-[var(--surface2)] border border-[var(--border)] flex items-center justify-center text-[var(--accent2)]">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold">Contrast Discipline</h3>
            <p className="text-xs text-[var(--muted)] leading-relaxed">
              Muted captions, foreground ink, and interactive outlines are calibrated to remain legible without neon wash.
            </p>
          </div>

          <div className="card p-6 space-y-3.5">
            <div className="w-11 h-11 rounded-[var(--radius)] bg-[var(--surface2)] border border-[var(--border)] flex items-center justify-center text-[var(--success)]">
              <Type className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold">Typographic Scale</h3>
            <p className="text-xs text-[var(--muted)] leading-relaxed">
              Display weight and heading tracking pair with clean tabular body proportions for dense dashboards and editorial copy.
            </p>
          </div>
        </div>
      </section>

      {/* Closing Token Action */}
      <section className="card p-8 sm:p-10 text-center space-y-5 border border-[var(--border)] shadow-[var(--shadow)]">
        <h2 className="text-2xl sm:text-3xl font-extrabold">Freeze tokens into CSS or Tailwind</h2>
        <p className="text-xs sm:text-sm text-[var(--muted)] max-w-lg mx-auto">
          Export your active palette, font stack, border geometry, and tuned motion rules from the toolbar above.
        </p>
        <button type="button" className="btn-primary py-3 px-7 text-sm font-bold shadow-lg cursor-pointer">
          <span>Apply Spec</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </section>
    </div>
  );
};
