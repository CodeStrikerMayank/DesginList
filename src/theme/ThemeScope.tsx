import React, { useEffect, useState, useMemo, useRef } from 'react';
import confetti from 'canvas-confetti';
import { Theme, StyleDef } from '@/types';
import { getResolvedTheme, getThemeVariables } from './applyTheme';
import { loadFontPair } from '@/data/fonts';
import { parseSafeCustomCss } from './sanitize';
import { useStore } from '@/state/store';

interface ThemeScopeProps {
  theme: Theme;
  styleOverride?: StyleDef;
  children: React.ReactNode;
  className?: string;
  as?: React.ElementType;
  style?: React.CSSProperties;
}

export const ThemeScope: React.FC<ThemeScopeProps> = ({
  theme,
  styleOverride,
  children,
  className = '',
  as: Component = 'div',
  style = {},
}) => {
  const { style: styleDef, palette } = getResolvedTheme(theme, styleOverride);
  const motionProfile = useStore((s) => s.motionProfile);
  const themeVars = getThemeVariables(theme, styleOverride);
  const [fontLoaded, setFontLoaded] = useState(false);
  const scopeRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    let isMounted = true;
    setFontLoaded(false);

    loadFontPair(theme.fontId).then(() => {
      if (isMounted) {
        setFontLoaded(true);
      }
    });

    return () => {
      isMounted = false;
    };
  }, [theme.fontId]);

  const safeCustomStyles = useMemo(
    () => parseSafeCustomCss(styleDef.customCss),
    [styleDef.customCss]
  );

  const handlePointerMove = (e: React.PointerEvent) => {
    if (theme.motion === 'none') return;
    if (motionProfile.cardHover !== 'spotlight' && motionProfile.cardHover !== 'glare-tilt') return;
    const target = (e.target as HTMLElement | null)?.closest('.card') as HTMLElement | null;
    if (!target) return;
    const rect = target.getBoundingClientRect();
    const xPct = ((e.clientX - rect.left) / Math.max(1, rect.width)) * 100;
    const yPct = ((e.clientY - rect.top) / Math.max(1, rect.height)) * 100;
    target.style.setProperty('--scope-mx', `${xPct.toFixed(1)}%`);
    target.style.setProperty('--scope-my', `${yPct.toFixed(1)}%`);
    const nx = (xPct - 50) / 50;
    const ny = (yPct - 50) / 50;
    target.style.setProperty('--scope-rx', `${(-ny * 6).toFixed(2)}deg`);
    target.style.setProperty('--scope-ry', `${(nx * 6).toFixed(2)}deg`);
  };

  const handleClickCapture = (e: React.MouseEvent) => {
    if (theme.motion === 'none' || motionProfile.buttonClick !== 'confetti-pop') return;
    const btn = (e.target as HTMLElement | null)?.closest('.btn-primary') as HTMLElement | null;
    if (!btn || typeof window === 'undefined') return;
    const rect = btn.getBoundingClientRect();
    confetti({
      particleCount: 28,
      spread: 55,
      origin: {
        x: (rect.left + rect.width / 2) / Math.max(1, window.innerWidth),
        y: (rect.top + rect.height / 2) / Math.max(1, window.innerHeight),
      },
      colors: [palette.accent, palette.accent2, '#ffffff'],
      disableForReducedMotion: true,
    });
  };

  return (
    <Component
      ref={scopeRef}
      data-style={styleDef.variant}
      data-motion={theme.motion}
      data-motion-card={motionProfile.cardHover}
      data-motion-btn={motionProfile.buttonClick}
      data-motion-entrance={motionProfile.entrance}
      data-motion-bg={motionProfile.background}
      onPointerMove={handlePointerMove}
      onClickCapture={handleClickCapture}
      className={`theme-scope font-body ${className}`}
      style={{
        ...themeVars,
        ...(safeCustomStyles as React.CSSProperties),
        ...style,
        opacity: fontLoaded ? 1 : 0.95,
        transition:
          theme.motion === 'none'
            ? 'none'
            : 'background-color .3s ease, color .3s ease, border-color .3s ease, border-radius .3s ease, box-shadow .3s ease, opacity .2s ease',
      }}
    >
      {children}
    </Component>
  );
};
