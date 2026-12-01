import { Blueprint, Theme, BlueprintInputs } from '@/types';
import { getResolvedTheme } from './applyTheme';
import {
  assembleBlueprintPrompt,
  themeToDirection as coreThemeToDirection,
} from '../../core/compose';

/**
 * Converts a theme's exact tokens into a clear, natural design direction sentence for LLMs
 */
export function themeToDirection(theme: Theme): string {
  const { palette, font, style } = getResolvedTheme(theme);
  return coreThemeToDirection({
    style,
    palette,
    font,
    geometry: theme.geometry,
    motion: theme.motion,
  });
}

/**
 * Assembles a ready-to-paste build prompt for any blueprint + theme combo
 */
export function assemblePrompt(
  bp: Blueprint,
  theme: Theme | null,
  inputs: BlueprintInputs = {},
  opts: { reference?: boolean; upgrades?: string[]; customInstructions?: string } = {}
): string {
  const resolved = theme
    ? {
        ...getResolvedTheme(theme),
        geometry: theme.geometry,
        motion: theme.motion,
      }
    : null;
  return assembleBlueprintPrompt(bp, resolved, inputs, opts);
}
