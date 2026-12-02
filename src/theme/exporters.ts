import { Theme } from '@/types';
import { getResolvedTheme } from './applyTheme';
import { getAllRegisteredStyles } from '@/data/styleRegistry';
import type { ModularBentoUrlState } from '@/state/urlSync';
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

export function exportShareUrl(
  theme: Theme,
  blueprintId?: string | null,
  modularBento?: ModularBentoUrlState
): string {
  const baseUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}${window.location.pathname}`
      : DEFAULT_STUDIO_BASE_URL;

  const baseStyle = getAllRegisteredStyles().find(s => s.id === theme.styleId);
  const baseGeo = baseStyle?.defaults.geometry;

  return buildStudioUrl(
    {
      styleId: theme.styleId,
      paletteId: theme.paletteId,
      fontId: theme.fontId,
      radius: theme.geometry.radius,
      motion: theme.motion,
      blueprintId,
      paletteOverrides: theme.paletteOverrides,
      fontOverrides: theme.fontOverrides,
      shadow: baseGeo && theme.geometry.shadow !== baseGeo.shadow ? theme.geometry.shadow : undefined,
      blur: baseGeo && theme.geometry.blur !== baseGeo.blur ? theme.geometry.blur : undefined,
      gap: baseGeo && theme.geometry.gap !== baseGeo.gap ? theme.geometry.gap : undefined,
      borderWidth:
        baseGeo && theme.geometry.borderWidth !== baseGeo.borderWidth
          ? theme.geometry.borderWidth
          : undefined,
      bentoColumns: modularBento && modularBento.columns !== 4 ? modularBento.columns : undefined,
      bentoUpgrades: modularBento && modularBento.upgrades.length > 0 ? modularBento.upgrades : undefined,
    },
    baseUrl
  );
}

export async function copyToClipboard(text: string): Promise<boolean> {
  if (typeof navigator === 'undefined' || !navigator.clipboard?.writeText) {
    return false;
  }
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}
