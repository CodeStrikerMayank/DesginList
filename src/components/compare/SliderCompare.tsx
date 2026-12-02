import React, { useState, useRef, useCallback, useEffect } from 'react';
import { Theme } from '@/types';
import { ThemeScope } from '@/theme/ThemeScope';
import { BlueprintRenderer } from '@/components/blueprints/BlueprintRenderer';
import { useStore } from '@/state/store';
import { getResolvedTheme } from '@/theme/applyTheme';
import { ChevronsLeftRight } from 'lucide-react';

interface SliderCompareProps {
  themeA: Theme;
  themeB: Theme;
}

export const SliderCompare: React.FC<SliderCompareProps> = ({ themeA, themeB }) => {
  const { blueprintId } = useStore();
  const [sliderPos, setSliderPos] = useState<number>(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const isDraggingRef = useRef<boolean>(false);

  const labelA = getResolvedTheme(themeA).style.name;
  const labelB = getResolvedTheme(themeB).style.name;

  const updatePosition = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const clamped = Math.max(4, Math.min(rect.width - 4, x));
    const percent = (clamped / rect.width) * 100;
    setSliderPos(percent);
  }, []);

  useEffect(() => {
    const handleGlobalUp = () => {
      isDraggingRef.current = false;
    };
    window.addEventListener('mouseup', handleGlobalUp);
    window.addEventListener('touchend', handleGlobalUp);
    return () => {
      window.removeEventListener('mouseup', handleGlobalUp);
      window.removeEventListener('touchend', handleGlobalUp);
    };
  }, []);

  const handleMouseDown = () => {
    isDraggingRef.current = true;
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isDraggingRef.current) {
      updatePosition(e.clientX);
    }
  };

  const handleMouseUp = () => {
    isDraggingRef.current = false;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (e.touches.length > 0) {
      updatePosition(e.touches[0].clientX);
    }
  };

  return (
    <div className="space-y-3">
      <div
        ref={containerRef}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onTouchMove={handleTouchMove}
        className="relative w-full rounded-[16px] overflow-hidden border border-[var(--color-border-strong)] select-none bg-[var(--color-surface)] h-[460px] sm:h-[620px]"
      >
        {/* Variant B (Background layer) */}
        <div className="absolute inset-0 overflow-y-auto">
          <ThemeScope theme={themeB} className="w-full min-h-full">
            <BlueprintRenderer blueprintId={blueprintId} />
          </ThemeScope>
        </div>

        {/* Variant A (Top layer clipped) */}
        <div
          className="absolute inset-0 overflow-y-auto pointer-events-none"
          style={{
            clipPath: `inset(0 ${100 - sliderPos}% 0 0)`,
          }}
        >
          <ThemeScope theme={themeA} className="w-full min-h-full pointer-events-auto">
            <BlueprintRenderer blueprintId={blueprintId} />
          </ThemeScope>
        </div>

        {/* Accessible 44px-wide touch & keyboard divider handle */}
        <div
          role="slider"
          tabIndex={0}
          aria-label="Compare split position"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(sliderPos)}
          onKeyDown={(e) => {
            if (e.key === 'ArrowLeft') setSliderPos((p) => Math.max(0, p - 5));
            if (e.key === 'ArrowRight') setSliderPos((p) => Math.min(100, p + 5));
          }}
          onMouseDown={handleMouseDown}
          onTouchStart={handleMouseDown}
          style={{ left: `${sliderPos}%` }}
          className="absolute top-0 bottom-0 w-11 -translate-x-1/2 cursor-ew-resize z-30 flex items-center justify-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--color-accent)]"
        >
          <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-[2px] bg-[var(--color-ink)] shadow-sm" />
          <div
            className="relative w-11 h-11 rounded-full bg-[var(--color-surface)] text-[var(--color-ink)] border border-[var(--color-border-strong)] flex items-center justify-center"
            style={{ boxShadow: 'var(--color-shadow-float)' }}
          >
            <ChevronsLeftRight className="w-4 h-4" />
          </div>
        </div>

        {/* Variant Labels */}
        <div className="absolute top-3 left-3 z-20 px-3 py-1 rounded-[8px] bg-[var(--color-surface)]/95 border border-[var(--color-border-strong)] text-xs font-medium text-[var(--color-ink)]">
          Left: {labelA}
        </div>
        <div className="absolute top-3 right-3 z-20 px-3 py-1 rounded-[8px] bg-[var(--color-surface)]/95 border border-[var(--color-border-strong)] text-xs font-medium text-[var(--color-ink)]">
          Right: {labelB}
        </div>
      </div>

      {/* Accessible Non-Drag Range Control */}
      <label className="flex items-center gap-3 px-4 py-2.5 rounded-[12px] bg-[var(--color-surface)] border border-[var(--color-border)] text-xs text-[var(--color-ink-secondary)]">
        <span className="shrink-0 font-medium">Split position</span>
        <input
          type="range"
          aria-label="Adjust comparison split position"
          min={0}
          max={100}
          value={Math.round(sliderPos)}
          onChange={(e) => setSliderPos(Number(e.target.value))}
          className="flex-1 accent-[var(--color-accent)]"
        />
        <span className="font-mono text-[var(--color-ink)] w-10 text-right">
          {Math.round(sliderPos)}%
        </span>
      </label>
    </div>
  );
};
