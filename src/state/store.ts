import { create } from 'zustand';
import { Theme, Geometry, Stage, StyleDef } from '@/types';
import { 
  getAllRegisteredStyles, 
  saveCustomStylesToStorage, 
  loadCustomStylesFromStorage,
  parseValidStyleDef,
  MAX_CUSTOM_STYLES,
  MAX_CUSTOM_IMPORT_BYTES
} from '@/data/styleRegistry';
import { ThemeSchema } from '../../core/schemas';
import { PALETTES } from '@/data/palettes';
import { FONT_PAIRS } from '@/data/fonts';
import { GEOMETRY_PRESETS } from '@/data/geometry';
import { contrast } from '@/theme/contrast';
import {
  syncThemeToUrl,
  parseThemeFromUrl,
  parseBlueprintFromUrl,
  parseModularBentoFromUrl,
} from './urlSync';
import { getBlueprintById } from '@/data/blueprints';
import {
  DEFAULT_MOTION_PROFILE,
  getRecommendedMotionForStyle,
  MotionSlotKey,
  MotionSlotProfile,
} from '@/data/motionPlaybook';

const STORAGE_BUCKET_KEY = 'stylelab_saved_bucket_v1';
const STORAGE_APP_THEME_KEY = 'designlist_app_theme_v1';
const STORAGE_RECENT_KEY = 'designlist_recent_v1';
const MAX_BUCKET_BYTES = 64 * 1024;
const MAX_BUCKET_ITEMS = 50;

export type AppThemeMode = 'auto' | 'light' | 'dark';
export type ExploreSection = 'home' | 'styles' | 'blueprints' | 'palettes' | 'typography' | 'components';
export type StudioSection = 'overview' | 'style' | 'colors' | 'typography' | 'layout' | 'shape' | 'motion';

export function resolveEffectiveAppTheme(mode: AppThemeMode, stage: Stage): 'light' | 'dark' {
  if (mode === 'light' || mode === 'dark') return mode;
  return stage === 'mix' || stage === 'prototype' || stage === 'motion' ? 'dark' : 'light';
}

export function loadAppThemeFromStorage(): AppThemeMode {
  if (typeof window === 'undefined') return 'auto';
  try {
    const saved = localStorage.getItem(STORAGE_APP_THEME_KEY);
    if (saved === 'light' || saved === 'dark' || saved === 'auto') return saved;
    return 'auto';
  } catch {
    return 'auto';
  }
}

function loadRecentFromStorage(): string[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(STORAGE_RECENT_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === 'string').slice(0, 6) : [];
  } catch {
    return [];
  }
}

function saveRecentToStorage(ids: string[]): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(STORAGE_RECENT_KEY, JSON.stringify(ids.slice(0, 6)));
  } catch {
    // Ignore storage failures
  }
}

function saveAppThemeToStorage(mode: AppThemeMode): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(STORAGE_APP_THEME_KEY, mode);
  } catch {
    // Ignore storage failures
  }
}

function getInitialStageFromUrl(): Stage {
  if (typeof window === 'undefined') return 'pick';
  try {
    const params = new URLSearchParams(window.location.search);
    const view = params.get('view');
    if (view === 'studio' || view === 'mix') return 'mix';
    if (view === 'motion') return 'motion';
    if (view === 'compare') return 'compare';
    if (view === 'export') return 'export';
    if (view === 'docs') return 'docs';
    if (view === 'explore' || view === 'pick') return 'pick';
    // Direct deep links with ?s= or ?b= enter Studio directly
    if (params.has('s') || params.has('b')) return 'mix';
    return 'pick';
  } catch {
    return 'pick';
  }
}

export function loadBucketFromStorage(): Theme[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(STORAGE_BUCKET_KEY);
    if (!raw || raw.length > MAX_BUCKET_BYTES) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    const valid: Theme[] = [];
    for (const item of parsed.slice(0, MAX_BUCKET_ITEMS)) {
      const res = ThemeSchema.safeParse(item);
      if (res.success) {
        valid.push(res.data);
      }
    }
    return valid;
  } catch (err) {
    console.warn('Failed to load bucket from localStorage:', err);
    return [];
  }
}

function saveBucketToStorage(bucket: Theme[]): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(STORAGE_BUCKET_KEY, JSON.stringify(bucket));
  } catch (err) {
    console.warn('Failed to save bucket to localStorage:', err);
  }
}

const DEFAULT_THEME: Theme = {
  styleId: 'bento-grid',
  paletteId: 'bento-midnight',
  fontId: 'plus-jakarta',
  geometry: {
    radius: 24,
    gap: 20,
    borderWidth: 1,
    shadow: 'soft',
    blur: 8,
  },
  motion: 'expressive',
  locks: {
    style: false,
    palette: false,
    font: false,
    geometry: false,
  },
};

const INITIAL_THEME: Theme = parseThemeFromUrl(DEFAULT_THEME);
const INITIAL_STYLES = getAllRegisteredStyles();

export interface StyleLabState {
  theme: Theme;
  hoverPreviewTheme: Theme | null;
  stage: Stage;
  appTheme: AppThemeMode;
  exploreSection: ExploreSection;
  exploreCategory: string;
  selectedResourceId: string | null;
  recentResourceIds: string[];
  studioSection: StudioSection;
  selectedMotionId: string | null;
  activeIndex: number;
  compareList: Theme[];
  bucket: Theme[];
  viewport: 'desktop' | 'tablet' | 'mobile';
  styles: StyleDef[];
  blueprintId: string | null;
  motionProfile: MotionSlotProfile;
  motionReplayKey: number;
  modularBento: {
    columns: 2 | 3 | 4;
    density: 'compact' | 'balanced' | 'spacious';
    upgrades: string[];
  };

  setAppTheme: (mode: AppThemeMode) => void;
  toggleAppTheme: () => void;
  setExploreSection: (section: ExploreSection) => void;
  setExploreCategory: (category: string) => void;
  setSelectedResourceId: (id: string | null) => void;
  setStudioSection: (section: StudioSection) => void;
  setSelectedMotionId: (id: string | null) => void;

  // Blueprint action
  setBlueprint: (blueprintId: string | null) => void;
  setModularBento: (patch: Partial<{ columns: 2 | 3 | 4; density: 'compact' | 'balanced' | 'spacious'; upgrades: string[] }>) => void;
  toggleBentoUpgrade: (upgradeId: string) => void;

  // Tuned Motion Profile Actions
  setMotionSlot: <K extends MotionSlotKey>(slot: K, value: MotionSlotProfile[K]) => void;
  setMotionProfile: (profile: MotionSlotProfile) => void;
  syncMotionToStyle: () => void;
  triggerMotionReplay: () => void;

  // Style Registry actions (for easy extensibility)
  addCustomStyle: (newStyle: StyleDef) => boolean;
  deleteCustomStyle: (styleId: string) => void;
  importCustomStyles: (jsonStr: string) => { success: boolean; count: number; error?: string };
  resetCustomStyles: () => void;

  // Theme Actions
  setStyle: (styleId: string) => void;
  setPalette: (paletteId: string) => void;
  setFont: (fontId: string) => void;
  setGeometry: (geometry: Partial<Geometry>) => void;
  setPaletteOverride: (key: keyof NonNullable<Theme['paletteOverrides']>, hex: string) => void;
  resetPaletteOverrides: () => void;
  setFontOverride: (patch: Partial<NonNullable<Theme['fontOverrides']>>) => void;
  resetThemeOverrides: () => void;
  setMotion: (motion: Theme['motion']) => void;
  setViewport: (vp: 'desktop' | 'tablet' | 'mobile') => void;
  toggleLock: (slot: keyof Theme['locks']) => void;
  setHoverPreviewTheme: (theme: Theme | null) => void;
  shuffle: () => void;
  setStage: (stage: Stage) => void;
  setActiveIndex: (index: number) => void;
  applyThemeDirectly: (newTheme: Theme) => void;

  // Bucket & Compare
  addToBucket: (themeToSave?: Theme) => void;
  removeFromBucket: (index: number) => void;
  addToCompare: (themeToCompare?: Theme) => void;
  removeFromCompare: (index: number) => void;
  clearCompare: () => void;
}

export const useStore = create<StyleLabState>((set, get) => ({
  theme: INITIAL_THEME,
  hoverPreviewTheme: null,
  stage: getInitialStageFromUrl(),
  appTheme: loadAppThemeFromStorage(),
  exploreSection: 'home',
  exploreCategory: 'All',
  selectedResourceId: null,
  recentResourceIds: loadRecentFromStorage(),
  studioSection: 'style',
  selectedMotionId: null,
  activeIndex: Math.max(0, INITIAL_STYLES.findIndex(s => s.id === INITIAL_THEME.styleId)),
  compareList: [INITIAL_THEME],
  bucket: loadBucketFromStorage(),
  viewport: 'desktop',
  styles: INITIAL_STYLES,
  blueprintId: parseBlueprintFromUrl(),
  motionProfile: getRecommendedMotionForStyle(INITIAL_THEME.styleId) ?? DEFAULT_MOTION_PROFILE,
  motionReplayKey: 1,
  modularBento: parseModularBentoFromUrl(),

  setAppTheme: (mode) => {
    saveAppThemeToStorage(mode);
    set({ appTheme: mode });
  },
  toggleAppTheme: () => {
    const effective = resolveEffectiveAppTheme(get().appTheme, get().stage);
    const next: AppThemeMode = effective === 'light' ? 'dark' : 'light';
    saveAppThemeToStorage(next);
    set({ appTheme: next });
  },
  setExploreSection: (exploreSection) => set({ exploreSection }),
  setExploreCategory: (exploreCategory) => set({ exploreCategory }),
  setSelectedResourceId: (selectedResourceId) => {
    if (!selectedResourceId) {
      set({ selectedResourceId: null });
      return;
    }
    const nextRecent = [
      selectedResourceId,
      ...get().recentResourceIds.filter((id) => id !== selectedResourceId),
    ].slice(0, 6);
    saveRecentToStorage(nextRecent);
    set({ selectedResourceId, recentResourceIds: nextRecent });
  },
  setStudioSection: (studioSection) => set({ studioSection }),
  setSelectedMotionId: (selectedMotionId) => set({ selectedMotionId }),

  setModularBento: (patch) => {
    set(state => {
      const nextBento = { ...state.modularBento, ...patch };
      syncThemeToUrl(state.theme, state.blueprintId, nextBento);
      return { modularBento: nextBento };
    });
  },

  toggleBentoUpgrade: (upgradeId) => {
    set(state => {
      const exists = state.modularBento.upgrades.includes(upgradeId);
      const nextBento = {
        ...state.modularBento,
        upgrades: exists
          ? state.modularBento.upgrades.filter(u => u !== upgradeId)
          : [...state.modularBento.upgrades, upgradeId],
      };
      syncThemeToUrl(state.theme, state.blueprintId, nextBento);
      return { modularBento: nextBento };
    });
  },

  setMotionSlot: (slot, value) => {
    set(state => ({
      motionProfile: { ...state.motionProfile, [slot]: value },
      motionReplayKey: slot === 'entrance' ? state.motionReplayKey + 1 : state.motionReplayKey,
    }));
  },

  setMotionProfile: (profile) => {
    set(state => ({
      motionProfile: { ...profile },
      motionReplayKey: state.motionReplayKey + 1,
    }));
  },

  syncMotionToStyle: () => {
    set(state => ({
      motionProfile: getRecommendedMotionForStyle(state.theme.styleId),
      motionReplayKey: state.motionReplayKey + 1,
    }));
  },

  triggerMotionReplay: () => {
    set(state => ({ motionReplayKey: state.motionReplayKey + 1 }));
  },

  setBlueprint: (blueprintId: string | null) => {
    if (!blueprintId) {
      set({ blueprintId: null });
      syncThemeToUrl(get().theme, null, get().modularBento);
      return;
    }

    const bp = getBlueprintById(blueprintId);
    if (!bp) {
      set({ blueprintId });
      syncThemeToUrl(get().theme, blueprintId, get().modularBento);
      return;
    }

    // Defaults, not locks: apply suggested tokens to unlocked slots only
    const locks = get().theme.locks;
    const currentTheme = get().theme;

    const nextTheme: Theme = {
      ...currentTheme,
      fontId: locks.font ? currentTheme.fontId : bp.defaults.fontId,
      geometry: locks.geometry ? currentTheme.geometry : { ...bp.defaults.geometry },
      motion: bp.defaults.motion || currentTheme.motion,
    };

    set({ 
      blueprintId,
      theme: nextTheme 
    });
    syncThemeToUrl(nextTheme, blueprintId, get().modularBento);
  },

  // Add a custom style and persist it
  addCustomStyle: (newStyle: StyleDef) => {
    const validated = parseValidStyleDef(newStyle);
    if (!validated) return false;
    const styleWithFlag: StyleDef = { ...validated, isCustom: true };
    const currentCustom = loadCustomStylesFromStorage();
    const updatedCustom = [
      ...currentCustom.filter(s => s.id !== styleWithFlag.id),
      styleWithFlag,
    ].slice(-MAX_CUSTOM_STYLES);
    saveCustomStylesToStorage(updatedCustom);

    const mergedStyles = getAllRegisteredStyles();
    set({ styles: mergedStyles });

    // Automatically select the new style
    get().setStyle(styleWithFlag.id);
    return true;
  },

  // Delete a custom style
  deleteCustomStyle: (styleId: string) => {
    const currentCustom = loadCustomStylesFromStorage();
    const updatedCustom = currentCustom.filter(s => s.id !== styleId);
    saveCustomStylesToStorage(updatedCustom);

    const mergedStyles = getAllRegisteredStyles();
    const currentTheme = get().theme;
    
    // If deleted style was active, switch to first style
    if (currentTheme.styleId === styleId) {
      const fallbackStyle = mergedStyles[0];
      set({ styles: mergedStyles });
      if (fallbackStyle) {
        get().setStyle(fallbackStyle.id);
      }
    } else {
      set({ styles: mergedStyles });
    }
  },

  // Import one or multiple styles from JSON
  importCustomStyles: (jsonStr: string) => {
    try {
      if (typeof jsonStr !== 'string' || jsonStr.length > MAX_CUSTOM_IMPORT_BYTES) {
        return { success: false, count: 0, error: 'Import payload exceeds 128 KB limit.' };
      }
      const parsed = JSON.parse(jsonStr);
      const itemsToImport = Array.isArray(parsed) ? parsed : [parsed];
      const validStyles: StyleDef[] = [];

      for (const item of itemsToImport.slice(0, MAX_CUSTOM_STYLES)) {
        const parsedStyle = parseValidStyleDef(item);
        if (parsedStyle) {
          validStyles.push({ ...parsedStyle, isCustom: true });
        }
      }

      if (validStyles.length === 0) {
        return { success: false, count: 0, error: 'No valid StyleDef found in JSON.' };
      }

      const currentCustom = loadCustomStylesFromStorage();
      const validIds = new Set(validStyles.map(v => v.id));
      const updatedCustom = [
        ...currentCustom.filter(c => !validIds.has(c.id)),
        ...validStyles,
      ].slice(-MAX_CUSTOM_STYLES);
      saveCustomStylesToStorage(updatedCustom);

      const mergedStyles = getAllRegisteredStyles();
      set({ styles: mergedStyles });
      get().setStyle(validStyles[0].id);

      return { success: true, count: validStyles.length };
    } catch (err: any) {
      return { success: false, count: 0, error: err.message || 'JSON parse failed' };
    }
  },

  // Reset custom styles back to original registered defaults
  resetCustomStyles: () => {
    saveCustomStylesToStorage([]);
    const defaultStyles = getAllRegisteredStyles();
    set({ styles: defaultStyles });
    get().setStyle(defaultStyles[0].id);
  },

  setStyle: (styleId: string) => {
    const styles = get().styles;
    const style = styles.find(s => s.id === styleId) || styles[0];
    if (!style) return;

    set(state => {
      const locks = state.theme.locks;
      const nextTheme: Theme = {
        ...state.theme,
        styleId: style.id,
        paletteId: locks.palette ? state.theme.paletteId : style.defaults.paletteId,
        fontId: locks.font ? state.theme.fontId : style.defaults.fontId,
        geometry: locks.geometry ? state.theme.geometry : { ...style.defaults.geometry },
        paletteOverrides: locks.palette ? state.theme.paletteOverrides : undefined,
        fontOverrides: locks.font ? state.theme.fontOverrides : undefined,
      };

      syncThemeToUrl(nextTheme, state.blueprintId, state.modularBento);
      const styleIdx = styles.findIndex(s => s.id === style.id);

      return {
        theme: nextTheme,
        activeIndex: styleIdx !== -1 ? styleIdx : state.activeIndex,
        motionProfile: getRecommendedMotionForStyle(style.id),
      };
    });
  },

  setPalette: (paletteId: string) => {
    set(state => {
      const nextTheme: Theme = {
        ...state.theme,
        paletteId,
        paletteOverrides: undefined,
      };
      syncThemeToUrl(nextTheme, state.blueprintId, state.modularBento);
      return { theme: nextTheme };
    });
  },

  setFont: (fontId: string) => {
    set(state => {
      const nextTheme: Theme = {
        ...state.theme,
        fontId,
        fontOverrides: undefined,
      };
      syncThemeToUrl(nextTheme, state.blueprintId, state.modularBento);
      return { theme: nextTheme };
    });
  },

  setGeometry: (geometryUpdate: Partial<Geometry>) => {
    set(state => {
      const nextTheme: Theme = {
        ...state.theme,
        geometry: {
          ...state.theme.geometry,
          ...geometryUpdate,
        },
      };
      syncThemeToUrl(nextTheme, state.blueprintId, state.modularBento);
      return { theme: nextTheme };
    });
  },

  setPaletteOverride: (key, hex) => {
    if (!/^#[0-9A-Fa-f]{6}$/.test(hex.trim())) return;
    set(state => {
      const nextTheme: Theme = {
        ...state.theme,
        paletteOverrides: {
          ...(state.theme.paletteOverrides ?? {}),
          [key]: hex.trim(),
        },
      };
      syncThemeToUrl(nextTheme, state.blueprintId, state.modularBento);
      return { theme: nextTheme };
    });
  },

  resetPaletteOverrides: () => {
    set(state => {
      const nextTheme: Theme = {
        ...state.theme,
        paletteOverrides: undefined,
      };
      syncThemeToUrl(nextTheme, state.blueprintId, state.modularBento);
      return { theme: nextTheme };
    });
  },

  setFontOverride: (patch) => {
    set(state => {
      const nextTheme: Theme = {
        ...state.theme,
        fontOverrides: {
          ...(state.theme.fontOverrides ?? {}),
          ...patch,
        },
      };
      syncThemeToUrl(nextTheme, state.blueprintId, state.modularBento);
      return { theme: nextTheme };
    });
  },

  resetThemeOverrides: () => {
    set(state => {
      const nextTheme: Theme = {
        ...state.theme,
        paletteOverrides: undefined,
        fontOverrides: undefined,
      };
      syncThemeToUrl(nextTheme, state.blueprintId, state.modularBento);
      return { theme: nextTheme };
    });
  },

  setMotion: (motion: Theme['motion']) => {
    set(state => {
      const nextTheme: Theme = {
        ...state.theme,
        motion,
      };
      syncThemeToUrl(nextTheme, state.blueprintId, state.modularBento);
      return { theme: nextTheme };
    });
  },

  setViewport: (viewport: 'desktop' | 'tablet' | 'mobile') => set({ viewport }),

  toggleLock: (slot: keyof Theme['locks']) => {
    set(state => ({
      theme: {
        ...state.theme,
        locks: {
          ...state.theme.locks,
          [slot]: !state.theme.locks[slot],
        },
      },
    }));
  },

  setHoverPreviewTheme: (hoverTheme: Theme | null) => set({ hoverPreviewTheme: hoverTheme }),

  shuffle: () => {
    set(state => {
      const locks = state.theme.locks;
      const currentStyles = state.styles;
      let nextStyleId = state.theme.styleId;
      let nextPaletteId = state.theme.paletteId;
      let nextFontId = state.theme.fontId;
      let nextGeometry = { ...state.theme.geometry };

      // 1. Shuffle Style if unlocked
      if (!locks.style && currentStyles.length > 0) {
        const randStyle = currentStyles[Math.floor(Math.random() * currentStyles.length)];
        nextStyleId = randStyle.id;
      }

      // 2. Shuffle Palette if unlocked (Strict WCAG AA check)
      if (!locks.palette) {
        const validPalettes = PALETTES.filter(p => contrast(p.bg, p.text) >= 4.5);
        const randPalette = validPalettes[Math.floor(Math.random() * validPalettes.length)];
        nextPaletteId = randPalette.id;
      }

      // 3. Shuffle Font if unlocked
      if (!locks.font) {
        const randFont = FONT_PAIRS[Math.floor(Math.random() * FONT_PAIRS.length)];
        nextFontId = randFont.id;
      }

      // 4. Shuffle Geometry if unlocked
      if (!locks.geometry) {
        const randPreset = GEOMETRY_PRESETS[Math.floor(Math.random() * GEOMETRY_PRESETS.length)];
        nextGeometry = { ...randPreset.geometry };
      }

      const nextTheme: Theme = {
        ...state.theme,
        styleId: nextStyleId,
        paletteId: nextPaletteId,
        fontId: nextFontId,
        geometry: nextGeometry,
        paletteOverrides: locks.palette ? state.theme.paletteOverrides : undefined,
        fontOverrides: locks.font ? state.theme.fontOverrides : undefined,
      };

      syncThemeToUrl(nextTheme, state.blueprintId, state.modularBento);
      const styleIdx = currentStyles.findIndex(s => s.id === nextStyleId);

      return {
        theme: nextTheme,
        activeIndex: styleIdx !== -1 ? styleIdx : state.activeIndex,
        motionProfile: getRecommendedMotionForStyle(nextTheme.styleId),
      };
    });
  },

  setStage: (stage: Stage) => set({ stage }),
  setActiveIndex: (activeIndex: number) => set({ activeIndex }),

  applyThemeDirectly: (newTheme: Theme) => {
    syncThemeToUrl(newTheme, get().blueprintId, get().modularBento);
    const styles = get().styles;
    const styleIdx = styles.findIndex(s => s.id === newTheme.styleId);
    set({
      theme: newTheme,
      activeIndex: styleIdx !== -1 ? styleIdx : 0,
      motionProfile: getRecommendedMotionForStyle(newTheme.styleId),
      stage: 'mix',
    });
  },

  addToBucket: (themeToSave?: Theme) => {
    const currentTheme = themeToSave || get().theme;
    const bucket = get().bucket;
    // Don't duplicate if exact combo already in bucket
    const exists = bucket.some(
      b =>
        b.styleId === currentTheme.styleId &&
        b.paletteId === currentTheme.paletteId &&
        b.fontId === currentTheme.fontId &&
        b.geometry.radius === currentTheme.geometry.radius
    );
    if (!exists) {
      const updated = [currentTheme, ...bucket].slice(0, MAX_BUCKET_ITEMS);
      saveBucketToStorage(updated);
      set({ bucket: updated });
    }
  },

  removeFromBucket: (index: number) => {
    const updated = get().bucket.filter((_, i) => i !== index);
    saveBucketToStorage(updated);
    set({ bucket: updated });
  },

  addToCompare: (themeToCompare?: Theme) => {
    const currentTheme = themeToCompare || get().theme;
    const compareList = get().compareList;
    if (compareList.length >= 3) return; // max 3
    const exists = compareList.some(
      c =>
        c.styleId === currentTheme.styleId &&
        c.paletteId === currentTheme.paletteId &&
        c.fontId === currentTheme.fontId
    );
    if (!exists) {
      set({ compareList: [...compareList, currentTheme] });
    }
  },

  removeFromCompare: (index: number) => {
    const updated = get().compareList.filter((_, i) => i !== index);
    set({ compareList: updated });
  },

  clearCompare: () => {
    set({ compareList: [] });
  },
}));
