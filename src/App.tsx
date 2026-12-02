import React, { Suspense, lazy, useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useStore } from '@/state/store';
import { getResolvedTheme } from '@/theme/applyTheme';
import { copyToClipboard } from '@/theme/exporters';
import { HeroCarousel } from '@/components/carousel/HeroCarousel';
import { EmblemLoader } from '@/components/intro/EmblemLoader';
import { useIntroSeen } from '@/components/intro/useIntroSeen';
import { CreatorSignature } from '@/components/CreatorSignature';
import { MOTION_EFFECTS } from '@/data/motionPlaybook';
import { PALETTES } from '@/data/palettes';
import { BLUEPRINTS } from '@/data/blueprints';

const MixStage = lazy(() =>
  import('@/components/mix/MixStage').then(m => ({ default: m.MixStage }))
);
const CompareStage = lazy(() =>
  import('@/components/compare/CompareStage').then(m => ({ default: m.CompareStage }))
);
const PrototypeStage = lazy(() =>
  import('@/components/prototype/PrototypeStage').then(m => ({ default: m.PrototypeStage }))
);
const MotionStage = lazy(() =>
  import('@/components/motion/MotionStage').then(m => ({ default: m.MotionStage }))
);
const AiAccessModal = lazy(() =>
  import('@/components/AiAccessModal').then(m => ({ default: m.AiAccessModal }))
);

const StageLoaderFallback = () => (
  <div className="flex-1 flex items-center justify-center py-24 text-xs font-mono text-white/50">
    Loading studio stage...
  </div>
);
import {
  Layers,
  Sliders,
  GitCompare,
  Eye,
  Wand2,
  Bookmark,
  Share2,
  Check,
  RotateCcw,
  Bot
} from 'lucide-react';

export const App: React.FC = () => {
  const { stage, setStage, theme, bucket, styles, applyThemeDirectly } = useStore();
  const { palette } = getResolvedTheme(theme);
  const [copiedShare, setCopiedShare] = useState(false);
  const [showBucketMenu, setShowBucketMenu] = useState(false);
  const [showAiModal, setShowAiModal] = useState(false);
  const [introSeen, markIntroSeen] = useIntroSeen();
  const [replayIntro, setReplayIntro] = useState(false);

  const showLoader = !introSeen || replayIntro;

  // Background Morph over 600ms (Section 8)
  useEffect(() => {
    document.documentElement.style.setProperty('--active-accent', palette.accent);
  }, [palette.accent]);

  useEffect(() => {
    if (!showBucketMenu) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setShowBucketMenu(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [showBucketMenu]);

  const handleShare = async () => {
    if (await copyToClipboard(window.location.href)) {
      setCopiedShare(true);
      setTimeout(() => setCopiedShare(false), 2000);
    }
  };

  return (
    <>
      {/* Chrome Emblem Loader with Natural Wing-Flap Animation */}
      {showLoader && (
        <EmblemLoader
          onDone={() => {
            markIntroSeen();
            setReplayIntro(false);
          }}
        />
      )}

      <motion.div
        className="relative min-h-screen bg-[#0b0c10] text-white overflow-x-hidden flex flex-col justify-between selection:bg-indigo-500/30 selection:text-white"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
      >
      <a
        href="#main-stage"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:px-3 focus:py-1.5 focus:rounded-lg focus:bg-indigo-600 focus:text-white focus:text-xs focus:font-bold"
      >
        Skip to studio
      </a>
      {/* Ambient Grain Overlay */}
      <div className="bg-grain" aria-hidden="true" />

      {/* Subtle Stage Glow */}
      <div
        className="fixed inset-0 pointer-events-none z-0 opacity-10 transition-colors duration-[600ms] ease-out"
        style={{
          background: `radial-gradient(circle at 50% 15%, var(--active-accent, #3b82f6) 0%, transparent 60%)`,
        }}
        aria-hidden="true"
      />

      {/* Faint Stage Grid */}
      <div className="fixed inset-0 stage-grid pointer-events-none z-0" aria-hidden="true" />

      {/* Top Application Header (Hidden in full-screen Prototype mode for immersion) */}
      {stage !== 'prototype' && (
        <header className="sticky top-0 z-40 w-full px-3 sm:px-8 py-2.5 sm:py-3 bg-[#090a0e]/85 backdrop-blur-xl border-b border-white/10 flex items-center justify-between gap-2 sm:gap-4">
          {/* Logo & Brand */}
          <button
            type="button"
            onClick={() => setStage('pick')}
            className="flex items-center gap-2.5 cursor-pointer text-left rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-indigo-400"
          >
            <div
              className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-[#14161f] border border-white/15 flex items-center justify-center shrink-0 relative"
              aria-hidden="true"
            >
              <svg viewBox="0 0 20 20" className="w-4 h-4" fill="none">
                <rect x="2.5" y="2.5" width="9" height="9" rx="1.5" stroke="white" strokeWidth="1.6" />
                <rect x="8.5" y="8.5" width="9" height="9" rx="1.5" stroke="var(--active-accent, #60a5fa)" strokeWidth="1.6" />
              </svg>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-sm sm:text-base tracking-tight text-white">
                StyleLab
              </span>
              <span className="hidden sm:inline-block text-[10px] font-mono uppercase tracking-widest px-2 py-0.5 rounded-md bg-white/[0.06] border border-white/10 text-white/60">
                Studio
              </span>
            </div>
          </button>

          {/* Center Stage Navigation Tabs */}
          <nav aria-label="Studio stages" className="flex items-center gap-0.5 sm:gap-1 p-0.5 sm:p-1 rounded-full bg-white/5 border border-white/10 text-xs">
            {[
              { id: 'pick', label: '1. Pick', icon: Layers },
              { id: 'mix', label: '2. Mix', icon: Sliders },
              { id: 'compare', label: '3. Compare', icon: GitCompare },
              { id: 'prototype', label: '4. Prototype', icon: Eye },
              { id: 'motion', label: '5. Motion', icon: Wand2 },
            ].map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => setStage(id as any)}
                aria-current={stage === id ? 'page' : undefined}
                aria-label={label}
                className={`flex items-center gap-1 sm:gap-1.5 px-2.5 sm:px-3.5 py-1.5 rounded-full font-medium transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-indigo-400 ${stage === id
                    ? 'bg-white text-black font-bold shadow-md'
                    : 'text-white/60 hover:text-white hover:bg-white/5'
                  }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span className="hidden md:inline">{label}</span>
              </button>
            ))}
          </nav>

          {/* Right Header Actions: Connect AI, Saved Bucket & Share */}
          <div className="flex items-center gap-1.5 sm:gap-2 relative">
            <button
              type="button"
              onClick={() => setShowAiModal(true)}
              className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/15 text-white text-xs font-semibold transition-all border border-white/15 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
              title="Copy link & MCP instructions for ChatGPT, Claude, Cursor, or any AI agent"
              aria-label="Connect AI agents or copy link for AI chat"
            >
              <Bot className="w-3.5 h-3.5 text-white/80" />
              <span className="hidden sm:inline">Connect AI</span>
            </button>

            {/* Saved Bucket Dropdown */}
            <div className="relative">
              <button
                onClick={() => setShowBucketMenu(!showBucketMenu)}
                aria-expanded={showBucketMenu}
                aria-label="Saved combo bucket"
                className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-full bg-white/5 hover:bg-white/10 text-white/80 hover:text-white text-xs font-semibold transition-all border border-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
                title="Saved combo bucket"
              >
                <Bookmark className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Saved</span>
                {bucket.length > 0 && (
                  <span className="w-4 h-4 rounded-full bg-white text-black text-[10px] flex items-center justify-center font-bold tabular-nums">
                    {bucket.length}
                  </span>
                )}
              </button>

              {showBucketMenu && (
                <div className="absolute right-0 mt-2 w-64 max-w-[calc(100vw-24px)] p-3 rounded-2xl bg-[#151724] border border-white/15 shadow-2xl z-50 space-y-2">
                  <div className="text-xs font-bold text-white/70 uppercase tracking-wider pb-1 border-b border-white/10">
                    Saved Combos ({bucket.length})
                  </div>
                  {bucket.length === 0 ? (
                    <div className="text-xs text-white/40 py-2 text-center">No saved combos yet</div>
                  ) : (
                    <div className="max-h-60 overflow-y-auto space-y-1.5">
                      {bucket.map((bTheme, i) => (
                        <button
                          key={i}
                          type="button"
                          onClick={() => {
                            applyThemeDirectly(bTheme);
                            setShowBucketMenu(false);
                          }}
                          className="w-full text-left p-2 rounded-xl bg-white/5 hover:bg-white/10 cursor-pointer text-xs flex justify-between items-center transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-indigo-400"
                        >
                          <div>
                            <div className="font-bold">{bTheme.styleId}</div>
                            <div className="text-[10px] text-white/50">{bTheme.paletteId}</div>
                          </div>
                          <span className="text-[10px] text-white/75 font-mono">Load</span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Share Link Button */}
            <button
              onClick={handleShare}
              className="flex items-center gap-1 px-3 py-1.5 rounded-full bg-white/5 hover:bg-white/10 text-white/80 hover:text-white text-xs font-semibold transition-all border border-white/10"
              title="Copy shareable link"
            >
              {copiedShare ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Share2 className="w-3.5 h-3.5" />}
              <span className="hidden sm:inline">{copiedShare ? 'Copied' : 'Share'}</span>
            </button>
          </div>
        </header>
      )}

      {/* Main Content Body */}
      <main id="main-stage" className="flex-1 relative z-10 flex flex-col">
        <Suspense fallback={<StageLoaderFallback />}>
          <AnimatePresence mode="wait">
            {stage === 'pick' && <motion.div key="pick" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.3 }}><HeroCarousel /></motion.div>}
            {stage === 'mix' && <motion.div key="mix" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.3 }}><MixStage /></motion.div>}
            {stage === 'compare' && <motion.div key="compare" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.3 }}><CompareStage /></motion.div>}
            {stage === 'prototype' && <motion.div key="prototype" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.3 }}><PrototypeStage /></motion.div>}
            {stage === 'motion' && <motion.div key="motion" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.3 }}><MotionStage /></motion.div>}
          </AnimatePresence>
        </Suspense>
      </main>

      {/* Minimal Footer */}
      {stage !== 'prototype' && (
        <footer className="w-full py-4 px-6 text-center text-xs text-white/40 z-10 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-3 max-w-7xl mx-auto">
          <CreatorSignature variant="footer" />
          <div className="flex flex-wrap items-center gap-4 text-[11px] font-mono">
            <span>{styles.length} Templates</span>
            <span>{PALETTES.length} Palettes</span>
            <span>{BLUEPRINTS.length} Blueprints</span>
            <button
              onClick={() => setStage('motion')}
              className="text-white/50 hover:text-white transition-colors cursor-pointer"
              title="Open interactive Website Animation & Transition Effects Playground"
            >
              {MOTION_EFFECTS.length} Motion Effects
            </button>
            <button
              onClick={() => setReplayIntro(true)}
              className="flex items-center gap-1 text-white/50 hover:text-white transition-colors cursor-pointer"
              title="Replay intro animation"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Replay Intro</span>
            </button>
          </div>
        </footer>
      )}
    </motion.div>
    <Suspense fallback={null}>
      <AiAccessModal isOpen={showAiModal} onClose={() => setShowAiModal(false)} />
    </Suspense>
    </>
  );
};

export default App;

