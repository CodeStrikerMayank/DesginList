import React, { Suspense, lazy, useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { useStore, resolveEffectiveAppTheme } from '@/state/store';
import { CreatorSignature } from '@/components/CreatorSignature';
import { GlobalHeader } from '@/components/shell/GlobalHeader';
import { MobileNav } from '@/components/shell/MobileNav';
import { GlobalSearchModal } from '@/components/shell/GlobalSearchModal';
import { ExploreStage } from '@/components/explore/ExploreStage';
import { MOTION_EFFECTS } from '@/data/motionPlaybook';
import { PALETTES } from '@/data/palettes';
import { BLUEPRINTS } from '@/data/blueprints';

const StudioWorkspace = lazy(() =>
  import('@/components/studio/StudioWorkspace').then((m) => ({ default: m.StudioWorkspace }))
);
const CompareStage = lazy(() =>
  import('@/components/compare/CompareStage').then((m) => ({ default: m.CompareStage }))
);
const PrototypeStage = lazy(() =>
  import('@/components/prototype/PrototypeStage').then((m) => ({ default: m.PrototypeStage }))
);
const MotionStage = lazy(() =>
  import('@/components/motion/MotionStage').then((m) => ({ default: m.MotionStage }))
);
const ExportStage = lazy(() =>
  import('@/components/export/ExportStage').then((m) => ({ default: m.ExportStage }))
);
const DocsStage = lazy(() =>
  import('@/components/docs/DocsStage').then((m) => ({ default: m.DocsStage }))
);
const AiAccessModal = lazy(() =>
  import('@/components/AiAccessModal').then((m) => ({ default: m.AiAccessModal }))
);
const AddDesignModal = lazy(() =>
  import('@/components/styles/AddDesignModal').then((m) => ({ default: m.AddDesignModal }))
);

const StageLoaderFallback = () => (
  <div className="flex-1 flex items-center justify-center py-24 text-xs font-mono text-[var(--color-ink-muted)]">
    Loading studio stage...
  </div>
);

export const App: React.FC = () => {
  const { stage, setStage, appTheme, styles } = useStore();
  const [showSearch, setShowSearch] = useState(false);
  const [showAiModal, setShowAiModal] = useState(false);
  const [showAddDesign, setShowAddDesign] = useState(false);
  const effectiveTheme = resolveEffectiveAppTheme(appTheme, stage);

  // Sync Editorial Studio light/dark theme attribute on document root
  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.setAttribute('data-app-theme', effectiveTheme);
    }
  }, [effectiveTheme]);

  // Global Ctrl+K / Cmd+K search shortcut
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setShowSearch((v) => !v);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const isFocusPreview = stage === 'prototype';

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[var(--color-canvas)] text-[var(--color-ink)] flex flex-col justify-between overflow-x-hidden">
        <a
          href="#main-stage"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:px-3 focus:py-2 focus:rounded-[8px] focus:bg-[var(--color-accent)] focus:text-white focus:text-xs focus:font-semibold"
        >
          Skip to main content
        </a>

        {!isFocusPreview && (
          <GlobalHeader
            onOpenSearch={() => setShowSearch(true)}
            onOpenAddDesign={() => setShowAddDesign(true)}
            onOpenIntegrations={() => setShowAiModal(true)}
          />
        )}

        <main
          id="main-stage"
          className={`flex-1 flex flex-col w-full min-w-0 ${!isFocusPreview ? 'pb-20 md:pb-0' : ''}`}
        >
          <Suspense fallback={<StageLoaderFallback />}>
            {stage === 'pick' && (
              <ExploreStage onOpenIntegrations={() => setShowAiModal(true)} />
            )}
            {stage === 'mix' && (
              <StudioWorkspace onOpenAddDesign={() => setShowAddDesign(true)} />
            )}
            {stage === 'compare' && <CompareStage />}
            {stage === 'prototype' && <PrototypeStage />}
            {stage === 'motion' && <MotionStage />}
            {stage === 'export' && (
              <ExportStage onOpenIntegrations={() => setShowAiModal(true)} />
            )}
            {stage === 'docs' && (
              <DocsStage onOpenIntegrations={() => setShowAiModal(true)} />
            )}
          </Suspense>
        </main>

        {!isFocusPreview && (
          <footer className="w-full border-t border-[var(--color-border)] bg-[var(--color-surface)]/70">
            <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-4 pb-20 md:pb-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[var(--color-ink-secondary)]">
              <CreatorSignature variant="footer" />
              <div className="flex flex-wrap items-center gap-4 font-mono text-[11px] text-[var(--color-ink-muted)]">
                <span>{styles.filter((s) => !s.id.startsWith('bp-')).length} Styles</span>
                <span>{PALETTES.length} Palettes</span>
                <span>{BLUEPRINTS.length} Blueprints</span>
                <span>{MOTION_EFFECTS.length} Motion Effects</span>
                <button
                  type="button"
                  onClick={() => setStage('docs')}
                  className="text-[var(--color-ink-secondary)] hover:text-[var(--color-ink)] underline cursor-pointer font-sans text-xs"
                >
                  Docs &amp; Updates
                </button>
              </div>
            </div>
          </footer>
        )}

        {!isFocusPreview && (
          <MobileNav
            onOpenAddDesign={() => setShowAddDesign(true)}
            onOpenIntegrations={() => setShowAiModal(true)}
          />
        )}

        <GlobalSearchModal isOpen={showSearch} onClose={() => setShowSearch(false)} />

        <Suspense fallback={null}>
          <AiAccessModal isOpen={showAiModal} onClose={() => setShowAiModal(false)} />
          <AddDesignModal isOpen={showAddDesign} onClose={() => setShowAddDesign(false)} />
        </Suspense>
      </div>
    </MotionConfig>
  );
};

export default App;
