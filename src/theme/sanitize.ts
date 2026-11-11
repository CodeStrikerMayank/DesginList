/**
 * Security & Sanitization Utilities
 * Prevents Cross-Site Scripting (XSS), CSS injection, and prototype pollution
 */

/**
 * Strips HTML tags, script delimiters, expressions, and dangerous protocols from CSS
 */
export function sanitizeCss(rawCss: string | undefined): string {
  if (!rawCss || typeof rawCss !== 'string') return '';

  return rawCss
    // Strip HTML opening/closing tags (e.g. </style>, <script>)
    .replace(/<\/?[^>]+(>|$)/gi, '')
    // Block javascript: and vbscript: execution in CSS properties
    .replace(/(javascript|vbscript|livescript)\s*:/gi, '')
    // Block CSS expressions (IE legacy vector)
    .replace(/expression\s*\(/gi, '')
    // Block @import directives to prevent pulling untrusted remote stylesheets
    .replace(/@import\s+[^;]+;/gi, '')
    // Block behavior property (legacy HTC execution)
    .replace(/behavior\s*:[^;]+;/gi, '')
    // Remove null bytes
    .replace(/\0/g, '')
    .trim();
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

