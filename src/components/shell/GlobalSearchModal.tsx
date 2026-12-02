import React, { useEffect, useMemo, useRef, useState } from 'react';
import { X, ArrowRight, Palette as PaletteIcon, Type, Layers, LayoutGrid, Sparkles } from 'lucide-react';
import { useStore } from '@/state/store';
import { PALETTES } from '@/data/palettes';
import { FONT_PAIRS } from '@/data/fonts';
import { BLUEPRINTS } from '@/data/blueprints';
import { MOTION_EFFECTS } from '@/data/motionPlaybook';
import { SearchInput, StudioBadge, SecondaryButton } from '@/components/ui';

interface GlobalSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const GlobalSearchModal: React.FC<GlobalSearchModalProps> = ({ isOpen, onClose }) => {
  const {
    styles,
    setStyle,
    setPalette,
    setFont,
    setBlueprint,
    setStage,
    setExploreSection,
    setSelectedResourceId,
    setSelectedMotionId,
  } = useStore();

  const [query, setQuery] = useState('');
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return null;

    const styleHits = styles
      .filter(
        (s) =>
          !s.id.startsWith('bp-') &&
          (s.name.toLowerCase().includes(q) ||
            s.tagline.toLowerCase().includes(q) ||
            s.category.toLowerCase().includes(q))
      )
      .slice(0, 6);

    const blueprintHits = BLUEPRINTS.filter(
      (b) =>
        b.name.toLowerCase().includes(q) ||
        b.tagline.toLowerCase().includes(q) ||
        b.group.toLowerCase().includes(q)
    ).slice(0, 5);

    const paletteHits = PALETTES.filter((p) => p.name.toLowerCase().includes(q)).slice(0, 5);

    const fontHits = FONT_PAIRS.filter(
      (f) => f.name.toLowerCase().includes(q) || f.heading.toLowerCase().includes(q)
    ).slice(0, 4);

    const motionHits = MOTION_EFFECTS.filter(
      (m) =>
        m.name.toLowerCase().includes(q) ||
        m.category.toLowerCase().includes(q) ||
        m.summary.toLowerCase().includes(q)
    ).slice(0, 6);

    const total =
      styleHits.length +
      blueprintHits.length +
      paletteHits.length +
      fontHits.length +
      motionHits.length;

    return { styleHits, blueprintHits, paletteHits, fontHits, motionHits, total };
  }, [query, styles]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/45 backdrop-blur-[2px] flex items-start justify-center p-4 sm:pt-20"
      onClick={onClose}
    >
      <div
        ref={containerRef}
        role="dialog"
        aria-modal="true"
        aria-label="Search DesignList library"
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-2xl rounded-[16px] bg-[var(--color-surface)] border border-[var(--color-border-strong)] overflow-hidden flex flex-col max-h-[80vh]"
        style={{ boxShadow: 'var(--color-shadow-float)' }}
      >
        <div className="p-3 sm:p-4 border-b border-[var(--color-border)] flex items-center gap-2">
          <SearchInput
            autoFocus
            value={query}
            onChange={setQuery}
            placeholder="Search styles, blueprints, palettes, fonts, or motion effects..."
            aria-label="Search styles, blueprints, palettes, fonts, or motion effects"
            className="flex-1"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-[10px] text-[var(--color-ink-secondary)] hover:text-[var(--color-ink)] hover:bg-[var(--color-surface-muted)] cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--color-accent)]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="overflow-y-auto p-4 space-y-5">
          {!results ? (
            <div className="space-y-4">
              <p className="text-xs font-medium text-[var(--color-ink-muted)]">
                Suggested searches across {styles.filter((s) => !s.id.startsWith('bp-')).length} styles, {BLUEPRINTS.length} blueprints, {PALETTES.length} palettes, {FONT_PAIRS.length} font pairs, and {MOTION_EFFECTS.length} effects
              </p>
              <div className="flex flex-wrap gap-2">
                {['Editorial', 'Bento', 'Swiss', 'Dashboard', 'Spotlight', 'Serif'].map((term) => (
                  <button
                    key={term}
                    type="button"
                    onClick={() => setQuery(term)}
                    className="min-h-[36px] px-3 py-1.5 rounded-[8px] bg-[var(--color-surface-muted)] hover:bg-[var(--color-border)]/70 border border-[var(--color-border)] text-xs font-medium text-[var(--color-ink)] cursor-pointer"
                  >
                    {term}
                  </button>
                ))}
              </div>
            </div>
          ) : results.total === 0 ? (
            <div className="py-10 text-center space-y-3">
              <p className="text-sm font-medium text-[var(--color-ink)]">
                No matching resources for “{query}”
              </p>
              <p className="text-xs text-[var(--color-ink-secondary)]">
                Try another style, palette, font, blueprint, or motion keyword.
              </p>
              <SecondaryButton size="sm" onClick={() => setQuery('')}>
                Clear search
              </SecondaryButton>
            </div>
          ) : (
            <div className="space-y-5">
              {results.styleHits.length > 0 && (
                <section className="space-y-1.5">
                  <div className="text-xs font-semibold text-[var(--color-ink-muted)] flex items-center gap-1.5 px-1">
                    <Layers className="w-3.5 h-3.5" />
                    <span>Styles</span>
                  </div>
                  {results.styleHits.map((s) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => {
                        setStyle(s.id);
                        setSelectedResourceId(s.id);
                        setExploreSection('styles');
                        setStage('pick');
                        onClose();
                      }}
                      className="w-full min-h-[44px] px-3 py-2 rounded-[10px] hover:bg-[var(--color-surface-muted)] flex items-center justify-between text-left cursor-pointer"
                    >
                      <div>
                        <div className="text-sm font-medium text-[var(--color-ink)]">{s.name}</div>
                        <div className="text-xs text-[var(--color-ink-secondary)]">{s.tagline}</div>
                      </div>
                      <StudioBadge>{s.category}</StudioBadge>
                    </button>
                  ))}
                </section>
              )}

              {results.blueprintHits.length > 0 && (
                <section className="space-y-1.5">
                  <div className="text-xs font-semibold text-[var(--color-ink-muted)] flex items-center gap-1.5 px-1">
                    <LayoutGrid className="w-3.5 h-3.5" />
                    <span>Blueprints &amp; Showcases</span>
                  </div>
                  {results.blueprintHits.map((bp) => (
                    <button
                      key={bp.id}
                      type="button"
                      onClick={() => {
                        setBlueprint(bp.id);
                        setStage('mix');
                        onClose();
                      }}
                      className="w-full min-h-[44px] px-3 py-2 rounded-[10px] hover:bg-[var(--color-surface-muted)] flex items-center justify-between text-left cursor-pointer"
                    >
                      <div>
                        <div className="text-sm font-medium text-[var(--color-ink)]">{bp.name}</div>
                        <div className="text-xs text-[var(--color-ink-secondary)]">{bp.tagline}</div>
                      </div>
                      <span className="text-xs font-medium text-[var(--color-accent-ink)] flex items-center gap-1">
                        Open in Studio <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </button>
                  ))}
                </section>
              )}

              {results.paletteHits.length > 0 && (
                <section className="space-y-1.5">
                  <div className="text-xs font-semibold text-[var(--color-ink-muted)] flex items-center gap-1.5 px-1">
                    <PaletteIcon className="w-3.5 h-3.5" />
                    <span>Palettes (apply in Studio)</span>
                  </div>
                  {results.paletteHits.map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => {
                        setPalette(p.id);
                        setStage('mix');
                        onClose();
                      }}
                      className="w-full min-h-[44px] px-3 py-2 rounded-[10px] hover:bg-[var(--color-surface-muted)] flex items-center justify-between text-left cursor-pointer"
                    >
                      <span className="text-sm font-medium text-[var(--color-ink)]">{p.name}</span>
                      <span className="flex items-center gap-1">
                        {[p.bg, p.surface, p.text, p.accent, p.accent2].map((hex, i) => (
                          <span
                            key={i}
                            className="w-4 h-4 rounded-sm border border-[var(--color-border-strong)]"
                            style={{ backgroundColor: hex }}
                          />
                        ))}
                      </span>
                    </button>
                  ))}
                </section>
              )}

              {results.fontHits.length > 0 && (
                <section className="space-y-1.5">
                  <div className="text-xs font-semibold text-[var(--color-ink-muted)] flex items-center gap-1.5 px-1">
                    <Type className="w-3.5 h-3.5" />
                    <span>Typography (apply in Studio)</span>
                  </div>
                  {results.fontHits.map((f) => (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => {
                        setFont(f.id);
                        setStage('mix');
                        onClose();
                      }}
                      className="w-full min-h-[44px] px-3 py-2 rounded-[10px] hover:bg-[var(--color-surface-muted)] flex items-center justify-between text-left cursor-pointer"
                    >
                      <span className="text-sm font-medium text-[var(--color-ink)]">{f.name}</span>
                      <span className="text-xs text-[var(--color-ink-secondary)] font-mono">
                        {f.tracking}
                      </span>
                    </button>
                  ))}
                </section>
              )}

              {results.motionHits.length > 0 && (
                <section className="space-y-1.5">
                  <div className="text-xs font-semibold text-[var(--color-ink-muted)] flex items-center gap-1.5 px-1">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Motion Effects</span>
                  </div>
                  {results.motionHits.map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => {
                        setSelectedMotionId(m.id);
                        setStage('motion');
                        onClose();
                      }}
                      className="w-full min-h-[44px] px-3 py-2 rounded-[10px] hover:bg-[var(--color-surface-muted)] flex items-center justify-between text-left cursor-pointer"
                    >
                      <div>
                        <div className="text-sm font-medium text-[var(--color-ink)]">{m.name}</div>
                        <div className="text-xs text-[var(--color-ink-secondary)]">{m.summary}</div>
                      </div>
                      <StudioBadge>{m.category}</StudioBadge>
                    </button>
                  ))}
                </section>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
