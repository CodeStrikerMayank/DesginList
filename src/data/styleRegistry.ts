import { StyleDef } from '@/types';
import { STYLES as BUILTIN_STYLES } from './styles';
import { CODE_CUSTOM_STYLES } from './customStyles';
import { getBlueprintsAsStyles } from './blueprints';
import { sanitizeCss } from '@/theme/sanitize';
import { StyleDefSchema } from '../../core/schemas';

export const CUSTOM_STYLES_STORAGE_KEY = 'stylelab_custom_designs_v1';
export const MAX_CUSTOM_STYLES = 50;
export const MAX_CUSTOM_IMPORT_BYTES = 128 * 1024;

let cachedReservedIds: Set<string> | null = null;
function getReservedStyleIds(): Set<string> {
  if (!cachedReservedIds) {
    cachedReservedIds = new Set([
      ...BUILTIN_STYLES.map((s) => s.id),
      ...CODE_CUSTOM_STYLES.map((s) => s.id),
      ...getBlueprintsAsStyles().map((s) => s.id),
    ]);
  }
  return cachedReservedIds;
}

/**
 * Standard structural personality archetypes available for styles.
 * These map to rules in variants.css or token-driven defaults.
 */
export const ARCHETYPE_VARIANTS = [
  { id: 'bento-grid', label: 'Bento Grid', desc: 'Rounded modular tiles with micro-borders' },
  { id: 'neo-brutalism', label: 'Neo-Brutalism', desc: 'Thick black borders, hard offset shadows, bold type' },
  { id: 'glassmorphism', label: 'Glassmorphism', desc: 'Frosted glass with backdrop blur and translucency' },
  { id: 'minimalism', label: 'Minimalism', desc: 'High whitespace, quiet borders, calm typography' },
  { id: 'swiss-design', label: 'Swiss / Bauhaus', desc: 'Strict grid alignment, asymmetric scale, functional' },
  { id: 'neumorphism', label: 'Neumorphism', desc: 'Soft dual shadows extruded from surface' },
  { id: 'claymorphism', label: 'Claymorphism', desc: 'Inflated 3D rounded depth with double inset glow' },
  { id: 'cyberpunk', label: 'Cyberpunk', desc: 'Neon edge glow, angular aesthetics, futuristic grit' },
  { id: 'editorial-design', label: 'Editorial Magazine', desc: 'Refined serif elegance, delicate rules' },
  { id: 'retro-terminal', label: 'Retro Terminal', desc: 'Monospace, CRT scanline glow, vintage computer' },
  { id: 'aurora', label: 'Aurora Gradient', desc: 'Dreamy chromatic blur meshes and ambient lighting' },
  { id: 'standard', label: 'Token-Driven', desc: 'Clean baseline driven purely by tokens' },
] as const;

/**
 * Helper to easily define a new style in code with smart defaults.
 * Use this when adding new designs in code so you don't need to specify everything.
 */
export function defineStyle(options: {
  name: string;
  id?: string;
  category?: string;
  tagline: string;
  paletteId?: string;
  fontId?: string;
  geometry?: Partial<StyleDef['defaults']['geometry']>;
  rules?: string[];
  bestFor?: string[];
  variant?: string;
  customCss?: string;
}): StyleDef {
  const generatedId =
    options.id ||
    options.name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '') ||
    'custom-style';

  return {
    id: generatedId.slice(0, 64),
    name: options.name,
    category: options.category || 'Custom & Experimental',
    tagline: options.tagline,
    defaults: {
      paletteId: options.paletteId || 'bento-midnight',
      fontId: options.fontId || 'inter-modern',
      geometry: {
        radius: options.geometry?.radius ?? 16,
        gap: options.geometry?.gap ?? 16,
        borderWidth: options.geometry?.borderWidth ?? 1,
        shadow: options.geometry?.shadow ?? 'soft',
        blur: options.geometry?.blur ?? 0,
      },
    },
    rules: options.rules || [
      'Clean modern hierarchy and responsive layout',
      'Balanced typographic scale with purposeful contrast',
      'Consistent geometry and border treatment',
    ],
    bestFor: options.bestFor || ['Modern web apps', 'Landing pages', 'Portfolios'],
    variant: options.variant || 'bento-grid',
    customCss: options.customCss ? sanitizeCss(options.customCss) || undefined : undefined,
  };
}

/**
 * Load custom user-created styles from localStorage
 */
export function loadCustomStylesFromStorage(): StyleDef[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(CUSTOM_STYLES_STORAGE_KEY);
    if (!raw || raw.length > MAX_CUSTOM_IMPORT_BYTES) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];

    // Strict Zod schema validation + allowlist CSS sanitization
    const validated: StyleDef[] = [];
    for (const item of parsed.slice(0, MAX_CUSTOM_STYLES)) {
      const style = parseValidStyleDef(item);
      if (style) {
        validated.push({ ...style, isCustom: true });
      }
    }
    return validated;
  } catch (err) {
    console.warn('Failed to load custom styles from localStorage:', err);
    return [];
  }
}

/**
 * Save custom user-created styles to localStorage
 */
export function saveCustomStylesToStorage(customStyles: StyleDef[]): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(CUSTOM_STYLES_STORAGE_KEY, JSON.stringify(customStyles));
  } catch (err) {
    console.warn('Failed to save custom styles to localStorage:', err);
  }
}

/**
 * Get all available styles: built-ins + custom styles from storage
 */
export function getAllRegisteredStyles(): StyleDef[] {
  const storageCustom = loadCustomStylesFromStorage();
  
  // Combine builtins + code custom styles + blueprints
  const baseStyles = [...BUILTIN_STYLES, ...CODE_CUSTOM_STYLES, ...getBlueprintsAsStyles()];
  
  // Storage custom overrides or appends
  const storageIds = new Set(storageCustom.map(c => c.id));
  const filteredBase = baseStyles.filter(b => !storageIds.has(b.id));
  
  return [...filteredBase, ...storageCustom];
}

/**
 * Dynamically derive all category names from current styles list
 */
export function getCategoriesFromStyles(styles: StyleDef[]): string[] {
  const categories = new Set<string>();
  styles.forEach(s => {
    if (s.category) categories.add(s.category);
  });
  return ['All', ...Array.from(categories)];
}

/**
 * Validate and normalize a style definition object with Zod (for imports and storage).
 */
export function parseValidStyleDef(obj: unknown): StyleDef | null {
  if (!obj || typeof obj !== 'object' || Array.isArray(obj)) return null;
  const candidate = obj as Record<string, unknown>;
  const fallbackId =
    typeof candidate.name === 'string'
      ? candidate.name
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/(^-|-$)/g, '')
          .slice(0, 64) || 'custom-style'
      : undefined;

  const resolvedId =
    typeof candidate.id === 'string' && candidate.id.trim() ? candidate.id.trim() : fallbackId;
  if (!resolvedId || getReservedStyleIds().has(resolvedId)) {
    return null;
  }

  // Extract explicit fields only before Zod validation (never spread untrusted keys)
  const rawDefaults =
    candidate.defaults && typeof candidate.defaults === 'object' && !Array.isArray(candidate.defaults)
      ? (candidate.defaults as Record<string, unknown>)
      : undefined;
  const rawGeo =
    rawDefaults?.geometry &&
    typeof rawDefaults.geometry === 'object' &&
    !Array.isArray(rawDefaults.geometry)
      ? (rawDefaults.geometry as Record<string, unknown>)
      : undefined;

  const normalized = {
    id: resolvedId,
    name: candidate.name,
    category: candidate.category,
    tagline: candidate.tagline,
    defaults: rawDefaults
      ? {
          paletteId: rawDefaults.paletteId,
          fontId: rawDefaults.fontId,
          geometry: rawGeo
            ? {
                radius: rawGeo.radius,
                gap: rawGeo.gap,
                borderWidth: rawGeo.borderWidth,
                shadow: rawGeo.shadow,
                blur: rawGeo.blur,
              }
            : undefined,
        }
      : undefined,
    rules:
      Array.isArray(candidate.rules) && candidate.rules.length > 0
        ? candidate.rules
        : ['Clean modern hierarchy'],
    bestFor:
      Array.isArray(candidate.bestFor) && candidate.bestFor.length > 0
        ? candidate.bestFor
        : ['Web applications'],
    variant:
      typeof candidate.variant === 'string' && candidate.variant.trim()
        ? candidate.variant.trim()
        : 'standard',
    isCustom: typeof candidate.isCustom === 'boolean' ? candidate.isCustom : undefined,
    customCss: typeof candidate.customCss === 'string' ? candidate.customCss : undefined,
  };

  const result = StyleDefSchema.safeParse(normalized);
  if (!result.success) return null;

  const safeCss =
    typeof result.data.customCss === 'string' && result.data.customCss.trim()
      ? sanitizeCss(result.data.customCss)
      : '';

  return {
    ...result.data,
    customCss: safeCss || undefined,
  };
}

export function isValidStyleDef(obj: unknown): obj is StyleDef {
  return parseValidStyleDef(obj) !== null;
}
