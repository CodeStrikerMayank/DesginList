/**
 * Security & Sanitization Utilities
 * Strict allowlist CSS declaration parser (no dangerouslySetInnerHTML, no url(), no @import).
 */

const ALLOWED_CSS_PROPERTIES = new Set([
  'background',
  'background-color',
  'color',
  'border-color',
  'border-width',
  'border-radius',
  'box-shadow',
  'letter-spacing',
  'opacity',
  'backdrop-filter',
  'font-weight',
]);

const CUSTOM_PROP_RE = /^--[a-z0-9-]{1,40}$/;
const UNSAFE_CSS_VALUE_RE = /(url\s*\(|@import|expression\s*\(|javascript:|vbscript:|livescript:|data:|[<>{};\\])/i;
const SAFE_CSS_VALUE_RE = /^[a-zA-Z0-9\s#(),.%+\-*/:'"_]+$/;

/**
 * Parses raw custom CSS into an allowlisted map of safe CSS properties/values.
 * Strips selectors/blocks and drops any non-allowlisted property or unsafe value.
 */
export function parseSafeCustomCss(rawCss: string | undefined): Record<string, string> {
  if (!rawCss || typeof rawCss !== 'string') return {};

  const cleaned = rawCss.replace(/\0/g, '').slice(0, 4096);
  // Extract declaration body if wrapped in a single selector block like ".theme-scope { ... }"
  const braceMatch = cleaned.match(/\{([\s\S]*)\}/);
  const body = braceMatch ? braceMatch[1] : cleaned;

  const result: Record<string, string> = {};
  for (const decl of body.split(';')) {
    const colonIdx = decl.indexOf(':');
    if (colonIdx <= 0) continue;

    const rawProp = decl.slice(0, colonIdx).trim().toLowerCase();
    const rawVal = decl.slice(colonIdx + 1).trim();

    if (!rawProp || !rawVal || rawVal.length > 160) continue;
    const isAllowedProp = CUSTOM_PROP_RE.test(rawProp) || ALLOWED_CSS_PROPERTIES.has(rawProp);
    if (!isAllowedProp) continue;
    if (UNSAFE_CSS_VALUE_RE.test(rawVal) || !SAFE_CSS_VALUE_RE.test(rawVal)) continue;

    const key = rawProp.startsWith('--')
      ? rawProp
      : rawProp.replace(/-([a-z])/g, (_, ch: string) => ch.toUpperCase());
    result[key] = rawVal;
  }

  return result;
}

/**
 * Re-serializes allowlisted declarations back to a canonical safe CSS string.
 */
export function sanitizeCss(rawCss: string | undefined): string {
  const safeMap = parseSafeCustomCss(rawCss);
  return Object.entries(safeMap)
    .map(([k, v]) => {
      const cssProp = k.startsWith('--')
        ? k
        : k.replace(/[A-Z]/g, (m) => `-${m.toLowerCase()}`);
      return `${cssProp}: ${v};`;
    })
    .join(' ');
}

/**
 * Sanitizes plain text strings against XSS injection
 */
export function sanitizeString(input: unknown, maxLength = 256): string {
  if (typeof input !== 'string') return '';
  return input
    .replace(/[<>'"&]/g, (char) => {
      switch (char) {
        case '<': return '&lt;';
        case '>': return '&gt;';
        case "'": return '&#39;';
        case '"': return '&quot;';
        case '&': return '&amp;';
        default: return char;
      }
    })
    .slice(0, maxLength);
}

/**
 * Safe bounds clamp for numbers (prevents memory exhaustion or rendering overflow)
 */
export function clamp(val: number, min: number, max: number): number {
  if (isNaN(val)) return min;
  return Math.min(Math.max(val, min), max);
}
