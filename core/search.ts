import type { DesignIndex, EnrichedStyle, FontPairMeta } from './types.js';
import { resolveStyleEntry, sanitizeSafeText } from './compose.js';

export function tokenizeQuery(raw: string): string[] {
  const bounded = raw.slice(0, 200).toLowerCase();
  const seen = new Set<string>();
  for (const part of bounded.split(/[^a-z0-9]+/)) {
    const t = part.trim();
    if (t.length >= 2) {
      seen.add(t);
      if (seen.size >= 20) break;
    }
  }
  return Array.from(seen);
}

export type StyleSearchHit = {
  numId: string;
  id: string;
  name: string;
  family: string;
  tagline: string;
  best_for: string;
  palette: string[];
  typefaces: string[];
  score: number;
};

export type StyleSearchResult = {
  results: StyleSearchHit[];
  hint?: string;
};

export function searchStyles(
  index: DesignIndex,
  query: string,
  opts: { family?: string; limit?: number } = {}
): StyleSearchResult {
  const rawLimit = typeof opts.limit === 'number' && Number.isFinite(opts.limit) ? opts.limit : 5;
  const limit = Math.min(Math.max(Math.floor(rawLimit), 1), 10);
  const safeQuery = query.slice(0, 200);
  const tokens = tokenizeQuery(safeQuery);
  const normalizedQuery = safeQuery.trim().toLowerCase();

  let pool = index.dataset.styles;
  if (opts.family) {
    const fam = opts.family.slice(0, 60).trim().toLowerCase();
    pool = pool.filter((s) => s.category.toLowerCase().includes(fam));
  }

  if (tokens.length === 0 && !normalizedQuery) {
    return {
      results: [],
      hint: 'Provide a descriptive keyword (e.g. "fintech dashboard", "luxury serif", "retro terminal") or call list_styles.',
    };
  }

  const scored: Array<{ style: EnrichedStyle; score: number }> = [];

  for (const s of pool) {
    const nameL = s.name.toLowerCase();
    const slugL = s.id.toLowerCase();
    const familyL = s.category.toLowerCase();
    const taglineL = s.tagline.toLowerCase();
    const bestForL = s.best_for_text.toLowerCase();
    const whatL = s.what_it_means.toLowerCase();
    const movesL = s.signature_moves.join(' ').toLowerCase();
    const rulesL = s.rules.join(' ').toLowerCase();
    const typefacesL = s.typefaces.join(' ').toLowerCase();

    let score = 0;
    let matchedTokens = 0;

    if (normalizedQuery.length >= 2) {
      if (slugL === normalizedQuery || nameL === normalizedQuery) score += 30;
      else if (nameL.includes(normalizedQuery)) score += 14;
      if (bestForL.includes(normalizedQuery)) score += 10;
      if (taglineL.includes(normalizedQuery)) score += 8;
    }

    for (const tok of tokens) {
      let tokScore = 0;
      if (slugL === tok || nameL === tok) tokScore += 16;
      else if (nameL.includes(tok) || slugL.includes(tok)) tokScore += 10;
      if (bestForL.includes(tok)) tokScore += 7;
      if (taglineL.includes(tok)) tokScore += 6;
      if (whatL.includes(tok)) tokScore += 4;
      if (movesL.includes(tok) || rulesL.includes(tok)) tokScore += 3;
      if (typefacesL.includes(tok)) tokScore += 3;
      if (familyL.includes(tok)) tokScore += 2;

      if (tokScore > 0) {
        matchedTokens += 1;
        score += tokScore;
      }
    }

    if (score > 0 && (matchedTokens > 0 || tokens.length === 0)) {
      if (tokens.length > 1 && matchedTokens === tokens.length) {
        score += 8;
      }
      scored.push({ style: s, score });
    }
  }

  scored.sort((a, b) => b.score - a.score || a.style.numId.localeCompare(b.style.numId));
  const results = scored.slice(0, limit).map(({ style: s, score }) => ({
    numId: s.numId,
    id: s.id,
    name: s.name,
    family: s.category,
    tagline: s.tagline,
    best_for: s.best_for_text,
    palette: [...s.paletteHexes],
    typefaces: [...s.typefaces],
    score,
  }));

  if (results.length === 0) {
    const safeEcho = sanitizeSafeText(safeQuery, 60).replace(/["\\]/g, '');
    return {
      results: [],
      hint: `No styles matched "${safeEcho}". Try broader keywords (e.g. "minimal", "dashboard", "retro", "editorial") or call list_styles to browse all 28 styles.`,
    };
  }

  return { results };
}

export type FontPairingSuggestion = {
  matchedBy: 'style' | 'mood';
  style?: { id: string; name: string; defaultFontId: string };
  primary: FontPairMeta[];
  alternatives: FontPairMeta[];
  hint?: string;
};

const MOOD_FONT_MAP: Array<{ keywords: string[]; fontIds: string[] }> = [
  { keywords: ['luxury', 'editorial', 'magazine', 'serif', 'heritage', 'elegant', 'fashion'], fontIds: ['playfair-editorial', 'cinzel-luxury', 'source-serif-literary', 'fraunces-warm'] },
  { keywords: ['minimal', 'clean', 'swiss', 'saas', 'modern', 'bento', 'product'], fontIds: ['inter-modern', 'plus-jakarta', 'dm-sans', 'outfit-contemporary'] },
  { keywords: ['bold', 'brutal', 'brutalist', 'loud', 'punchy', 'expressive', 'maximal', 'y2k'], fontIds: ['syne-expressive', 'bricolage-punchy', 'space-grotesk'] },
  { keywords: ['retro', 'terminal', 'code', 'developer', 'cyber', 'arcade', 'pixel', 'mono'], fontIds: ['jetbrains-terminal', 'ibm-plex-retro', 'pixel-arcade', 'space-grotesk'] },
  { keywords: ['warm', 'organic', 'boho', 'wabi', 'craft', 'friendly', 'playful'], fontIds: ['fraunces-warm', 'dm-sans', 'bricolage-punchy'] },
];

export function suggestFontPairings(
  index: DesignIndex,
  styleIdOrMood: string
): FontPairingSuggestion {
  const safeInput = styleIdOrMood.slice(0, 80);
  const byStyle = resolveStyleEntry(index, safeInput);
  if (byStyle) {
    const defaultFont = index.fontsById.get(byStyle.defaults.fontId);
    const tokens = tokenizeQuery(`${byStyle.category} ${byStyle.name} ${byStyle.typefaces.join(' ')}`);
    const relatedIds = new Set<string>();
    for (const rule of MOOD_FONT_MAP) {
      if (rule.keywords.some((k) => tokens.some((t) => t.includes(k) || k.includes(t)))) {
        rule.fontIds.forEach((id) => relatedIds.add(id));
      }
    }
    const alternatives = Array.from(relatedIds)
      .filter((id) => id !== byStyle.defaults.fontId)
      .map((id) => index.fontsById.get(id))
      .filter((f): f is FontPairMeta => Boolean(f))
      .slice(0, 4);

    return {
      matchedBy: 'style',
      style: { id: byStyle.id, name: byStyle.name, defaultFontId: byStyle.defaults.fontId },
      primary: defaultFont ? [defaultFont] : [],
      alternatives,
    };
  }

  const tokens = tokenizeQuery(safeInput);
  const scoredFonts = new Map<string, number>();

  for (const rule of MOOD_FONT_MAP) {
    const hits = rule.keywords.filter((k) => tokens.some((t) => t.includes(k) || k.includes(t))).length;
    if (hits > 0) {
      rule.fontIds.forEach((id, idx) => {
        scoredFonts.set(id, (scoredFonts.get(id) ?? 0) + hits * 10 - idx);
      });
    }
  }

  for (const font of index.dataset.fonts) {
    const hay = `${font.id} ${font.name} ${font.heading} ${font.body}`.toLowerCase();
    for (const t of tokens) {
      if (hay.includes(t)) {
        scoredFonts.set(font.id, (scoredFonts.get(font.id) ?? 0) + 8);
      }
    }
  }

  const ranked = Array.from(scoredFonts.entries())
    .sort((a, b) => b[1] - a[1])
    .map(([id]) => index.fontsById.get(id))
    .filter((f): f is FontPairMeta => Boolean(f));

  if (ranked.length === 0) {
    const safeEcho = sanitizeSafeText(safeInput, 60).replace(/["\\]/g, '');
    return {
      matchedBy: 'mood',
      primary: [],
      alternatives: [],
      hint: `No font pairings matched "${safeEcho}". Try a style slug (e.g. "editorial-design") or mood ("minimal", "luxury", "retro", "bold", "warm"), or call list_font_pairs.`,
    };
  }

  return {
    matchedBy: 'mood',
    primary: ranked.slice(0, 2),
    alternatives: ranked.slice(2, 5),
  };
}
