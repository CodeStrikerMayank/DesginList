import React, { useEffect, useRef, useState } from 'react';
import { RUTH_HEASMAN_CONFIG } from '@/data/ruthHeasmanConfig';
import {
  BookOpen,
  Disc,
  EyeOff,
  Mail,
  Pause,
  Play,
  Terminal,
  Volume2,
} from 'lucide-react';

interface RuthHeasmanShowcaseProps {
  compact?: boolean;
}

export const RuthHeasmanShowcase: React.FC<RuthHeasmanShowcaseProps> = ({ compact = false }) => {
  const [selectedBookId, setSelectedBookId] = useState(RUTH_HEASMAN_CONFIG.books[0].id);
  const [selectedTrackId, setSelectedTrackId] = useState(RUTH_HEASMAN_CONFIG.tracks[0].id);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.5);
  const [trackProgress, setTrackProgress] = useState(28);
  const [selectedEntryId, setSelectedEntryId] = useState(RUTH_HEASMAN_CONFIG.computerEntries[0].id);
  const [pointer, setPointer] = useState({ x: 0, y: 0 });
  const [reducedMotion, setReducedMotion] = useState(false);

  // Letter ending state
  const [letterEmail, setLetterEmail] = useState('');
  const [letterNote, setLetterNote] = useState('');
  const [letterSent, setLetterSent] = useState(false);
  const [letterError, setLetterError] = useState('');

  // Optional gentle Web Audio oscillator for real click-to-play listening preview (never autoplayed)
  const audioCtxRef = useRef<AudioContext | null>(null);
  const oscRef = useRef<OscillatorNode | null>(null);
  const gainRef = useRef<GainNode | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener?.('change', onChange);
    return () => mq.removeEventListener?.('change', onChange);
  }, []);

  useEffect(() => {
    return () => {
      try {
        oscRef.current?.stop();
        audioCtxRef.current?.close();
      } catch {
        // Ignore cleanup errors in non-audio environments
      }
    };
  }, []);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setTrackProgress((p) => (p >= 100 ? 0 : p + 1));
    }, 600);
    return () => window.clearInterval(timer);
  }, [isPlaying]);

  useEffect(() => {
    if (gainRef.current && audioCtxRef.current) {
      gainRef.current.gain.setTargetAtTime(volume * 0.04, audioCtxRef.current.currentTime, 0.05);
    }
  }, [volume]);

  const activeBookIdx = RUTH_HEASMAN_CONFIG.books.findIndex((b) => b.id === selectedBookId);
  const activeBook = RUTH_HEASMAN_CONFIG.books[activeBookIdx >= 0 ? activeBookIdx : 0];
  const activeTrack =
    RUTH_HEASMAN_CONFIG.tracks.find((t) => t.id === selectedTrackId) ??
    RUTH_HEASMAN_CONFIG.tracks[0];
  const activeEntry =
    RUTH_HEASMAN_CONFIG.computerEntries.find((c) => c.id === selectedEntryId) ??
    RUTH_HEASMAN_CONFIG.computerEntries[0];

  const toggleAudio = () => {
    const nextPlay = !isPlaying;
    setIsPlaying(nextPlay);
    if (typeof window === 'undefined') return;
    const AudioCtor =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtor) return;

    try {
      if (nextPlay) {
        if (!audioCtxRef.current) {
          audioCtxRef.current = new AudioCtor();
        }
        if (audioCtxRef.current.state === 'suspended') {
          audioCtxRef.current.resume();
        }
        oscRef.current?.stop();
        const osc = audioCtxRef.current.createOscillator();
        const gain = audioCtxRef.current.createGain();
        osc.type = 'sine';
        osc.frequency.value = activeTrack.baseFreqHz;
        gain.gain.value = volume * 0.04;
        osc.connect(gain);
        gain.connect(audioCtxRef.current.destination);
        osc.start();
        oscRef.current = osc;
        gainRef.current = gain;
      } else {
        oscRef.current?.stop();
        oscRef.current = null;
      }
    } catch {
      // Fallback safely to UI timer-only preview when Web Audio is blocked
    }
  };

  if (compact) {
    return (
      <div className="p-4 space-y-3 text-xs bg-[var(--bg)] text-[var(--text)] font-body h-full overflow-hidden select-none">
        <div
          className="p-3 border border-[var(--border)] flex items-center justify-between"
          style={{ background: 'linear-gradient(180deg, #9BC9E8 0%, #DCECF6 100%)', color: '#162238' }}
        >
          <span className="font-heading font-bold">Ruth Heasman</span>
          <span className="text-[9px] uppercase tracking-widest">Bookshop</span>
        </div>
        <div className="flex items-end gap-1.5 px-2 pt-2 border-b-4 border-[#B88A5D]">
          {RUTH_HEASMAN_CONFIG.books.map((book) => (
            <div
              key={book.id}
              className="h-12 flex-1 rounded-t-xs"
              style={{ backgroundColor: book.coverBg }}
              title={book.title}
            />
          ))}
        </div>
      </div>
    );
  }

  const handleLetterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!letterEmail.includes('@') || !letterNote.trim()) {
      setLetterError('Please write a short note and valid return email.');
      return;
    }
    setLetterError('');
    setLetterSent(true);
  };

  return (
    <div
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / Math.max(rect.width, 1) - 0.5) * 2;
        const y = ((e.clientY - rect.top) / Math.max(rect.height, 1) - 0.5) * 2;
        setPointer({ x, y });
      }}
      className="w-full bg-[var(--bg)] text-[var(--text)] font-body border-t border-[var(--border)] overflow-hidden"
    >
      {/* A. Opening Scene — The Bookshop in the Sky */}
      <section
        className="relative px-6 sm:px-12 py-12 sm:py-16 border-b border-[var(--border)]"
        style={{
          background: 'linear-gradient(180deg, #9BC9E8 0%, #DCECF6 52%, #FAF6EE 100%)',
          color: '#162238',
        }}
      >
        <div className="max-w-6xl mx-auto space-y-8">
          <header className="flex flex-wrap items-center justify-between gap-4 border-b border-[#162238]/15 pb-3">
            <span className="font-heading font-bold text-lg">{RUTH_HEASMAN_CONFIG.brand.title}</span>
            <nav aria-label="Bookshop Rooms" className="flex flex-wrap items-center gap-3 text-[11px] uppercase tracking-widest">
              {RUTH_HEASMAN_CONFIG.navigation.map((n) => (
                <span key={n.id} className="text-[#162238]/80">
                  {n.label}
                </span>
              ))}
              <button
                type="button"
                onClick={() => setReducedMotion((v) => !v)}
                className="px-2.5 py-1 border border-[#162238]/25 bg-white/60 rounded-sm flex items-center gap-1 cursor-pointer"
              >
                <EyeOff className="w-3 h-3" />
                <span>{reducedMotion ? 'Still Sky' : 'Drift On'}</span>
              </button>
            </nav>
          </header>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <span className="text-[10px] font-mono uppercase tracking-[0.22em] text-[#162238]/75">
                INDEPENDENT BOOKSHOP &amp; ARCHIVE
              </span>
              <h1 className="text-4xl sm:text-6xl font-bold font-heading tracking-[var(--tracking)] leading-[1.02] text-[#162238]">
                {RUTH_HEASMAN_CONFIG.brand.shopTagline}
              </h1>
              <p className="text-sm sm:text-base text-[#162238]/80 max-w-xl leading-relaxed">
                {RUTH_HEASMAN_CONFIG.brand.editionNote}
              </p>
            </div>

            {/* Perspective floating hardcover volumes */}
            <div className="lg:col-span-5 flex items-center justify-center gap-4 py-4">
              {RUTH_HEASMAN_CONFIG.books.slice(0, 3).map((book, idx) => {
                const offsetX = reducedMotion ? 0 : pointer.x * (idx + 2) * 2.5;
                const offsetY = reducedMotion ? 0 : pointer.y * (idx + 1) * 3 - (idx === 1 ? 14 : 0);
                return (
                  <button
                    key={book.id}
                    type="button"
                    onClick={() => setSelectedBookId(book.id)}
                    style={{
                      backgroundColor: book.coverBg,
                      color: book.coverInk,
                      transform: `translate3d(${offsetX}px, ${offsetY}px, 0) rotate(${idx === 0 ? -4 : idx === 2 ? 4 : 0}deg)`,
                      transition: reducedMotion ? 'none' : 'transform 450ms cubic-bezier(0.22,1,0.36,1)',
                    }}
                    className="w-24 sm:w-28 h-36 sm:h-40 p-3 text-left shadow-xl border-r-4 border-[#FAF6EE] flex flex-col justify-between cursor-pointer hover:-translate-y-2"
                  >
                    <span className="text-[8px] font-mono uppercase opacity-75">{book.year}</span>
                    <span className="font-heading text-xs sm:text-sm font-bold leading-tight">{book.title}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* B & C. The Oak Shelf + Physical Spread Reading Panel */}
      <section className="px-6 sm:px-12 py-12 border-b border-[var(--border)] max-w-6xl mx-auto space-y-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[var(--muted)]">
              THE OAK SHELF // PICK UP A VOLUME
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold font-heading mt-1">Select a spine from the shelf</h2>
          </div>
          <span className="text-xs text-[var(--muted)]">
            Volume {activeBookIdx + 1} of {RUTH_HEASMAN_CONFIG.books.length}
          </span>
        </div>

        {/* Physical Oak Shelf Ledge */}
        <div className="pt-6 px-4 sm:px-8 bg-[#F3EBDD] border border-[var(--border)]">
          <div className="flex items-end justify-start sm:justify-center gap-3 overflow-x-auto pb-0.5">
            {RUTH_HEASMAN_CONFIG.books.map((book) => {
              const selected = book.id === activeBook.id;
              return (
                <button
                  key={book.id}
                  type="button"
                  onClick={() => setSelectedBookId(book.id)}
                  style={{
                    backgroundColor: book.coverBg,
                    color: book.coverInk,
                    width: selected ? `${book.spineWidthPx + 18}px` : `${book.spineWidthPx}px`,
                    height: `${book.heightPx}px`,
                    transform: selected ? 'translateY(-10px)' : 'none',
                  }}
                  className="shrink-0 p-2 flex flex-col justify-between items-center shadow-md border-t-2 border-white/25 transition-all cursor-pointer"
                  aria-pressed={selected}
                  title={book.title}
                >
                  <span className="text-[8px] font-mono opacity-70">{book.year}</span>
                  <span
                    className="text-[9px] font-bold tracking-widest uppercase whitespace-nowrap"
                    style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
                  >
                    {book.spineLabel}
                  </span>
                </button>
              );
            })}
          </div>
          <div className="h-4 -mx-4 sm:-mx-8 bg-gradient-to-b from-[#B88A5D] to-[#8A6749] border-t border-[#755336]" />
        </div>

        {/* Open Physical Book Editorial Spread */}
        <div
          className="card grid grid-cols-1 md:grid-cols-12 border border-[var(--border)] bg-[#FAF6EE] shadow-md"
        >
          <div
            className="md:col-span-5 p-6 sm:p-8 flex flex-col justify-between border-b md:border-b-0 md:border-r border-[var(--border)]"
            style={{ backgroundColor: activeBook.coverBg, color: activeBook.coverInk }}
          >
            <div className="flex items-center justify-between text-[10px] font-mono uppercase opacity-75">
              <span>{activeBook.imprint}</span>
              <span>{activeBook.year}</span>
            </div>
            <div className="py-6 space-y-2">
              <h3 className="text-2xl sm:text-3xl font-bold font-heading">{activeBook.title}</h3>
              <p className="text-xs opacity-85">{activeBook.subtitle}</p>
            </div>
            <div className="text-[11px] font-mono opacity-80">{activeBook.author}</div>
          </div>

          <div className="md:col-span-7 p-6 sm:p-8 space-y-4 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-widest text-[var(--muted)]">
                <BookOpen className="w-3.5 h-3.5" />
                <span>Sample Excerpt &amp; Notes</span>
              </div>
              <p className="text-sm leading-relaxed text-[var(--text)]">{activeBook.synopsis}</p>
              <blockquote className="p-4 border-l-2 border-[#B88A5D] bg-[#F3EBDD]/70 font-heading italic text-sm leading-relaxed">
                “{activeBook.excerpt}”
              </blockquote>
              <p className="text-xs font-mono text-[var(--muted)]">Marginalia: {activeBook.pullQuote}</p>
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-[var(--border)]">
              <button
                type="button"
                onClick={() => {
                  const prev = (activeBookIdx - 1 + RUTH_HEASMAN_CONFIG.books.length) % RUTH_HEASMAN_CONFIG.books.length;
                  setSelectedBookId(RUTH_HEASMAN_CONFIG.books[prev].id);
                }}
                className="text-xs font-mono underline cursor-pointer"
              >
                &larr; Previous Volume
              </button>
              <button
                type="button"
                onClick={() => {
                  const next = (activeBookIdx + 1) % RUTH_HEASMAN_CONFIG.books.length;
                  setSelectedBookId(RUTH_HEASMAN_CONFIG.books[next].id);
                }}
                className="text-xs font-mono underline cursor-pointer"
              >
                Next Volume &rarr;
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* D. Author Spread & E. Listening Room */}
      <section className="px-6 sm:px-12 py-12 border-b border-[var(--border)] max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-5 space-y-4">
          <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[var(--muted)]">
            AUTHOR // BIOLOGICAL NOTES
          </span>
          <h2 className="text-2xl font-bold font-heading">{RUTH_HEASMAN_CONFIG.authorStory.heading}</h2>
          <p className="text-xs sm:text-sm text-[var(--muted)] leading-relaxed">
            {RUTH_HEASMAN_CONFIG.authorStory.bio}
          </p>
          <div className="space-y-2 border-t border-[var(--border)] pt-3">
            {RUTH_HEASMAN_CONFIG.authorStory.milestones.map((m) => (
              <div key={m.year} className="flex gap-3 text-xs">
                <span className="font-mono font-bold text-[#8A6749]">{m.year}</span>
                <span className="text-[var(--text)]/90">{m.note}</span>
              </div>
            ))}
          </div>
        </div>

        {/* E. Listening Room (No autoplay, real toggleable Web Audio / timer state) */}
        <div className="lg:col-span-7 p-6 border border-[var(--border)] bg-[#F3EBDD] space-y-5">
          <div className="flex items-center justify-between border-b border-[var(--border)] pb-3">
            <div>
              <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[var(--muted)]">
                LISTENING ROOM // NO AUTOPLAY
              </span>
              <h3 className="text-lg font-bold font-heading">Turntable &amp; Configurable Tracks</h3>
            </div>
            <Disc
              className={`w-7 h-7 text-[#162238] ${isPlaying && !reducedMotion ? 'animate-spin' : ''}`}
              style={{ animationDuration: '6s' }}
            />
          </div>

          <div className="space-y-2">
            {RUTH_HEASMAN_CONFIG.tracks.map((trk) => {
              const active = trk.id === activeTrack.id;
              return (
                <button
                  key={trk.id}
                  type="button"
                  onClick={() => {
                    setSelectedTrackId(trk.id);
                    setIsPlaying(false);
                    try {
                      oscRef.current?.stop();
                    } catch {
                      // Oscillator already stopped
                    }
                    oscRef.current = null;
                  }}
                  className={`w-full text-left p-3 border transition-colors flex items-center justify-between gap-3 cursor-pointer ${
                    active ? 'border-[#162238] bg-[#FAF6EE]' : 'border-[var(--border)] bg-transparent'
                  }`}
                >
                  <div>
                    <div className="font-mono text-[10px] text-[var(--muted)]">{trk.number}</div>
                    <div className="font-bold text-xs">{trk.title}</div>
                  </div>
                  <span className="font-mono text-[10px] text-[var(--muted)]">
                    {Math.floor(trk.durationSec / 60)}:{String(trk.durationSec % 60).padStart(2, '0')}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-[var(--border)]">
            <button
              type="button"
              onClick={toggleAudio}
              className="px-4 py-2 bg-[#162238] text-[#FAF6EE] text-xs font-mono uppercase tracking-wider flex items-center gap-2 cursor-pointer"
            >
              {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              <span>{isPlaying ? 'Pause' : 'Play'}</span>
            </button>

            <input
              type="range"
              min={0}
              max={100}
              value={trackProgress}
              onChange={(e) => setTrackProgress(Number(e.target.value))}
              aria-label="Audio track progress"
              className="flex-1 min-w-[120px] accent-[#162238]"
            />

            <label className="flex items-center gap-2 text-xs font-mono">
              <Volume2 className="w-3.5 h-3.5" />
              <input
                type="range"
                min={0}
                max={100}
                value={Math.round(volume * 100)}
                onChange={(e) => setVolume(Number(e.target.value) / 100)}
                aria-label="Audio volume"
                className="w-20 accent-[#162238]"
              />
            </label>
          </div>
          <p className="text-[11px] font-mono text-[var(--muted)]">{activeTrack.artistNote}</p>
        </div>
      </section>

      {/* F. Computer Room & G. Keep in Touch Letter Ending */}
      <section className="px-6 sm:px-12 py-12 max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-6 p-5 border border-[var(--border)] bg-[#162238] text-[#FAF6EE] space-y-4">
          <div className="flex items-center justify-between font-mono text-[10px] text-[#9BC9E8]">
            <span className="flex items-center gap-1.5">
              <Terminal className="w-3.5 h-3.5" />
              <span>COMPUTER ROOM // DIGITAL FOLIOS</span>
            </span>
            <span>READ-ONLY ARCHIVE</span>
          </div>

          <div className="flex flex-wrap gap-2">
            {RUTH_HEASMAN_CONFIG.computerEntries.map((entry) => (
              <button
                key={entry.id}
                type="button"
                onClick={() => setSelectedEntryId(entry.id)}
                className={`px-2.5 py-1 font-mono text-[10px] border cursor-pointer ${
                  entry.id === activeEntry.id
                    ? 'bg-[#9BC9E8] text-[#162238] border-[#9BC9E8] font-bold'
                    : 'border-white/20 text-white/75'
                }`}
              >
                {entry.fileName}
              </button>
            ))}
          </div>

          <div className="p-4 border border-white/15 bg-black/20 space-y-2">
            <div className="font-mono text-[10px] text-[#9BC9E8]">
              {activeEntry.kind} · {activeEntry.date}
            </div>
            <h3 className="font-heading text-lg font-bold">{activeEntry.title}</h3>
            <p className="text-xs text-white/80 leading-relaxed">{activeEntry.body}</p>
          </div>
        </div>

        <div className="lg:col-span-6 p-6 border border-[var(--border)] bg-[#FAF6EE] space-y-4">
          <div className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-[0.2em] text-[#8A6749]">
            <Mail className="w-3.5 h-3.5" />
            <span>KEEP IN TOUCH // LETTER POST</span>
          </div>
          <h3 className="text-2xl font-bold font-heading">Leave a note on the shop desk</h3>
          {letterSent ? (
            <div className="p-4 border border-[#B88A5D] bg-[#F3EBDD] text-xs space-y-2">
              <p className="font-semibold">Letter folded (local demonstration preview).</p>
              <p className="text-[var(--muted)]">
                Connect your newsletter or mail handler in ruthHeasmanConfig to transmit correspondence.
              </p>
            </div>
          ) : (
            <form onSubmit={handleLetterSubmit} className="space-y-3">
              <input
                type="email"
                placeholder="Your return email address"
                value={letterEmail}
                onChange={(e) => setLetterEmail(e.target.value)}
                className="w-full px-3 py-2 border border-[var(--border)] bg-white text-xs outline-none"
              />
              <textarea
                rows={3}
                placeholder="Write a note, book recommendation, or newsletter reply..."
                value={letterNote}
                onChange={(e) => setLetterNote(e.target.value)}
                className="w-full px-3 py-2 border border-[var(--border)] bg-white text-xs outline-none"
              />
              {letterError && <p className="text-[11px] text-red-700">{letterError}</p>}
              <button
                type="submit"
                className="px-5 py-2.5 bg-[#162238] text-[#FAF6EE] text-xs font-mono uppercase tracking-wider cursor-pointer"
              >
                Send Letter
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
};
