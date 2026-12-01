export interface BookshopBook {
  id: string;
  spineLabel: string;
  title: string;
  subtitle: string;
  author: string;
  year: string;
  imprint: string;
  coverBg: string;
  coverInk: string;
  spineWidthPx: number;
  heightPx: number;
  synopsis: string;
  excerpt: string;
  pullQuote: string;
}

export interface ListeningTrack {
  id: string;
  number: string;
  title: string;
  artistNote: string;
  durationSec: number;
  baseFreqHz: number;
}

export interface ComputerRoomEntry {
  id: string;
  fileName: string;
  date: string;
  kind: 'Essay' | 'Field Note' | 'Hypertext';
  title: string;
  body: string;
}

export const RUTH_HEASMAN_CONFIG = {
  brand: {
    title: 'Ruth Heasman',
    shopTagline: 'A small independent bookshop floating above the noise.',
    editionNote: 'Curated sample library & listening archive · Editable literary config',
  },
  navigation: [
    { id: 'sky', label: 'Sky Window' },
    { id: 'shelf', label: 'The Shelf' },
    { id: 'story', label: 'About' },
    { id: 'listening', label: 'Listening Room' },
    { id: 'computer', label: 'Computer Room' },
    { id: 'letter', label: 'Keep in Touch' },
  ] as const,
  books: [
    {
      id: 'paper-meridian',
      spineLabel: 'PAPER MERIDIAN',
      title: 'The Paper Meridian',
      subtitle: 'Cartography of quiet rooms and seaside presses',
      author: 'Ruth Heasman (Sample Folio)',
      year: '2025',
      imprint: 'Sky Press · Linen Hardcover',
      coverBg: '#162238',
      coverInk: '#FAF6EE',
      spineWidthPx: 36,
      heightPx: 148,
      synopsis: 'Collected short essays tracing how small bookshops act as slow navigational instruments in hurried cities.',
      excerpt: 'Between the oak counter and the rain-speckled window sat forty paperbacks nobody had algorithmically recommended—every spine held there only because a reader once pressed it into another reader’s palm.',
      pullQuote: 'A room lined with spines changes the acoustic speed of thought.',
    },
    {
      id: 'weather-of-ink',
      spineLabel: 'WEATHER OF INK',
      title: 'Weather of Wet Ink',
      subtitle: 'Notes on letterpress craft and cloudy mornings',
      author: 'Ruth Heasman (Sample Folio)',
      year: '2024',
      imprint: 'Tideway Bindery',
      coverBg: '#8A6749',
      coverInk: '#FAF6EE',
      spineWidthPx: 30,
      heightPx: 132,
      synopsis: 'Field observations on cotton rag grain, lead movable type, and why marginalia ages differently than comments.',
      excerpt: 'Uncoated paper remembers humidity. Open a stitched pamphlet beside an open sash in October and the deckled edge gently lifts toward the salt air.',
      pullQuote: 'Ink dries into fibre; light merely passes across glass.',
    },
    {
      id: 'cerulean-index',
      spineLabel: 'CERULEAN INDEX',
      title: 'The Cerulean Index',
      subtitle: 'Six conversations on digital folklore and tactile screens',
      author: 'Ruth Heasman & Guests (Sample)',
      year: '2024',
      imprint: 'Okra Monographs',
      coverBg: '#2F5573',
      coverInk: '#FAF6EE',
      spineWidthPx: 42,
      heightPx: 158,
      synopsis: 'Dialogues between bookbinders and independent webmakers building patient, human-scale software.',
      excerpt: 'We asked whether a webpage could feel less like an airport terminal and more like lifting a heavy clothbound novel from a high oak ledge.',
      pullQuote: 'Small software should leave room in the margins.',
    },
    {
      id: 'salt-and-quarto',
      spineLabel: 'QUARTO NO. 4',
      title: 'Salt & Quarto',
      subtitle: 'Winter reading list from an imaginary coast',
      author: 'Archival Edition',
      year: '2023',
      imprint: 'Northlight Folio',
      coverBg: '#4E6254',
      coverInk: '#FAF6EE',
      spineWidthPx: 28,
      heightPx: 124,
      synopsis: 'An annotated catalogue of epistolary fragments, sea charts, and winter lantern readings.',
      excerpt: 'At four o’clock the kettle begins its low drone, and every unread paragraph on the table softens under brass lamplight.',
      pullQuote: 'Even an index can be a love letter to attention.',
    },
  ] as BookshopBook[],
  authorStory: {
    heading: 'Bookmaker, essayist & curious web steward.',
    bio: 'Ruth builds quiet literary spaces between print rooms and browsers—collecting overlooked essays, analog recordings, and handcrafted software artifacts. Replace this sample biography in ruthHeasmanConfig.ts with approved author copy.',
    milestones: [
      { year: '2019', note: 'Founded the travelling suitcase bookstall between coastal railway stations.' },
      { year: '2022', note: 'Published small-run chapbooks pairing risograph plates with audio tapes.' },
      { year: '2025', note: 'Opened the Floating Digital Bookshop & Listening Archive.' },
    ],
  },
  tracks: [
    {
      id: 'trk-1',
      number: 'SIDE A // 01',
      title: 'Rain on Linen Windowpane (Synthesized Study)',
      artistNote: 'Warm acoustic harmonic chord — Web Audio ambient preview (placeholder)',
      durationSec: 184,
      baseFreqHz: 220,
    },
    {
      id: 'trk-2',
      number: 'SIDE A // 02',
      title: 'Brass Lamp & Turning Page',
      artistNote: 'Gentle tape-soft fifths — configurable MP3/WAV slot',
      durationSec: 212,
      baseFreqHz: 261.63,
    },
    {
      id: 'trk-3',
      number: 'SIDE B // 03',
      title: 'Dusk Over the Cerulean Shelf',
      artistNote: 'Open-string drone study — zero autoplay by design',
      durationSec: 165,
      baseFreqHz: 196,
    },
  ] as ListeningTrack[],
  computerEntries: [
    {
      id: 'comp-1',
      fileName: 'ESSAY_01.TXT',
      date: 'AUTUMN ISSUE',
      kind: 'Essay',
      title: 'Why Independent Bookshops Belong on the Open Web',
      body: 'Every algorithm optimizes for urgency; a good bookshop optimizes for serendipity. Structuring navigation like wooden shelves encourages wandering rather than frantic searching.',
    },
    {
      id: 'comp-2',
      fileName: 'FIELD_NOTE.MD',
      date: 'WINTER LOG',
      kind: 'Field Note',
      title: 'Repairing Vintage Cassette Decks & HTML Margins',
      body: 'Both require replacing brittle rubber belts with clean, maintainable parts that anyone can inspect ten years from now.',
    },
    {
      id: 'comp-3',
      fileName: 'HYPERTEXT.CFG',
      date: 'ARCHIVE v2',
      kind: 'Hypertext',
      title: 'Colophon & Print Typography Notes',
      body: 'Set literary headlines in expressive high-contrast serif; keep technical timestamps muted so prose holds complete calm.',
    },
  ] as ComputerRoomEntry[],
};
