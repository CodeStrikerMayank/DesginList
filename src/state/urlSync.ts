import { PaletteOverrides, FontOverrides, Theme } from '@/types';
import { getAllRegisteredStyles } from '@/data/styleRegistry';
import { PALETTES } from '@/data/palettes';
import { FONT_PAIRS } from '@/data/fonts';
import { BLUEPRINTS } from '@/data/blueprints';
import { serializeStudioQuery } from '../../core/compose';

let debounceTimer: ReturnType<typeof setTimeout> | null = null;

const ALLOWED_PO_KEYS = new Set<keyof PaletteOverrides>([
  'bg',
  'surface',
  'surface2',
  'text',
  'muted',
  'accent',
  'accent2',
  'border',
]);
const HEX6_RE = /^[0-9A-Fa-f]{6}$/;
const TRACKING_RE = /^-?\d+(\.\d+)?(em|rem|px)$/;

export interface ModularBentoUrlState {
  columns: 2 | 3 | 4;
  density: 'compact' | 'balanced' | 'spacious';
  upgrades: string[];
}

export function serializeThemeToQuery(
  theme: Theme,
  blueprintId?: string | null,
  modularBento?: ModularBentoUrlState
): string {
  const baseStyle = getAllRegisteredStyles().find(s => s.id === theme.styleId);
  const baseGeo = baseStyle?.defaults.geometry;
  const shadowChanged = baseGeo && theme.geometry.shadow !== baseGeo.shadow ? theme.geometry.shadow : undefined;
  const blurChanged = baseGeo && theme.geometry.blur !== baseGeo.blur ? theme.geometry.blur : undefined;
  const gapChanged = baseGeo && theme.geometry.gap !== baseGeo.gap ? theme.geometry.gap : undefined;
  const borderChanged = baseGeo && theme.geometry.borderWidth !== baseGeo.borderWidth ? theme.geometry.borderWidth : undefined;

  return serializeStudioQuery({
    styleId: theme.styleId,
    paletteId: theme.paletteId,
    fontId: theme.fontId,
    radius: theme.geometry.radius,
    motion: theme.motion,
    blueprintId,
    paletteOverrides: theme.paletteOverrides,
    fontOverrides: theme.fontOverrides,
    shadow: shadowChanged,
    blur: blurChanged,
    gap: gapChanged,
    borderWidth: borderChanged,
    bentoColumns: modularBento && modularBento.columns !== 4 ? modularBento.columns : undefined,
    bentoUpgrades: modularBento && modularBento.upgrades.length > 0 ? modularBento.upgrades : undefined,
  });
}

export function syncThemeToUrl(
  theme: Theme,
  blueprintId?: string | null,
  modularBento?: ModularBentoUrlState
): void {
  if (typeof window === 'undefined') return;

  if (debounceTimer) {
    clearTimeout(debounceTimer);
  }

  debounceTimer = setTimeout(() => {
    try {
      const queryString = serializeThemeToQuery(theme, blueprintId, modularBento);
      const newUrl = `${window.location.pathname}?${queryString}`;
      window.history.replaceState({}, '', newUrl);
    } catch {
      // Ignore History API errors in sandboxed/opaque contexts
    }
  }, 300);
}

export function parseModularBentoFromUrl(): ModularBentoUrlState {
  const fallback: ModularBentoUrlState = { columns: 4, density: 'balanced', upgrades: [] };
  if (typeof window === 'undefined') return fallback;
  try {
    const params = new URLSearchParams(window.location.search);
    const bc = Number.parseInt(params.get('bc') ?? '', 10);
    const columns: 2 | 3 | 4 = bc === 2 || bc === 3 || bc === 4 ? bc : 4;
    const rawBu = params.get('bu') ?? '';
    const upgrades = rawBu
      .split(',')
      .map(s => s.trim().toLowerCase())
      .filter(s => /^[a-z0-9-]+$/.test(s))
      .slice(0, 8);
    return { columns, density: 'balanced', upgrades };
  } catch {
    return fallback;
  }
}

export function parseBlueprintFromUrl(): string | null {
  if (typeof window === 'undefined') return null;
  try {
    const params = new URLSearchParams(window.location.search);
    const b = params.get('b');
    if (b && BLUEPRINTS.some(bp => bp.id === b)) return b;
    // Shared URLs targeting Generic Specimen omit `b` while supplying `s`
    if (params.has('s') && !params.has('b')) return null;
    return 'workspace-dashboard';
  } catch {
    return 'workspace-dashboard';
  }
}

export function parseThemeFromUrl(fallbackTheme: Theme): Theme {
  if (typeof window === 'undefined') return fallbackTheme;

  try {
    const params = new URLSearchParams(window.location.search);
    const s = params.get('s');
    const p = params.get('p');
    const f = params.get('f');
    const r = params.get('r');
    const m = params.get('m');

    const allStyles = getAllRegisteredStyles();
    const validStyle = s && allStyles.some(item => item.id === s) ? s : fallbackTheme.styleId;
    const validPalette = p && PALETTES.some(item => item.id === p) ? p : fallbackTheme.paletteId;
    const validFont = f && FONT_PAIRS.some(item => item.id === f) ? f : fallbackTheme.fontId;

    let validRadius = fallbackTheme.geometry.radius;
    if (r !== null) {
      const parsedRadius = parseInt(r, 10);
      if (!isNaN(parsedRadius)) {
        validRadius = Math.min(Math.max(0, parsedRadius), 999);
      }
    }

    const shParam = params.get('sh');
    const validShadow =
      shParam === 'none' || shParam === 'soft' || shParam === 'hard' || shParam === 'glow'
        ? shParam
        : fallbackTheme.geometry.shadow;

    const blRaw = params.get('bl');
    const blParsed = blRaw !== null ? parseInt(blRaw, 10) : NaN;
    const validBlur = !isNaN(blParsed) ? Math.min(Math.max(0, blParsed), 64) : fallbackTheme.geometry.blur;

    const gpRaw = params.get('gp');
    const gpParsed = gpRaw !== null ? parseInt(gpRaw, 10) : NaN;
    const validGap = !isNaN(gpParsed) ? Math.min(Math.max(0, gpParsed), 64) : fallbackTheme.geometry.gap;

    const bdwRaw = params.get('bdw');
    const bdwParsed = bdwRaw !== null ? parseInt(bdwRaw, 10) : NaN;
    const validBorder = !isNaN(bdwParsed)
      ? Math.min(Math.max(0, bdwParsed), 16)
      : fallbackTheme.geometry.borderWidth;

    const validMotion =
      m === 'none' || m === 'subtle' || m === 'expressive' ? m : fallbackTheme.motion;

    let paletteOverrides: PaletteOverrides | undefined;
    const poRaw = params.get('po');
    if (poRaw) {
      const nextPo: PaletteOverrides = {};
      for (const pair of poRaw.split(',').slice(0, 10)) {
        const [k, hex] = pair.split(':');
        if (k && hex && ALLOWED_PO_KEYS.has(k as keyof PaletteOverrides) && HEX6_RE.test(hex)) {
          nextPo[k as keyof PaletteOverrides] = `#${hex.toLowerCase()}`;
        }
      }
      if (Object.keys(nextPo).length > 0) {
        paletteOverrides = nextPo;
      }
    }

    let fontOverrides: FontOverrides | undefined;
    const hwRaw = params.get('hw');
    const bwRaw = params.get('bw');
    const trRaw = params.get('tr');
    const nextFo: FontOverrides = {};
    if (hwRaw !== null) {
      const hw = parseInt(hwRaw, 10);
      if (!isNaN(hw) && hw >= 100 && hw <= 900) nextFo.headingWeight = hw;
    }
    if (bwRaw !== null) {
      const bw = parseInt(bwRaw, 10);
      if (!isNaN(bw) && bw >= 100 && bw <= 900) nextFo.bodyWeight = bw;
    }
    if (trRaw && TRACKING_RE.test(trRaw.trim())) {
      nextFo.tracking = trRaw.trim();
    }
    if (Object.keys(nextFo).length > 0) {
      fontOverrides = nextFo;
    }

    return {
      ...fallbackTheme,
      styleId: validStyle,
      paletteId: validPalette,
      fontId: validFont,
      motion: validMotion,
      geometry: {
        ...fallbackTheme.geometry,
        radius: validRadius,
        shadow: validShadow,
        blur: validBlur,
        gap: validGap,
        borderWidth: validBorder,
      },
      ...(paletteOverrides ? { paletteOverrides } : {}),
      ...(fontOverrides ? { fontOverrides } : {}),
    };
  } catch (err) {
    console.warn('Failed to parse theme from URL:', err);
    return fallbackTheme;
  }
}

