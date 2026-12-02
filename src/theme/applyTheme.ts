import { Theme, Palette, FontPair, StyleDef } from '@/types';
import { PALETTES } from '@/data/palettes';
import { FONT_PAIRS } from '@/data/fonts';
import { getAllRegisteredStyles } from '@/data/styleRegistry';
import {
  applyFontOverrides,
  applyPaletteOverrides,
  computeShadow as coreComputeShadow,
  buildThemeVariables,
} from '../../core/compose';
import React from 'react';

export function getResolvedTheme(
  theme: Theme,
  styleOverride?: StyleDef
): {
  palette: Palette;
  font: FontPair;
  style: StyleDef;
} {
  const styles = getAllRegisteredStyles();
  const basePalette = PALETTES.find(p => p.id === theme.paletteId) || PALETTES[0];
  const baseFont = FONT_PAIRS.find(f => f.id === theme.fontId) || FONT_PAIRS[0];
  const style = styleOverride ?? (styles.find(s => s.id === theme.styleId) || styles[0]);

  const palette = applyPaletteOverrides(basePalette, theme.paletteOverrides);
  const patchedFontMeta = applyFontOverrides(baseFont, theme.fontOverrides);
  const font: FontPair = { ...baseFont, ...patchedFontMeta };

  return { palette, font, style };
}

export const computeShadow = coreComputeShadow;

export function getThemeVariables(
  theme: Theme,
  styleOverride?: StyleDef
): React.CSSProperties & Record<string, string | number> {
  const { palette, font, style } = getResolvedTheme(theme, styleOverride);
  return buildThemeVariables({
    style,
    palette,
    font,
    geometry: theme.geometry,
    motion: theme.motion,
  }) as React.CSSProperties & Record<string, string | number>;
}
