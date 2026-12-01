import { Theme } from '@/types';
import { getResolvedTheme } from './applyTheme';
import {
  buildStudioUrl,
  DEFAULT_STUDIO_BASE_URL,
  formatCssVariables,
  formatTailwindConfig,
  formatThemeJson,
} from '../../core/compose';

function toResolvedTokens(theme: Theme) {
  const { palette, font, style } = getResolvedTheme(theme);
  return {
    style,
    palette,
    font,
    geometry: theme.geometry,
    motion: theme.motion,
  };
}

export function exportCssVariables(theme: Theme): string {
  return formatCssVariables(toResolvedTokens(theme));
}

export function exportTailwindConfig(theme: Theme): string {
  return formatTailwindConfig(toResolvedTokens(theme));
}

export function exportJsonTheme(theme: Theme): string {
  return formatThemeJson(toResolvedTokens(theme));
}

export function exportShareUrl(theme: Theme): string {
  const baseUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}${window.location.pathname}`
      : DEFAULT_STUDIO_BASE_URL;
  return buildStudioUrl(
    {
      styleId: theme.styleId,
      paletteId: theme.paletteId,
      fontId: theme.fontId,
      radius: theme.geometry.radius,
      motion: theme.motion,
    },
    baseUrl
  );
}
