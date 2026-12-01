import { Theme, Palette, FontPair, StyleDef } from '@/types';
import { PALETTES } from '@/data/palettes';
import { FONT_PAIRS } from '@/data/fonts';
import { getAllRegisteredStyles } from '@/data/styleRegistry';
import { computeShadow as coreComputeShadow, buildThemeVariables, mergePaletteOverrides } from '../../core/compose';
import React from 'react';

export function getResolvedTheme(theme: Theme): {
  palette: Palette;
  font: FontPair;
  style: StyleDef;
} {
  const styles = getAllRegisteredStyles();
  const basePalette = PALETTES.find(p => p.id === theme.paletteId) || PALETTES[0];
  const palette = mergePaletteOverrides(basePalette, theme.paletteOverrides);
  const font = FONT_PAIRS.find(f => f.id === theme.fontId) || FONT_PAIRS[0];
  const style = styles.find(s => s.id === theme.styleId) || styles[0];
  return { palette, font, style };
}

export const computeShadow = coreComputeShadow;

export function getThemeVariables(theme: Theme): React.CSSProperties & Record<string, string | number> {
  const { palette, font, style } = getResolvedTheme(theme);
  return buildThemeVariables({
    style,
    palette,
    font,
    geometry: theme.geometry,
    motion: theme.motion,
  }) as React.CSSProperties & Record<string, string | number>;
}
