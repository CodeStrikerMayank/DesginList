import React, { useState } from 'react';
import { useStore } from '@/state/store';
import { ScoreBadge } from './ScoreBadge';
import { SliderCompare } from './SliderCompare';
import { ThemeScope } from '@/theme/ThemeScope';
import { BlueprintRenderer } from '@/components/blueprints/BlueprintRenderer';
import { ArrowLeft, SplitSquareVertical, Columns, Trash2, Plus } from 'lucide-react';
import { SecondaryButton, PrimaryButton, Panel } from '@/components/ui';

export const CompareStage: React.FC = () => {
  const {
    styles,
    blueprintId,
    compareList,
    bucket,
    theme,
    setStage,
    applyThemeDirectly,
    removeFromCompare,
    addToCompare,
  } = useStore();

  const [compareMode, setCompareMode] = useState<'side-by-side' | 'slider'>('side-by-side');

  const altStyle = styles[1] || styles[0];
  const effectiveList =
    compareList.length >= 2
      ? compareList
      : compareList.length === 1
      ? [
          compareList[0],
          { ...theme, styleId: altStyle.id, paletteId: altStyle.defaults.paletteId },
        ]
      : [
          theme,
          { ...theme, styleId: altStyle.id, paletteId: altStyle.defaults.paletteId },
        ];

  const handleUseTheme = (selectedTheme: typeof theme) => {
    applyThemeDirectly(selectedTheme);
  };

  return (
    <div className="w-full min-w-0 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-8 space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[var(--color-border)]">
        <div className="flex items-center gap-3">
          <SecondaryButton size="sm" onClick={() => setStage('mix')}>
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Studio</span>
          </SecondaryButton>
          <div>
            <h1 className="font-heading text-2xl sm:text-3xl font-semibold text-[var(--color-ink)]">
              Compare Variants
            </h1>
            <p className="text-xs sm:text-sm text-[var(--color-ink-secondary)]">
              Inspect contrast and layout side-by-side or with an interactive split divider.
            </p>
          </div>
        </div>

        {/* Mode Switcher */}
        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex items-center p-1 rounded-[10px] bg-[var(--color-surface)] border border-[var(--color-border)]">
            <button
              type="button"
              onClick={() => setCompareMode('side-by-side')}
              className={`min-h-[36px] flex items-center gap-1.5 px-3 py-1 rounded-[7px] text-xs font-medium cursor-pointer transition-colors ${
                compareMode === 'side-by-side'
                  ? 'bg-[var(--color-surface-muted)] text-[var(--color-ink)] font-semibold'
                  : 'text-[var(--color-ink-secondary)] hover:text-[var(--color-ink)]'
              }`}
            >
              <Columns className="w-3.5 h-3.5" />
              <span>Side-by-Side</span>
            </button>
            <button
              type="button"
              onClick={() => setCompareMode('slider')}
              className={`min-h-[36px] flex items-center gap-1.5 px-3 py-1 rounded-[7px] text-xs font-medium cursor-pointer transition-colors ${
                compareMode === 'slider'
                  ? 'bg-[var(--color-surface-muted)] text-[var(--color-ink)] font-semibold'
                  : 'text-[var(--color-ink-secondary)] hover:text-[var(--color-ink)]'
              }`}
            >
              <SplitSquareVertical className="w-3.5 h-3.5" />
              <span>Split Slider</span>
            </button>
          </div>

          {compareList.length < 3 && (
            <PrimaryButton size="sm" onClick={() => addToCompare(theme)}>
              <Plus className="w-3.5 h-3.5" />
              <span>Add Current</span>
            </PrimaryButton>
          )}
        </div>
      </div>

      {/* Main Comparison Area */}
      {compareMode === 'slider' ? (
        <div className="space-y-4">
          <SliderCompare themeA={effectiveList[0]} themeB={effectiveList[1]} />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <ScoreBadge
              theme={effectiveList[0]}
              onSelectTheme={() => handleUseTheme(effectiveList[0])}
            />
            <ScoreBadge
              theme={effectiveList[1]}
              onSelectTheme={() => handleUseTheme(effectiveList[1])}
            />
          </div>
        </div>
      ) : (
        <div
          className={`grid grid-cols-1 ${
            effectiveList.length === 2 ? 'lg:grid-cols-2' : 'lg:grid-cols-3'
          } gap-6 items-start`}
        >
          {effectiveList.slice(0, 3).map((itemTheme, idx) => (
            <div key={idx} className="space-y-3">
              <div className="flex items-center justify-between px-1">
                <span className="text-xs font-mono font-medium text-[var(--color-ink-muted)]">
                  Variant 0{idx + 1}
                </span>
                {compareList.length > 2 && (
                  <button
                    type="button"
                    onClick={() => removeFromCompare(idx)}
                    aria-label={`Remove variant ${idx + 1}`}
                    className="min-h-[36px] min-w-[36px] flex items-center justify-center rounded-[8px] text-[var(--color-ink-muted)] hover:text-[var(--color-danger)] cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              <div className="rounded-[14px] overflow-hidden border border-[var(--color-border-strong)] bg-[var(--color-surface)] max-h-[540px] overflow-y-auto">
                <ThemeScope theme={itemTheme} className="w-full">
                  <BlueprintRenderer blueprintId={blueprintId} />
                </ThemeScope>
              </div>

              <ScoreBadge
                theme={itemTheme}
                onSelectTheme={() => handleUseTheme(itemTheme)}
              />
            </div>
          ))}
        </div>
      )}

      {/* Saved Designs Quick Load */}
      {bucket.length > 0 && (
        <Panel muted className="p-4 space-y-3">
          <div className="text-xs font-semibold text-[var(--color-ink-secondary)]">
            Saved Designs ({bucket.length})
          </div>
          <div className="flex items-center gap-2.5 overflow-x-auto pb-1">
            {bucket.map((bTheme, bIdx) => (
              <button
                key={bIdx}
                type="button"
                onClick={() => handleUseTheme(bTheme)}
                className="min-h-[44px] px-3.5 py-2 rounded-[10px] bg-[var(--color-surface)] hover:bg-[var(--color-surface-muted)] border border-[var(--color-border)] text-left shrink-0 cursor-pointer space-y-0.5"
              >
                <div className="text-xs font-semibold text-[var(--color-ink)]">
                  {bTheme.styleId}
                </div>
                <div className="text-[11px] text-[var(--color-ink-muted)]">
                  {bTheme.paletteId} · {bTheme.geometry.radius}px
                </div>
              </button>
            ))}
          </div>
        </Panel>
      )}
    </div>
  );
};
