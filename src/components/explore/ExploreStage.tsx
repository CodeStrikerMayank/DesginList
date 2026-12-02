import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  ChevronLeft,
  ChevronDown,
  ChevronUp,
  Filter,
  Layers,
  LayoutGrid,
  Palette as PaletteIcon,
  Type,
  Sparkles,
  Box,
  X,
  Check,
  GitCompare,
  Pause,
  Play,
  SkipForward,
  Bot,
} from 'lucide-react';
import { useStore, ExploreSection } from '@/state/store';
import { getCategoriesFromStyles } from '@/data/styleRegistry';
import { PALETTES } from '@/data/palettes';
import { FONT_PAIRS, loadFontPair } from '@/data/fonts';
import { BLUEPRINTS } from '@/data/blueprints';
import { MOTION_EFFECTS } from '@/data/motionPlaybook';
import { getResolvedTheme } from '@/theme/applyTheme';
import { ThemeScope } from '@/theme/ThemeScope';
import { Specimen } from '@/components/Specimen';
import {
  PrimaryButton,
  SecondaryButton,
  GhostButton,
  Panel,
  StudioBadge,
  SearchInput,
  EmptyState,
} from '@/components/ui';
import { EffectSandbox } from '@/components/motion/EffectSandbox';
import { StyleDef, Blueprint, Theme } from '@/types';

interface ExploreStageProps {
  onOpenIntegrations?: () => void;
}

const SHOWCASE_GROUPS = new Set(['Industry Homepages']);

const HERO_TRANSITIONS = [
  {
    name: 'Iris Reveal',
    initial: { clipPath: 'circle(0% at 85% 20%)', opacity: 0.92, scale: 1.02 },
    animate: { clipPath: 'circle(150% at 85% 20%)', opacity: 1, scale: 1 },
    exit: { opacity: 0, scale: 0.985 },
  },
  {
    name: 'Curtain Wipe',
    initial: { clipPath: 'inset(0 100% 0 0)', opacity: 0.96 },
    animate: { clipPath: 'inset(0 0% 0 0)', opacity: 1 },
    exit: { opacity: 0 },
  },
  {
    name: 'Lens Morph',
    initial: { opacity: 0, scale: 1.035, filter: 'blur(6px)' },
    animate: { opacity: 1, scale: 1, filter: 'blur(0px)' },
    exit: { opacity: 0, scale: 0.98, filter: 'blur(4px)' },
  },
  {
    name: 'Slide Lift',
    initial: { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -16 },
  },
] as const;

const HERO_FEATURE_ORDER = [
  'bento-grid',
  'skeuomorphism',
  'editorial',
  'cyberpunk',
  'glassmorphism',
  'brutalism',
  'swiss',
  'retro-terminal',
  'aurora',
  'claymorphism',
  'luxury',
  'solarpunk-utopia',
];

const HERO_INTERVAL_MS = 3200;

export const ExploreStage: React.FC<ExploreStageProps> = ({ onOpenIntegrations }) => {
  const {
    styles,
    theme,
    exploreSection,
    setExploreSection,
    exploreCategory,
    setExploreCategory,
    selectedResourceId,
    setSelectedResourceId,
    recentResourceIds,
    setStyle,
    setPalette,
    setFont,
    setBlueprint,
    setStage,
    addToCompare,
    applyThemeDirectly,
  } = useStore();

  const prefersReducedMotion = useReducedMotion();
  const [guideDismissed, setGuideDismissed] = useState(false);
  const [libraryQuery, setLibraryQuery] = useState('');
  const [blueprintGroup, setBlueprintGroup] = useState<string>('All');
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
  const [showAdvancedMeta, setShowAdvancedMeta] = useState(false);
  const [librarySort, setLibrarySort] = useState<'default' | 'az'>('default');
  const [heroIndex, setHeroIndex] = useState(0);
  const [heroPaused, setHeroPaused] = useState(false);
  const [heroHovered, setHeroHovered] = useState(false);
  const [tabVisible, setTabVisible] = useState(true);

  const styleItems = useMemo(() => styles.filter((s) => !s.id.startsWith('bp-')), [styles]);
  const heroReel = useMemo(() => {
    const byId = new Map(styleItems.map((s) => [s.id, s]));
    const prioritized = HERO_FEATURE_ORDER.map((id) => byId.get(id)).filter(
      (s): s is StyleDef => Boolean(s)
    );
    const seen = new Set(prioritized.map((s) => s.id));
    const rest = styleItems.filter((s) => !seen.has(s.id));
    return [...prioritized, ...rest];
  }, [styleItems]);

  useEffect(() => {
    if (typeof document === 'undefined') return;
    const onVis = () => setTabVisible(!document.hidden);
    document.addEventListener('visibilitychange', onVis);
    return () => document.removeEventListener('visibilitychange', onVis);
  }, []);

  const heroRunning =
    exploreSection === 'home' &&
    !selectedResourceId &&
    !heroPaused &&
    !heroHovered &&
    tabVisible &&
    heroReel.length > 1;

  useEffect(() => {
    if (!heroRunning || typeof window === 'undefined') return;
    const timer = window.setInterval(() => {
      setHeroIndex((i) => (i + 1) % heroReel.length);
    }, HERO_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [heroRunning, heroReel.length]);

  useEffect(() => {
    if (heroReel.length < 2) return;
    const nextStyle = heroReel[(heroIndex + 1) % heroReel.length];
    if (nextStyle) {
      loadFontPair(nextStyle.defaults.fontId).catch(() => {});
    }
  }, [heroIndex, heroReel]);

  const categories = useMemo(() => getCategoriesFromStyles(styleItems), [styleItems]);

  const filteredStyles = useMemo(() => {
    const q = libraryQuery.trim().toLowerCase();
    const list = styleItems.filter((s) => {
      const catOk = exploreCategory === 'All' || s.category === exploreCategory;
      if (!catOk) return false;
      if (!q) return true;
      return (
        s.name.toLowerCase().includes(q) ||
        s.tagline.toLowerCase().includes(q) ||
        s.category.toLowerCase().includes(q) ||
        s.bestFor.some((b) => b.toLowerCase().includes(q))
      );
    });
    return librarySort === 'az' ? [...list].sort((a, b) => a.name.localeCompare(b.name)) : list;
  }, [styleItems, exploreCategory, libraryQuery, librarySort]);

  const filteredBlueprints = useMemo(() => {
    const q = libraryQuery.trim().toLowerCase();
    const list = BLUEPRINTS.filter((bp) => {
      const groupOk = blueprintGroup === 'All' || bp.group === blueprintGroup;
      if (!groupOk) return false;
      if (!q) return true;
      return (
        bp.name.toLowerCase().includes(q) ||
        bp.tagline.toLowerCase().includes(q) ||
        bp.group.toLowerCase().includes(q)
      );
    });
    return librarySort === 'az' ? [...list].sort((a, b) => a.name.localeCompare(b.name)) : list;
  }, [blueprintGroup, libraryQuery, librarySort]);

  const filteredPalettes = useMemo(() => {
    const q = libraryQuery.trim().toLowerCase();
    if (!q) return PALETTES;
    return PALETTES.filter((p) => p.name.toLowerCase().includes(q));
  }, [libraryQuery]);

  const filteredFonts = useMemo(() => {
    const q = libraryQuery.trim().toLowerCase();
    if (!q) return FONT_PAIRS;
    return FONT_PAIRS.filter(
      (f) => f.name.toLowerCase().includes(q) || f.heading.toLowerCase().includes(q)
    );
  }, [libraryQuery]);

  const selectedStyle: StyleDef | null = useMemo(
    () =>
      exploreSection === 'styles' && selectedResourceId
        ? styleItems.find((s) => s.id === selectedResourceId) ?? null
        : null,
    [exploreSection, selectedResourceId, styleItems]
  );

  const selectedBlueprint: Blueprint | null = useMemo(
    () =>
      exploreSection === 'blueprints' && selectedResourceId
        ? BLUEPRINTS.find((b) => b.id === selectedResourceId) ?? null
        : null,
    [exploreSection, selectedResourceId]
  );

  const activeHeroStyle = heroReel[heroIndex % Math.max(1, heroReel.length)] ?? styleItems[0];
  const heroTheme: Theme = useMemo(
    () =>
      activeHeroStyle
        ? {
            ...theme,
            styleId: activeHeroStyle.id,
            paletteId: activeHeroStyle.defaults.paletteId,
            fontId: activeHeroStyle.defaults.fontId,
            geometry: { ...activeHeroStyle.defaults.geometry },
            paletteOverrides: undefined,
            fontOverrides: undefined,
          }
        : theme,
    [activeHeroStyle, theme]
  );
  const resolvedHero = getResolvedTheme(heroTheme);
  const activeHeroTransition = HERO_TRANSITIONS[heroIndex % HERO_TRANSITIONS.length];

  const openSection = (sec: ExploreSection, cat = 'All') => {
    setSelectedResourceId(null);
    setShowAdvancedMeta(false);
    setExploreCategory(cat);
    setExploreSection(sec);
  };

  // Resource Detail View for a selected Style
  if (selectedStyle) {
    const styleTheme = {
      ...theme,
      styleId: selectedStyle.id,
      paletteId: selectedStyle.defaults.paletteId,
      fontId: selectedStyle.defaults.fontId,
      geometry: selectedStyle.defaults.geometry,
    };
    const stylePalette =
      PALETTES.find((p) => p.id === selectedStyle.defaults.paletteId) ?? PALETTES[0];
    const styleFont =
      FONT_PAIRS.find((f) => f.id === selectedStyle.defaults.fontId) ?? FONT_PAIRS[0];

    return (
      <div className="w-full min-w-0 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-8 space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => {
              setSelectedResourceId(null);
              setShowAdvancedMeta(false);
            }}
            className="inline-flex items-center gap-1.5 min-h-[44px] px-3 rounded-[10px] text-sm font-medium text-[var(--color-ink-secondary)] hover:text-[var(--color-ink)] hover:bg-[var(--color-surface)] border border-transparent hover:border-[var(--color-border)] cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Back to styles</span>
          </button>

          <div className="flex items-center gap-2">
            <SecondaryButton
              size="md"
              onClick={() => {
                addToCompare(styleTheme);
                setStage('compare');
              }}
            >
              <GitCompare className="w-4 h-4" />
              <span>Compare</span>
            </SecondaryButton>
            <PrimaryButton
              size="md"
              onClick={() => {
                setStyle(selectedStyle.id);
                setStage('mix');
              }}
            >
              <span>Use in Studio</span>
              <ArrowRight className="w-4 h-4" />
            </PrimaryButton>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Large Live Preview */}
          <div className="lg:col-span-7 rounded-[16px] overflow-hidden border border-[var(--color-border-strong)] bg-[var(--color-surface)]">
            <ThemeScope theme={styleTheme} className="w-full bg-[var(--bg)] text-[var(--text)]">
              <Specimen compact />
            </ThemeScope>
          </div>

          {/* Curated Metadata */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-2">
              <StudioBadge tone="accent">{selectedStyle.category}</StudioBadge>
              <h1 className="font-heading text-3xl sm:text-4xl font-semibold text-[var(--color-ink)]">
                {selectedStyle.name}
              </h1>
              <p className="text-base text-[var(--color-ink-secondary)] leading-relaxed">
                {selectedStyle.tagline}
              </p>
            </div>

            <Panel className="p-5 space-y-4">
              <div className="space-y-2">
                <h2 className="text-xs font-semibold uppercase tracking-wider text-[var(--color-ink-muted)]">
                  Default Pairing
                </h2>
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div className="p-3 rounded-[10px] bg-[var(--color-surface-muted)]">
                    <div className="text-xs text-[var(--color-ink-muted)]">Palette</div>
                    <div className="font-medium text-[var(--color-ink)] mt-0.5">
                      {stylePalette.name}
                    </div>
                  </div>
                  <div className="p-3 rounded-[10px] bg-[var(--color-surface-muted)]">
                    <div className="text-xs text-[var(--color-ink-muted)]">Typography</div>
                    <div className="font-medium text-[var(--color-ink)] mt-0.5">
                      {styleFont.name}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-1.5 pt-1">
                  {[
                    stylePalette.bg,
                    stylePalette.surface,
                    stylePalette.text,
                    stylePalette.accent,
                    stylePalette.accent2,
                  ].map((hex, i) => (
                    <span
                      key={i}
                      title={hex}
                      className="h-6 flex-1 rounded-[6px] border border-[var(--color-border-strong)]"
                      style={{ backgroundColor: hex }}
                    />
                  ))}
                </div>
              </div>

              <div className="border-t border-[var(--color-border)] pt-4 space-y-2">
                <h2 className="text-xs font-semibold uppercase tracking-wider text-[var(--color-ink-muted)]">
                  Signature Principles
                </h2>
                <ul className="space-y-1.5 text-sm text-[var(--color-ink-secondary)]">
                  {selectedStyle.rules.map((rule, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-[var(--color-accent-ink)] shrink-0 mt-0.5" />
                      <span>{rule}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border-t border-[var(--color-border)] pt-4 space-y-2">
                <h2 className="text-xs font-semibold uppercase tracking-wider text-[var(--color-ink-muted)]">
                  Best Suited For
                </h2>
                <div className="flex flex-wrap gap-1.5">
                  {selectedStyle.bestFor.map((item) => (
                    <StudioBadge key={item}>{item}</StudioBadge>
                  ))}
                </div>
              </div>

              <div className="border-t border-[var(--color-border)] pt-3">
                <button
                  type="button"
                  onClick={() => setShowAdvancedMeta((v) => !v)}
                  className="w-full min-h-[40px] flex items-center justify-between text-xs font-medium text-[var(--color-ink-secondary)] hover:text-[var(--color-ink)] cursor-pointer"
                >
                  <span>Technical geometry &amp; token metadata</span>
                  {showAdvancedMeta ? (
                    <ChevronUp className="w-4 h-4" />
                  ) : (
                    <ChevronDown className="w-4 h-4" />
                  )}
                </button>
                {showAdvancedMeta && (
                  <pre className="mt-2 p-3 rounded-[10px] bg-[var(--color-surface-muted)] text-xs font-mono text-[var(--color-ink-secondary)] overflow-x-auto">
                    {JSON.stringify(
                      {
                        id: selectedStyle.id,
                        variant: selectedStyle.variant,
                        geometry: selectedStyle.defaults.geometry,
                      },
                      null,
                      2
                    )}
                  </pre>
                )}
              </div>
            </Panel>
          </div>
        </div>
      </div>
    );
  }

  // Resource Detail View for a selected Blueprint / Showcase
  if (selectedBlueprint) {
    const isShowcase = SHOWCASE_GROUPS.has(selectedBlueprint.group);
    return (
      <div className="w-full min-w-0 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-8 space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => setSelectedResourceId(null)}
            className="inline-flex items-center gap-1.5 min-h-[44px] px-3 rounded-[10px] text-sm font-medium text-[var(--color-ink-secondary)] hover:text-[var(--color-ink)] hover:bg-[var(--color-surface)] cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Back to blueprints</span>
          </button>

          <PrimaryButton
            size="md"
            onClick={() => {
              setBlueprint(selectedBlueprint.id);
              setStage('mix');
            }}
          >
            <span>{isShowcase ? 'Inspect in Studio' : 'Use in Studio'}</span>
            <ArrowRight className="w-4 h-4" />
          </PrimaryButton>
        </div>

        <Panel className="p-6 sm:p-8 max-w-4xl space-y-6">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <StudioBadge tone="accent">{selectedBlueprint.group}</StudioBadge>
              <StudioBadge tone={isShowcase ? 'neutral' : 'success'}>
                {isShowcase ? 'Art-Directed Showcase' : 'Reusable Template'}
              </StudioBadge>
            </div>
            <h1 className="font-heading text-3xl font-semibold text-[var(--color-ink)]">
              {selectedBlueprint.name}
            </h1>
            <p className="text-base text-[var(--color-ink-secondary)]">
              {selectedBlueprint.tagline}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
            <div className="p-4 rounded-[12px] bg-[var(--color-surface-muted)] space-y-1">
              <div className="text-xs font-medium text-[var(--color-ink-muted)]">Deliverable</div>
              <div className="text-[var(--color-ink)]">{selectedBlueprint.deliverable}</div>
            </div>
            <div className="p-4 rounded-[12px] bg-[var(--color-surface-muted)] space-y-1">
              <div className="text-xs font-medium text-[var(--color-ink-muted)]">Direction</div>
              <div className="text-[var(--color-ink)]">{selectedBlueprint.defaultDirection}</div>
            </div>
          </div>

          <div className="space-y-2">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-[var(--color-ink-muted)]">
              Acceptance Highlights
            </h2>
            <ul className="space-y-1.5 text-sm text-[var(--color-ink-secondary)]">
              {selectedBlueprint.unique.acceptance.map((acc, i) => (
                <li key={i} className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-[var(--color-accent-ink)] shrink-0 mt-0.5" />
                  <span>{acc}</span>
                </li>
              ))}
            </ul>
          </div>
        </Panel>
      </div>
    );
  }

  // Explore Homepage
  if (exploreSection === 'home') {
    const featuredStyles = styleItems.slice(0, 6);

    return (
      <div className="w-full min-w-0 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-8 sm:py-12 space-y-16">
        {/* Compact Editorial Hero */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-4">
              <h1 className="font-heading text-4xl sm:text-5xl lg:text-[56px] font-semibold tracking-tight leading-[1.05] text-[var(--color-ink)]">
                Design better. Build with intention.
              </h1>
              <p className="text-base sm:text-lg text-[var(--color-ink-secondary)] max-w-[540px] leading-relaxed">
                Explore UI styles, reusable components, blueprints and motion effects. Preview, combine and customize them, by hand or through your AI workflow.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <PrimaryButton size="lg" onClick={() => openSection('styles')}>
                <span>Explore the library</span>
                <ArrowRight className="w-4 h-4" />
              </PrimaryButton>
              <SecondaryButton size="lg" onClick={() => setStage('mix')}>
                <span>Open Studio</span>
              </SecondaryButton>
            </div>

            <p className="text-xs font-mono text-[var(--color-ink-muted)]">
              Human-friendly interface · MCP-ready resources · Free to explore
            </p>
          </div>

          {/* Endlessly Looping Live Theme Showcase */}
          <div
            className="lg:col-span-6"
            onMouseEnter={() => setHeroHovered(true)}
            onMouseLeave={() => setHeroHovered(false)}
          >
            <Panel className="overflow-hidden border-[var(--color-border-strong)]">
              <div className="px-4 py-2 border-b border-[var(--color-border)] bg-[var(--color-surface-muted)] flex items-center justify-between gap-2 text-xs">
                <div className="flex items-center gap-2 min-w-0">
                  <span
                    className={`w-2 h-2 rounded-full shrink-0 ${
                      heroRunning ? 'bg-[var(--color-accent)] animate-pulse' : 'bg-[var(--color-ink-muted)]'
                    }`}
                    aria-hidden="true"
                  />
                  <span className="font-medium text-[var(--color-ink)] truncate">
                    {resolvedHero.style.name} · {resolvedHero.palette.name}
                  </span>
                  <span className="hidden sm:inline-block px-1.5 py-0.5 rounded bg-[var(--color-surface)] border border-[var(--color-border)] text-[10px] font-mono text-[var(--color-ink-muted)] shrink-0">
                    {activeHeroTransition.name}
                  </span>
                </div>

                <div className="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    onClick={() => setHeroPaused((p) => !p)}
                    aria-label={heroPaused ? 'Resume theme showcase loop' : 'Pause theme showcase loop'}
                    title={heroPaused ? 'Resume loop' : 'Pause loop'}
                    className="w-7 h-7 rounded-[7px] flex items-center justify-center text-[var(--color-ink-secondary)] hover:text-[var(--color-ink)] hover:bg-[var(--color-surface)] cursor-pointer transition-colors"
                  >
                    {heroPaused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
                  </button>
                  <button
                    type="button"
                    onClick={() => setHeroIndex((i) => (i + 1) % Math.max(1, heroReel.length))}
                    aria-label="Next showcase theme"
                    title="Next theme"
                    className="w-7 h-7 rounded-[7px] flex items-center justify-center text-[var(--color-ink-secondary)] hover:text-[var(--color-ink)] hover:bg-[var(--color-surface)] cursor-pointer transition-colors"
                  >
                    <SkipForward className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => applyThemeDirectly(heroTheme)}
                    className="ml-1 text-xs font-medium text-[var(--color-accent-ink)] hover:underline cursor-pointer whitespace-nowrap"
                  >
                    <span className="hidden sm:inline">Customize in Studio</span>
                    <span className="sm:hidden">Studio</span>
                  </button>
                </div>
              </div>

              {/* Cycle Progress Bar */}
              <div className="h-[2px] w-full bg-[var(--color-border)] overflow-hidden">
                {heroRunning ? (
                  <motion.div
                    key={`progress-${heroIndex}`}
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: HERO_INTERVAL_MS / 1000, ease: 'linear' }}
                    style={{ transformOrigin: 'left center' }}
                    className="h-full w-full bg-[var(--color-accent)]"
                  />
                ) : (
                  <div className="h-full w-full bg-[var(--color-ink-muted)]/30" />
                )}
              </div>

              <div className="relative h-[288px] overflow-hidden bg-[var(--color-surface)]">
                <AnimatePresence initial={false} mode="sync">
                  <motion.div
                    key={heroTheme.styleId}
                    initial={prefersReducedMotion ? { opacity: 0 } : activeHeroTransition.initial}
                    animate={prefersReducedMotion ? { opacity: 1 } : activeHeroTransition.animate}
                    exit={prefersReducedMotion ? { opacity: 0 } : activeHeroTransition.exit}
                    transition={{
                      duration: prefersReducedMotion ? 0.15 : 0.65,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="absolute inset-0 w-full h-full"
                    style={{ zIndex: 2 }}
                  >
                    <ThemeScope theme={heroTheme} className="w-full h-full bg-[var(--bg)] text-[var(--text)]">
                      <Specimen compact />
                    </ThemeScope>
                  </motion.div>
                </AnimatePresence>
              </div>
            </Panel>
          </div>
        </section>

        {/* Horizontally Scrollable Category Jump Strip */}
        <nav aria-label="Resource categories" className="w-full max-w-full flex items-center gap-2 overflow-x-auto pb-1">
          {[
            { label: 'UI Styles', count: styleItems.length, onClick: () => openSection('styles') },
            { label: 'Blueprints', count: BLUEPRINTS.length, onClick: () => openSection('blueprints') },
            { label: 'Color Palettes', count: PALETTES.length, onClick: () => openSection('palettes') },
            { label: 'Typography', count: FONT_PAIRS.length, onClick: () => openSection('typography') },
            { label: 'Motion', count: MOTION_EFFECTS.length, onClick: () => setStage('motion') },
            { label: 'Specimen', count: 1, onClick: () => openSection('components') },
          ].map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={item.onClick}
              className="min-h-[44px] px-4 py-2 rounded-full bg-[var(--color-surface)] hover:bg-[var(--color-surface-muted)] border border-[var(--color-border)] hover:border-[var(--color-border-strong)] inline-flex items-center gap-2 text-xs font-medium text-[var(--color-ink)] whitespace-nowrap shrink-0 cursor-pointer transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--color-accent)]"
            >
              <span>{item.label}</span>
              <span className="font-mono text-[11px] text-[var(--color-ink-muted)]">{item.count}</span>
            </button>
          ))}
        </nav>

        {/* Optional Starting Guide */}
        {!guideDismissed ? (
          <section aria-label="Starting guide" className="border-y border-[var(--color-border)] py-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="font-heading text-base font-semibold text-[var(--color-ink)]">
                  What are you making?
                </h2>
                <p className="text-sm text-[var(--color-ink-secondary)]">
                  Optional starting paths into the library.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {[
                  {
                    label: 'A website',
                    onClick: () => {
                      setBlueprintGroup('Marketing');
                      openSection('blueprints');
                    },
                  },
                  {
                    label: 'A UI system',
                    onClick: () => openSection('styles', 'Clean & Structured'),
                  },
                  {
                    label: 'An animation',
                    onClick: () => setStage('motion'),
                  },
                  {
                    label: 'A visual direction',
                    onClick: () => openSection('styles'),
                  },
                ].map((choice) => (
                  <button
                    key={choice.label}
                    type="button"
                    onClick={choice.onClick}
                    className="min-h-[44px] px-4 py-2 rounded-[10px] bg-[var(--color-surface)] hover:bg-[var(--color-surface-muted)] border border-[var(--color-border-strong)] text-sm font-medium text-[var(--color-ink)] cursor-pointer transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--color-accent)]"
                  >
                    {choice.label}
                  </button>
                ))}
                <GhostButton size="sm" onClick={() => setGuideDismissed(true)}>
                  Skip
                </GhostButton>
              </div>
            </div>
          </section>
        ) : (
          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => setGuideDismissed(false)}
              className="text-xs text-[var(--color-ink-muted)] hover:text-[var(--color-ink)] underline cursor-pointer"
            >
              Show starting guide
            </button>
          </div>
        )}

        {/* Resource Category Grid */}
        <section className="space-y-6">
          <div className="flex items-end justify-between gap-4">
            <div>
              <h2 className="font-heading text-2xl sm:text-[28px] font-semibold text-[var(--color-ink)]">
                Explore the library
              </h2>
              <p className="text-sm text-[var(--color-ink-secondary)] mt-1">
                Browse modular styles, color systems, typography pairings, blueprints, and motion.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              {
                title: 'UI Styles',
                count: styleItems.length,
                desc: 'Editorial, Swiss, Bento, Tactile, and Retro visual systems.',
                icon: Layers,
                onClick: () => openSection('styles'),
              },
              {
                title: 'Blueprints & Showcases',
                count: BLUEPRINTS.length,
                desc: 'Product dashboards, marketing layouts, and art-directed references.',
                icon: LayoutGrid,
                onClick: () => openSection('blueprints'),
              },
              {
                title: 'Color Palettes',
                count: PALETTES.length,
                desc: 'Semantic surface, text, border, and accent token palettes.',
                icon: PaletteIcon,
                onClick: () => openSection('palettes'),
              },
              {
                title: 'Typography',
                count: FONT_PAIRS.length,
                desc: 'Bundled display, body, and monospace pairings with scale tuning.',
                icon: Type,
                onClick: () => openSection('typography'),
              },
              {
                title: 'Motion Library',
                count: MOTION_EFFECTS.length,
                desc: 'Entrances, hover physics, transitions, loaders, and timing curves.',
                icon: Sparkles,
                onClick: () => setStage('motion'),
              },
              {
                title: 'Components & Specimen',
                count: 1,
                desc: 'Live interactive cards, inputs, badges, and buttons under your tokens.',
                icon: Box,
                onClick: () => openSection('components'),
              },
            ].map((cat) => {
              const Icon = cat.icon;
              return (
                <button
                  key={cat.title}
                  type="button"
                  onClick={cat.onClick}
                  className="group text-left p-5 rounded-[14px] bg-[var(--color-surface)] hover:bg-[var(--color-surface-muted)]/60 border border-[var(--color-border)] hover:border-[var(--color-border-strong)] transition-colors cursor-pointer flex flex-col justify-between gap-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--color-accent)]"
                >
                  <div className="flex items-center justify-between">
                    <span className="w-9 h-9 rounded-[10px] bg-[var(--color-surface-muted)] border border-[var(--color-border)] flex items-center justify-center text-[var(--color-ink)]">
                      <Icon className="w-4 h-4" />
                    </span>
                    <span className="text-xs font-mono text-[var(--color-ink-muted)]">
                      {cat.count}
                    </span>
                  </div>
                  <div className="space-y-1">
                    <h3 className="font-heading text-lg font-semibold text-[var(--color-ink)] flex items-center justify-between">
                      <span>{cat.title}</span>
                      <ArrowRight className="w-4 h-4 text-[var(--color-ink-muted)] group-hover:text-[var(--color-ink)] transition-colors" />
                    </h3>
                    <p className="text-sm text-[var(--color-ink-secondary)] leading-relaxed">
                      {cat.desc}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Curated Styles Preview */}
        <section className="space-y-6">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h2 className="font-heading text-2xl font-semibold text-[var(--color-ink)]">
                Featured styles
              </h2>
              <p className="text-sm text-[var(--color-ink-secondary)] mt-1">
                Select any direction to inspect its tokens or open it in Studio.
              </p>
            </div>
            <SecondaryButton size="sm" onClick={() => openSection('styles')}>
              View all {styleItems.length}
            </SecondaryButton>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {featuredStyles.map((s) => {
              const pal = PALETTES.find((p) => p.id === s.defaults.paletteId) ?? PALETTES[0];
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => {
                    setExploreSection('styles');
                    setSelectedResourceId(s.id);
                  }}
                  className="text-left rounded-[14px] overflow-hidden bg-[var(--color-surface)] border border-[var(--color-border)] hover:border-[var(--color-border-strong)] transition-colors cursor-pointer flex flex-col focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--color-accent)]"
                >
                  <div
                    className="h-28 p-4 flex flex-col justify-between border-b border-[var(--color-border)]"
                    style={{ backgroundColor: pal.bg, color: pal.text }}
                  >
                    <div className="flex items-center justify-between">
                      <span
                        className="text-xs font-mono px-2 py-0.5 rounded"
                        style={{ backgroundColor: pal.surface, color: pal.text }}
                      >
                        {s.defaults.geometry.radius}px
                      </span>
                      <span className="flex gap-1">
                        {[pal.surface, pal.accent, pal.accent2].map((hex, idx) => (
                          <span
                            key={idx}
                            className="w-3 h-3 rounded-full border border-black/15"
                            style={{ backgroundColor: hex }}
                          />
                        ))}
                      </span>
                    </div>
                    <div className="font-heading text-lg font-semibold leading-tight">
                      {s.name}
                    </div>
                  </div>
                  <div className="p-4 space-y-1.5">
                    <div className="text-xs text-[var(--color-ink-muted)]">{s.category}</div>
                    <p className="text-sm text-[var(--color-ink-secondary)] line-clamp-2">
                      {s.tagline}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Studio, Motion in Action & MCP Feature Highlights */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
          <Panel muted className="p-6 flex flex-col justify-between gap-4">
            <div className="space-y-1.5">
              <div className="text-[11px] font-mono text-[var(--color-ink-muted)]">Workspace</div>
              <h2 className="font-heading text-xl font-semibold text-[var(--color-ink)]">
                Studio Workspace
              </h2>
              <p className="text-sm text-[var(--color-ink-secondary)] leading-relaxed">
                Combine any style, palette, font pairing, and radius with live preview and contextual inspectors.
              </p>
            </div>
            <div>
              <SecondaryButton size="md" onClick={() => setStage('mix')}>
                Open Studio
              </SecondaryButton>
            </div>
          </Panel>

          <Panel muted className="p-6 flex flex-col justify-between gap-4">
            <div className="space-y-2.5">
              <div className="text-[11px] font-mono text-[var(--color-ink-muted)]">Motion</div>
              <h2 className="font-heading text-xl font-semibold text-[var(--color-ink)]">
                Motion in Action
              </h2>
              <div
                className="h-24 rounded-[10px] border flex items-center justify-center overflow-hidden"
                style={{ backgroundColor: resolvedHero.palette.bg, borderColor: resolvedHero.palette.border }}
              >
                <EffectSandbox
                  effectId="fade-up"
                  palette={resolvedHero.palette}
                  radius={theme.geometry.radius}
                />
              </div>
              <p className="text-sm text-[var(--color-ink-secondary)] leading-relaxed">
                Explore {MOTION_EFFECTS.length} transitions and micro-interactions and apply them directly to Studio roles.
              </p>
            </div>
            <div>
              <SecondaryButton size="md" onClick={() => setStage('motion')}>
                Open Motion Lab
              </SecondaryButton>
            </div>
          </Panel>

          <Panel muted className="p-6 flex flex-col justify-between gap-4">
            <div className="space-y-1.5">
              <div className="text-[11px] font-mono text-[var(--color-ink-muted)]">Agent Interface</div>
              <h2 className="font-heading text-xl font-semibold text-[var(--color-ink)]">
                MCP for tools and agents
              </h2>
              <p className="text-sm text-[var(--color-ink-secondary)] leading-relaxed">
                Connect any MCP client or AI workflow to inspect the same styles, blueprints, and 96 motion tools.
              </p>
            </div>
            <div>
              <SecondaryButton
                size="md"
                onClick={() => onOpenIntegrations?.()}
              >
                <Bot className="w-4 h-4" />
                <span>Connect an MCP client</span>
              </SecondaryButton>
            </div>
          </Panel>
        </section>

        {/* Real Recently Viewed History (shown only when real history exists) */}
        {recentResourceIds.length > 0 && (
          <section className="space-y-3 pt-2 border-t border-[var(--color-border)]">
            <h2 className="font-heading text-base font-semibold text-[var(--color-ink)]">
              Recently viewed
            </h2>
            <div className="flex flex-wrap gap-2">
              {recentResourceIds
                .map((id) => {
                  const s = styleItems.find((item) => item.id === id);
                  if (s) return { id: s.id, name: s.name, kind: 'styles' as const };
                  const bp = BLUEPRINTS.find((item) => item.id === id);
                  if (bp) return { id: bp.id, name: bp.name, kind: 'blueprints' as const };
                  return null;
                })
                .filter((x): x is { id: string; name: string; kind: 'styles' | 'blueprints' } => x !== null)
                .map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setExploreSection(item.kind);
                      setSelectedResourceId(item.id);
                    }}
                    className="min-h-[40px] px-3.5 py-1.5 rounded-[10px] bg-[var(--color-surface)] hover:bg-[var(--color-surface-muted)] border border-[var(--color-border)] text-xs font-medium text-[var(--color-ink)] cursor-pointer transition-colors"
                  >
                    {item.name}
                  </button>
                ))}
            </div>
          </section>
        )}
      </div>
    );
  }

  // Resource Library Views (Styles, Blueprints, Palettes, Typography, Components)
  return (
    <div className="w-full min-w-0 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-8 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[var(--color-border)] pb-5">
        <div className="space-y-1">
          <button
            type="button"
            onClick={() => openSection('home')}
            className="inline-flex items-center gap-1 text-xs font-medium text-[var(--color-ink-secondary)] hover:text-[var(--color-ink)] cursor-pointer mb-1"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
            <span>Explore overview</span>
          </button>
          <h1 className="font-heading text-3xl font-semibold text-[var(--color-ink)]">
            Resource Library
          </h1>
          <p className="text-sm text-[var(--color-ink-secondary)]">
            Select any resource to inspect details or apply it in Studio.
          </p>
        </div>

        {/* Section Tabs */}
        <div className="flex items-center gap-1 overflow-x-auto pb-1">
          {(
            [
              { id: 'styles', label: `Styles (${styleItems.length})` },
              { id: 'blueprints', label: `Blueprints (${BLUEPRINTS.length})` },
              { id: 'palettes', label: `Palettes (${PALETTES.length})` },
              { id: 'typography', label: `Typography (${FONT_PAIRS.length})` },
              { id: 'components', label: 'Specimen' },
            ] as { id: ExploreSection; label: string }[]
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => openSection(tab.id)}
              className={`min-h-[40px] px-3.5 py-1.5 rounded-[10px] text-xs font-medium whitespace-nowrap cursor-pointer transition-colors ${
                exploreSection === tab.id
                  ? 'bg-[var(--color-ink)] text-[var(--color-canvas)] font-semibold'
                  : 'bg-[var(--color-surface)] border border-[var(--color-border)] text-[var(--color-ink-secondary)] hover:text-[var(--color-ink)]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Search + Compact Filter Row */}
      {exploreSection !== 'components' && (
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex flex-col sm:flex-row sm:items-center gap-3 w-full sm:w-auto">
            <SearchInput
              value={libraryQuery}
              onChange={setLibraryQuery}
              placeholder={`Search ${exploreSection}...`}
              aria-label={`Search ${exploreSection}`}
              className="w-full sm:w-72"
            />
            {(exploreSection === 'styles' || exploreSection === 'blueprints') && (
              <div
                role="group"
                aria-label="Sort resources"
                className="inline-flex p-0.5 rounded-[10px] bg-[var(--color-surface)] border border-[var(--color-border)] text-xs self-start sm:self-auto"
              >
                <button
                  type="button"
                  onClick={() => setLibrarySort('default')}
                  aria-pressed={librarySort === 'default'}
                  className={`min-h-[36px] px-3 rounded-[8px] font-medium cursor-pointer transition-colors ${
                    librarySort === 'default'
                      ? 'bg-[var(--color-surface-muted)] text-[var(--color-ink)] font-semibold'
                      : 'text-[var(--color-ink-secondary)] hover:text-[var(--color-ink)]'
                  }`}
                >
                  Featured
                </button>
                <button
                  type="button"
                  onClick={() => setLibrarySort('az')}
                  aria-pressed={librarySort === 'az'}
                  className={`min-h-[36px] px-3 rounded-[8px] font-medium cursor-pointer transition-colors ${
                    librarySort === 'az'
                      ? 'bg-[var(--color-surface-muted)] text-[var(--color-ink)] font-semibold'
                      : 'text-[var(--color-ink-secondary)] hover:text-[var(--color-ink)]'
                  }`}
                >
                  A–Z
                </button>
              </div>
            )}
          </div>

          {(exploreSection === 'styles' || exploreSection === 'blueprints') && (
            <>
              {/* Desktop inline filter row */}
              <div className="hidden md:flex items-center gap-1.5 flex-wrap">
                {(exploreSection === 'styles'
                  ? categories
                  : ['All', 'Product UI', 'Presentation & Story', 'Marketing', 'Industry Homepages']
                ).map((cat) => {
                  const active =
                    exploreSection === 'styles' ? exploreCategory === cat : blueprintGroup === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() =>
                        exploreSection === 'styles'
                          ? setExploreCategory(cat)
                          : setBlueprintGroup(cat)
                      }
                      className={`min-h-[36px] px-3 py-1 rounded-[8px] text-xs font-medium cursor-pointer transition-colors ${
                        active
                          ? 'bg-[var(--color-accent-soft)] text-[var(--color-accent-ink)] border border-[var(--color-accent)]/30 font-semibold'
                          : 'bg-[var(--color-surface)] border border-[var(--color-border)] text-[var(--color-ink-secondary)] hover:text-[var(--color-ink)]'
                      }`}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>

              {/* Mobile filter button */}
              <div className="md:hidden">
                <SecondaryButton size="md" onClick={() => setMobileFilterOpen(true)} className="w-full">
                  <Filter className="w-4 h-4" />
                  <span>
                    Filter:{' '}
                    {exploreSection === 'styles' ? exploreCategory : blueprintGroup}
                  </span>
                </SecondaryButton>
              </div>
            </>
          )}
        </div>
      )}

      {/* Styles Grid */}
      {exploreSection === 'styles' && (
        filteredStyles.length === 0 ? (
          <EmptyState
            title="No styles match your filter"
            description="Clear the search query or reset the category filter to browse all styles."
            action={
              <SecondaryButton
                onClick={() => {
                  setLibraryQuery('');
                  setExploreCategory('All');
                }}
              >
                Reset filters
              </SecondaryButton>
            }
          />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredStyles.map((s) => {
              const pal = PALETTES.find((p) => p.id === s.defaults.paletteId) ?? PALETTES[0];
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setSelectedResourceId(s.id)}
                  className="text-left rounded-[14px] overflow-hidden bg-[var(--color-surface)] border border-[var(--color-border)] hover:border-[var(--color-border-strong)] transition-colors cursor-pointer flex flex-col focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--color-accent)]"
                >
                  <div
                    className="h-28 p-4 flex flex-col justify-between border-b border-[var(--color-border)]"
                    style={{ backgroundColor: pal.bg, color: pal.text }}
                  >
                    <div className="flex items-center justify-between">
                      <span
                        className="text-[11px] font-mono px-2 py-0.5 rounded"
                        style={{ backgroundColor: pal.surface, color: pal.text }}
                      >
                        {s.defaults.geometry.radius}px · {s.defaults.geometry.shadow}
                      </span>
                      <span className="flex gap-1">
                        {[pal.surface, pal.accent, pal.accent2].map((hex, i) => (
                          <span
                            key={i}
                            className="w-3 h-3 rounded-full border border-black/15"
                            style={{ backgroundColor: hex }}
                          />
                        ))}
                      </span>
                    </div>
                    <div className="font-heading text-lg font-semibold leading-tight">
                      {s.name}
                    </div>
                  </div>
                  <div className="p-4 space-y-1.5">
                    <div className="text-xs text-[var(--color-ink-muted)]">{s.category}</div>
                    <p className="text-sm text-[var(--color-ink-secondary)] line-clamp-2">
                      {s.tagline}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        )
      )}

      {/* Blueprints & Showcases Grid */}
      {exploreSection === 'blueprints' && (
        filteredBlueprints.length === 0 ? (
          <EmptyState
            title="No blueprints match"
            description="Reset the group filter or search query to see all 14 blueprints."
            action={
              <SecondaryButton
                onClick={() => {
                  setLibraryQuery('');
                  setBlueprintGroup('All');
                }}
              >
                Reset filters
              </SecondaryButton>
            }
          />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredBlueprints.map((bp) => {
              const isShowcase = SHOWCASE_GROUPS.has(bp.group);
              return (
                <button
                  key={bp.id}
                  type="button"
                  onClick={() => setSelectedResourceId(bp.id)}
                  className="text-left p-5 rounded-[14px] bg-[var(--color-surface)] border border-[var(--color-border)] hover:border-[var(--color-border-strong)] transition-colors cursor-pointer flex flex-col justify-between gap-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--color-accent)]"
                >
                  <div className="flex items-center justify-between gap-2">
                    <StudioBadge>{bp.group}</StudioBadge>
                    <StudioBadge tone={isShowcase ? 'neutral' : 'success'}>
                      {isShowcase ? 'Showcase' : 'Template'}
                    </StudioBadge>
                  </div>
                  <div className="space-y-1">
                    <h3 className="font-heading text-lg font-semibold text-[var(--color-ink)]">
                      {bp.name}
                    </h3>
                    <p className="text-sm text-[var(--color-ink-secondary)] line-clamp-2">
                      {bp.tagline}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        )
      )}

      {/* Palettes Grid */}
      {exploreSection === 'palettes' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {filteredPalettes.map((pal) => (
            <button
              key={pal.id}
              type="button"
              onClick={() => {
                setPalette(pal.id);
                setStage('mix');
              }}
              className="text-left p-4 rounded-[14px] bg-[var(--color-surface)] border border-[var(--color-border)] hover:border-[var(--color-border-strong)] transition-colors cursor-pointer space-y-3 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--color-accent)]"
            >
              <div className="h-12 rounded-[8px] overflow-hidden flex border border-[var(--color-border)]">
                {[pal.bg, pal.surface, pal.text, pal.accent, pal.accent2].map((hex, i) => (
                  <span key={i} className="flex-1 h-full" style={{ backgroundColor: hex }} />
                ))}
              </div>
              <div>
                <div className="font-medium text-sm text-[var(--color-ink)]">{pal.name}</div>
                <div className="text-xs font-mono text-[var(--color-ink-muted)] mt-0.5">
                  {pal.bg} · {pal.accent}
                </div>
              </div>
            </button>
          ))}
        </div>
      )}

      {/* Typography Grid */}
      {exploreSection === 'typography' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredFonts.map((f) => (
            <button
              key={f.id}
              type="button"
              onMouseEnter={() => loadFontPair(f.id)}
              onClick={() => {
                loadFontPair(f.id);
                setFont(f.id);
                setStage('mix');
              }}
              className="text-left p-5 rounded-[14px] bg-[var(--color-surface)] border border-[var(--color-border)] hover:border-[var(--color-border-strong)] transition-colors cursor-pointer space-y-3 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--color-accent)]"
            >
              <div
                className="text-2xl font-bold text-[var(--color-ink)]"
                style={{ fontFamily: f.heading, letterSpacing: f.tracking }}
              >
                {f.name}
              </div>
              <div className="text-xs font-mono text-[var(--color-ink-muted)]">
                Tracking {f.tracking} · Weight {f.headingWeight}/{f.bodyWeight}
              </div>
            </button>
          ))}
        </div>
      )}

      {/* Components Specimen */}
      {exploreSection === 'components' && (
        <Panel className="overflow-hidden border-[var(--color-border-strong)]">
          <div className="px-4 py-3 border-b border-[var(--color-border)] bg-[var(--color-surface-muted)] flex flex-wrap items-center justify-between gap-2">
            <span className="text-sm font-medium text-[var(--color-ink)]">
              Interactive Component Specimen ({resolvedHero.style.name})
            </span>
            <PrimaryButton size="sm" onClick={() => setStage('mix')}>
              Edit in Studio
            </PrimaryButton>
          </div>
          <ThemeScope theme={theme} className="w-full">
            <Specimen />
          </ThemeScope>
        </Panel>
      )}

      {/* Mobile Filter Bottom Sheet */}
      {mobileFilterOpen && (
        <div
          className="md:hidden fixed inset-0 z-50 bg-black/45 flex items-end"
          onClick={() => setMobileFilterOpen(false)}
        >
          <div
            role="dialog"
            aria-label="Filter resources"
            onClick={(e) => e.stopPropagation()}
            className="w-full rounded-t-[20px] bg-[var(--color-surface)] border-t border-[var(--color-border)] p-4 pb-[calc(1rem+env(safe-area-inset-bottom))] space-y-3"
          >
            <div className="flex items-center justify-between pb-2 border-b border-[var(--color-border)]">
              <span className="font-heading font-semibold text-base text-[var(--color-ink)]">
                Filter by category
              </span>
              <button
                type="button"
                onClick={() => setMobileFilterOpen(false)}
                aria-label="Close filter sheet"
                className="min-h-[44px] min-w-[44px] flex items-center justify-center"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="grid grid-cols-1 gap-1.5">
              {(exploreSection === 'styles'
                ? categories
                : ['All', 'Product UI', 'Presentation & Story', 'Marketing', 'Industry Homepages']
              ).map((cat) => {
                const active =
                  exploreSection === 'styles' ? exploreCategory === cat : blueprintGroup === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => {
                      if (exploreSection === 'styles') setExploreCategory(cat);
                      else setBlueprintGroup(cat);
                      setMobileFilterOpen(false);
                    }}
                    className={`min-h-[44px] px-3 py-2 rounded-[10px] text-left text-sm font-medium ${
                      active
                        ? 'bg-[var(--color-accent-soft)] text-[var(--color-accent-ink)] font-semibold'
                        : 'text-[var(--color-ink)] hover:bg-[var(--color-surface-muted)]'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
