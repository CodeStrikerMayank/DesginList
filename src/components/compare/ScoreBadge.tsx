import React from 'react';
import { Theme } from '@/types';
import { getResolvedTheme } from '@/theme/applyTheme';
import { checkPaletteContrast, contrast } from '@/theme/contrast';
import { CheckCircle2, AlertTriangle } from 'lucide-react';
import { Panel, PrimaryButton } from '@/components/ui';

interface ScoreBadgeProps {
  theme: Theme;
  onSelectTheme: () => void;
}

export const ScoreBadge: React.FC<ScoreBadgeProps> = ({ theme, onSelectTheme }) => {
  const { palette, font, style } = getResolvedTheme(theme);
  const bodyContrast = checkPaletteContrast(palette.bg, palette.text);
  const accentContrast = contrast(palette.bg, palette.accent);

  return (
    <Panel className="p-4 space-y-3">
      <div className="flex items-center justify-between gap-3">
        <div className="min-w-0">
          <h3 className="font-heading text-sm font-semibold text-[var(--color-ink)] truncate">
            {style.name}
          </h3>
          <p className="text-xs text-[var(--color-ink-secondary)] truncate">
            {font.name} · {theme.geometry.radius}px radius
          </p>
        </div>
        <PrimaryButton size="sm" onClick={onSelectTheme}>
          Use in Studio
        </PrimaryButton>
      </div>

      {/* 5-stop color strip */}
      <div className="h-4 rounded-[6px] overflow-hidden flex border border-[var(--color-border-strong)]">
        <div className="flex-1 h-full" style={{ backgroundColor: palette.bg }} />
        <div className="flex-1 h-full" style={{ backgroundColor: palette.surface }} />
        <div className="flex-1 h-full" style={{ backgroundColor: palette.text }} />
        <div className="flex-1 h-full" style={{ backgroundColor: palette.accent }} />
        <div className="flex-1 h-full" style={{ backgroundColor: palette.accent2 }} />
      </div>

      {/* Computed WCAG Contrast Metrics */}
      <div className="grid grid-cols-2 gap-2 text-xs">
        <div className="p-2.5 rounded-[8px] bg-[var(--color-surface-muted)] border border-[var(--color-border)] flex items-center justify-between">
          <span className="text-[var(--color-ink-secondary)]">Body text</span>
          <span className="inline-flex items-center gap-1 font-mono font-semibold">
            {bodyContrast.isAA ? (
              <CheckCircle2 className="w-3.5 h-3.5 text-[var(--color-success)]" />
            ) : (
              <AlertTriangle className="w-3.5 h-3.5 text-[var(--color-warning)]" />
            )}
            <span
              className={
                bodyContrast.isAA
                  ? 'text-[var(--color-success)]'
                  : 'text-[var(--color-warning)]'
              }
            >
              {bodyContrast.ratio}:1
            </span>
          </span>
        </div>

        <div className="p-2.5 rounded-[8px] bg-[var(--color-surface-muted)] border border-[var(--color-border)] flex items-center justify-between">
          <span className="text-[var(--color-ink-secondary)]">Accent UI</span>
          <span className="font-mono font-semibold text-[var(--color-ink)]">
            {accentContrast}:1
          </span>
        </div>
      </div>
    </Panel>
  );
};
