/**
 * Security & Sanitization Utilities
 * Strict allowlist CSS declaration parser (no dangerouslySetInnerHTML, no url(), no @import, no image-set()).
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

// Core structural tokens cannot be hijacked via custom CSS overrides
const PROTECTED_SYSTEM_VARS = new Set([
  '--bg',
  '--surface',
  '--surface2',
  '--text',
  '--muted',
  '--border',
  '--radius',
  '--gap',
  '--border-w',
  '--shadow',
  '--blur',
  '--font-heading',
  '--font-body',
  '--font-mono',
  '--heading-weight',
  '--body-weight',
  '--tracking',
]);

const CUSTOM_PROP_RE = /^--[a-z0-9-]{1,40}$/;
const UNSAFE_CSS_VALUE_RE =
  /(url\s*\(|image-set\s*\(|-webkit-image-set\s*\(|image\s*\(|cross-fade\s*\(|src\s*\(|@import|expression\s*\(|javascript:|vbscript:|livescript:|data:|https?:|\/\/|var\s*\(|\/\*|\*\/|[<>{};\\'"\r\n])/i;
const SAFE_CSS_VALUE_RE = /^[a-zA-Z0-9\s#(),.%+\-*/:_]+$/;
const SAFE_COLOR_VALUE_RE =
  /^(#[0-9A-Fa-f]{3,8}|rgba?\(\s*\d{1,3}\s*,\s*\d{1,3}\s*,\s*\d{1,3}(?:\s*,\s*(?:0|1|0?\.\d{1,4}))?\s*\))$/;
const SAFE_BACKDROP_RE = /^blur\(\s*(\d{1,2})px\s*\)$/i;

function extractSingleDeclarationBody(cleaned: string): string | null {
  const firstOpen = cleaned.indexOf('{');
  const firstClose = cleaned.indexOf('}');
  if (firstOpen === -1 && firstClose === -1) {
    return cleaned;
  }
  const lastOpen = cleaned.lastIndexOf('{');
  const lastClose = cleaned.lastIndexOf('}');
  // Only permit a single top-level selector block; never span multiple { ... } blocks
  if (
    firstOpen !== -1 &&
    firstClose > firstOpen &&
    firstOpen === lastOpen &&
    firstClose === lastClose
  ) {
    return cleaned.slice(firstOpen + 1, firstClose);
  }
  return null;
}

/**
 * Parses raw custom CSS into an allowlisted map of safe CSS properties/values.
 * Rejects comments, multiple blocks, external image functions, quotes, and protected system tokens.
 */
export function parseSafeCustomCss(rawCss: string | undefined): Record<string, string> {
  if (!rawCss || typeof rawCss !== 'string') return {};

  const cleaned = rawCss.replace(/\0/g, '').slice(0, 4096).trim();
  const body = extractSingleDeclarationBody(cleaned);
  if (!body) return {};

  const result: Record<string, string> = {};
  for (const decl of body.split(';')) {
    const colonIdx = decl.indexOf(':');
    if (colonIdx <= 0) continue;

    const rawProp = decl.slice(0, colonIdx).trim().toLowerCase();
    const rawVal = decl.slice(colonIdx + 1).trim();

    if (!rawProp || !rawVal || rawVal.length > 160) continue;
    if (UNSAFE_CSS_VALUE_RE.test(rawVal) || !SAFE_CSS_VALUE_RE.test(rawVal)) continue;

    if (CUSTOM_PROP_RE.test(rawProp)) {
      if (PROTECTED_SYSTEM_VARS.has(rawProp)) continue;
      if ((rawProp === '--accent' || rawProp === '--accent2') && !SAFE_COLOR_VALUE_RE.test(rawVal)) {
        continue;
      }
      result[rawProp] = rawVal;
      continue;
    }

    if (!ALLOWED_CSS_PROPERTIES.has(rawProp)) continue;

    if (rawProp === 'backdrop-filter') {
      const m = rawVal.match(SAFE_BACKDROP_RE);
      if (!m || Number(m[1]) > 32) continue;
    }

    if (rawProp === 'box-shadow') {
      // Bound shadow layers to prevent compositor DoS
      if (rawVal.split(',').length > 3) continue;
    }

    const key = rawProp.replace(/-([a-z])/g, (_, ch: string) => ch.toUpperCase());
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
