import { Theme } from '@/types';
import { getResolvedTheme } from './applyTheme';
import { generateStylePrompt } from '../../core/compose';

export function generateAiPrompt(theme: Theme, pageType: string = 'landing page and dashboard'): string {
  const { palette, font, style } = getResolvedTheme(theme);
  return generateStylePrompt(
    {
      style,
      palette,
      font,
      geometry: theme.geometry,
      motion: theme.motion,
    },
    pageType
  );
}
