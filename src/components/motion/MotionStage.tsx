import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { useStore } from '@/state/store';
import { getResolvedTheme } from '@/theme/applyTheme';
import { copyToClipboard } from '@/theme/exporters';
import {
  MOTION_CATEGORIES,
  MOTION_EFFECTS,
  EASING_PRESETS,
  MOTION_RECIPES,
  MotionCategory,
  MotionEffectDef,
} from '@/data/motionPlaybook';
import { EffectSandbox } from './EffectSandbox';
import {
  Copy,
  Check,
  Sparkles,
  Gauge,
  BookOpen,
  Accessibility,
  ArrowRight,
  ChevronLeft,
  ChevronDown,
  ChevronUp,
  RotateCcw,
  Pause,
  Play,
} from 'lucide-react';
import {
  PrimaryButton,
  SecondaryButton,
  Panel,
  StudioBadge,
  SearchInput,
  EmptyState,
} from '@/components/ui';

type SubTab = 'effects' | 'timing' | 'recipes';

const MotionTilePreview: React.FC<{
  effectId: string;
  palette: ReturnType<typeof getResolvedTheme>['palette'];
  radius: number;
  animateGrid: boolean;
  reducedMotion: boolean;
  tabVisible: boolean;
}> = ({ effectId, palette, radius, animateGrid, reducedMotion, tabVisible }) => {
  const hostRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(true);

  useEffect(() => {
    const el = hostRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      (entries) => {
        setInView(Boolean(entries[0]?.isIntersecting));
      },
      { rootMargin: '80px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const isRunning = animateGrid && !reducedMotion && tabVisible && inView;

  return (
    <div
      ref={hostRef}
      className={`h-32 rounded-[10px] border flex items-center justify-center relative overflow-hidden ${
        !isRunning ? '[&_*]:!animate-none' : ''
      }`}
      style={{ backgroundColor: palette.bg, borderColor: palette.border }}
    >
      <EffectSandbox effectId={effectId} palette={palette} radius={radius} active={isRunning} />
    </div>
  );
};

export const MotionStage: React.FC = () => {
  const {
    theme,
    setStage,
    motionProfile,
    setMotionSlot,
    setMotionProfile,
    selectedMotionId,
    setSelectedMotionId,
  } = useStore();
  const { style, palette, font } = getResolvedTheme(theme);

  const [subTab, setSubTab] = useState<SubTab>('effects');
  const [category, setCategory] = useState<MotionCategory>('All');
  const [query, setQuery] = useState('');
  const [speed, setSpeed] = useState<number>(1);
  const [reducedMotion, setReducedMotion] = useState<boolean>(() =>
    typeof window !== 'undefined' && typeof window.matchMedia === 'function'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );
  const [animateGrid, setAnimateGrid] = useState<boolean>(() =>
    typeof window !== 'undefined' && typeof window.matchMedia === 'function'
      ? !window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : true
  );
  const [tabVisible, setTabVisible] = useState(true);
  const [loopDetail, setLoopDetail] = useState(true);

  useEffect(() => {
    if (typeof document === 'undefined') return;
    const onVisibility = () => setTabVisible(!document.hidden);
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, []);
  const [replayCount, setReplayCount] = useState(1);
  const [showCode, setShowCode] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [codeTab, setCodeTab] = useState<'css' | 'js' | 'prompt'>('css');

  const selectedEffect: MotionEffectDef | null = useMemo(() => {
    if (!selectedMotionId) return null;
    return MOTION_EFFECTS.find((fx) => fx.id === selectedMotionId) ?? null;
  }, [selectedMotionId]);

  useEffect(() => {
    if (selectedMotionId) {
      setShowCode(false);
      setCodeTab('css');
    }
  }, [selectedMotionId]);

  const filteredEffects = useMemo(() => {
    const q = query.trim().toLowerCase();
    return MOTION_EFFECTS.filter((fx) => {
      if (category !== 'All' && fx.category !== category) return false;
      if (!q) return true;
      return (
        fx.name.toLowerCase().includes(q) ||
        fx.category.toLowerCase().includes(q) ||
        fx.target.toLowerCase().includes(q) ||
        fx.summary.toLowerCase().includes(q)
      );
    });
  }, [category, query]);

  const copyText = async (key: string, value: string) => {
    if (await copyToClipboard(value)) {
      setCopiedId(key);
      window.setTimeout(() => setCopiedId((curr) => (curr === key ? null : curr)), 1600);
    }
  };

  const buildAiEffectPrompt = (fx: MotionEffectDef) =>
    [
      `Implement "${fx.name}" (${fx.category}) using Style "${style.name}" (${palette.name}, ${font.heading}, radius ${theme.geometry.radius}px).`,
      `Target: ${fx.target} | Movement: ${fx.movement} | Timing: ${fx.duration}, ${fx.easing}.`,
      `Animate GPU-only properties and include @media (prefers-reduced-motion: reduce).`,
      ``,
      fx.cssCode,
      fx.jsCode ? `\n${fx.jsCode}` : '',
    ]
      .filter(Boolean)
      .join('\n');

  const motionScopeVars = {
    '--dl-speed': speed,
    '--dl-accent': palette.accent,
    '--dl-accent2': palette.accent2,
    '--dl-surface': palette.surface,
    '--dl-surface2': palette.surface2,
  } as React.CSSProperties;

  // Focused Effect Detail & Playground View
  if (selectedEffect) {
    const isAssigned =
      selectedEffect.slotAssignment &&
      motionProfile[selectedEffect.slotAssignment.slot] === selectedEffect.slotAssignment.value;

    return (
      <div
        style={motionScopeVars}
        className={`dl-motion-scope w-full min-w-0 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-8 space-y-6 ${
          reducedMotion || !loopDetail ? 'dl-reduce-motion' : ''
        }`}
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => setSelectedMotionId(null)}
            className="inline-flex items-center gap-1.5 min-h-[44px] px-3 rounded-[10px] text-sm font-medium text-[var(--color-ink-secondary)] hover:text-[var(--color-ink)] hover:bg-[var(--color-surface)] cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Back to Motion Lab</span>
          </button>

          <div className="flex items-center gap-2">
            {selectedEffect.slotAssignment && (
              <PrimaryButton
                size="md"
                onClick={() =>
                  setMotionSlot(
                    selectedEffect.slotAssignment!.slot,
                    selectedEffect.slotAssignment!.value
                  )
                }
              >
                {isAssigned ? <Check className="w-4 h-4" /> : <Sparkles className="w-4 h-4" />}
                <span>{isAssigned ? 'Applied to design' : 'Apply to design'}</span>
              </PrimaryButton>
            )}
            <SecondaryButton size="md" onClick={() => setStage('mix')}>
              <span>Return to Studio</span>
              <ArrowRight className="w-4 h-4" />
            </SecondaryButton>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Playground Stage */}
          <div className="lg:col-span-7 space-y-4">
            <Panel className="overflow-hidden border-[var(--color-border-strong)]">
              <div
                key={replayCount}
                className="h-64 sm:h-80 flex items-center justify-center relative overflow-hidden"
                style={{ backgroundColor: palette.bg }}
              >
                <EffectSandbox
                  effectId={selectedEffect.id}
                  palette={palette}
                  radius={theme.geometry.radius}
                />
              </div>

              {/* Compact Playground Controls */}
              <div className="p-4 border-t border-[var(--color-border)] bg-[var(--color-surface)] flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <SecondaryButton
                    size="sm"
                    onClick={() => {
                      setLoopDetail(true);
                      setReplayCount((c) => c + 1);
                    }}
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Replay</span>
                  </SecondaryButton>
                  <SecondaryButton size="sm" onClick={() => setLoopDetail((v) => !v)}>
                    {loopDetail ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                    <span>{loopDetail ? 'Pause loop' : 'Play loop'}</span>
                  </SecondaryButton>
                  <SecondaryButton
                    size="sm"
                    onClick={() => setReducedMotion((v) => !v)}
                    aria-pressed={reducedMotion}
                  >
                    <Accessibility className="w-3.5 h-3.5" />
                    <span>{reducedMotion ? 'Reduced on' : 'Reduced off'}</span>
                  </SecondaryButton>
                </div>

                <label className="flex items-center gap-2 text-xs text-[var(--color-ink-secondary)]">
                  <span>Speed</span>
                  <input
                    type="range"
                    aria-label="Playback speed"
                    min={0.5}
                    max={2}
                    step={0.25}
                    value={speed}
                    onChange={(e) => setSpeed(parseFloat(e.target.value))}
                    className="w-24 accent-[var(--color-accent)]"
                  />
                  <span className="font-mono text-[var(--color-ink)] w-9">{speed}x</span>
                </label>
              </div>
            </Panel>
          </div>

          {/* Effect Details & Expandable Code */}
          <div className="lg:col-span-5 space-y-4">
            <Panel className="p-5 space-y-4">
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <StudioBadge tone="accent">{selectedEffect.category}</StudioBadge>
                  {selectedEffect.slotAssignment && (
                    <StudioBadge>Role: {selectedEffect.slotAssignment.slot}</StudioBadge>
                  )}
                </div>
                <h1 className="font-heading text-2xl font-semibold text-[var(--color-ink)]">
                  {selectedEffect.name}
                </h1>
                <p className="text-sm text-[var(--color-ink-secondary)] leading-relaxed">
                  {selectedEffect.summary}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-2.5 text-xs">
                {[
                  ['Trigger', selectedEffect.trigger],
                  ['Duration', selectedEffect.duration],
                  ['Target', selectedEffect.target],
                  ['Easing', selectedEffect.easing],
                ].map(([label, val]) => (
                  <div
                    key={label}
                    className="p-3 rounded-[10px] bg-[var(--color-surface-muted)] border border-[var(--color-border)]"
                  >
                    <div className="text-[11px] text-[var(--color-ink-muted)]">{label}</div>
                    <div className="font-medium text-[var(--color-ink)] mt-0.5 break-words">
                      {val}
                    </div>
                  </div>
                ))}
              </div>

              <div className="border-t border-[var(--color-border)] pt-3">
                <button
                  type="button"
                  onClick={() => setShowCode((v) => !v)}
                  className="w-full min-h-[40px] flex items-center justify-between text-xs font-semibold text-[var(--color-ink-secondary)] hover:text-[var(--color-ink)] cursor-pointer"
                >
                  <span>CSS, JS &amp; prompt implementation</span>
                  {showCode ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                </button>

                {showCode && (
                  <div className="mt-3 space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <div className="inline-flex p-0.5 rounded-[8px] bg-[var(--color-surface-muted)] border border-[var(--color-border)] text-xs">
                        <button
                          type="button"
                          onClick={() => setCodeTab('css')}
                          className={`px-2.5 py-1 rounded-[6px] font-medium cursor-pointer ${
                            codeTab === 'css'
                              ? 'bg-[var(--color-surface)] text-[var(--color-ink)] shadow-sm'
                              : 'text-[var(--color-ink-secondary)]'
                          }`}
                        >
                          CSS
                        </button>
                        {selectedEffect.jsCode && (
                          <button
                            type="button"
                            onClick={() => setCodeTab('js')}
                            className={`px-2.5 py-1 rounded-[6px] font-medium cursor-pointer ${
                              codeTab === 'js'
                                ? 'bg-[var(--color-surface)] text-[var(--color-ink)] shadow-sm'
                                : 'text-[var(--color-ink-secondary)]'
                            }`}
                          >
                            JS
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => setCodeTab('prompt')}
                          className={`px-2.5 py-1 rounded-[6px] font-medium cursor-pointer ${
                            codeTab === 'prompt'
                              ? 'bg-[var(--color-surface)] text-[var(--color-ink)] shadow-sm'
                              : 'text-[var(--color-ink-secondary)]'
                          }`}
                        >
                          Prompt
                        </button>
                      </div>

                      <SecondaryButton
                        size="sm"
                        onClick={() => {
                          const text =
                            codeTab === 'css'
                              ? selectedEffect.cssCode
                              : codeTab === 'js'
                              ? selectedEffect.jsCode ?? selectedEffect.cssCode
                              : buildAiEffectPrompt(selectedEffect);
                          copyText(`detail-${codeTab}`, text);
                        }}
                      >
                        {copiedId === `detail-${codeTab}` ? (
                          <Check className="w-3.5 h-3.5 text-[var(--color-success)]" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" />
                        )}
                        <span>{copiedId === `detail-${codeTab}` ? 'Copied' : 'Copy'}</span>
                      </SecondaryButton>
                    </div>

                    <pre className="p-3 rounded-[10px] bg-[var(--color-surface-muted)] border border-[var(--color-border)] text-xs font-mono text-[var(--color-ink)] overflow-x-auto whitespace-pre-wrap leading-relaxed">
                      {codeTab === 'css'
                        ? selectedEffect.cssCode
                        : codeTab === 'js'
                        ? selectedEffect.jsCode
                        : buildAiEffectPrompt(selectedEffect)}
                    </pre>
                  </div>
                )}
              </div>
            </Panel>
          </div>
        </div>
      </div>
    );
  }

  // Motion Lab Browse View
  return (
    <div
      style={motionScopeVars}
      className={`dl-motion-scope w-full min-w-0 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-8 space-y-6 ${
        reducedMotion || !animateGrid ? 'dl-reduce-motion' : ''
      }`}
    >
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-[var(--color-border)] pb-5">
        <div className="space-y-1">
          <h1 className="font-heading text-3xl sm:text-4xl font-semibold text-[var(--color-ink)]">
            Motion Lab
          </h1>
          <p className="text-sm text-[var(--color-ink-secondary)]">
            Animation &amp; Transition Playground · {MOTION_EFFECTS.length} Live Effects across {MOTION_CATEGORIES.length - 1} categories
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex p-1 rounded-[10px] bg-[var(--color-surface)] border border-[var(--color-border)] text-xs">
            {[
              { id: 'effects' as SubTab, label: 'Effects', icon: Sparkles },
              { id: 'timing' as SubTab, label: 'Curves', icon: Gauge },
              { id: 'recipes' as SubTab, label: 'Recipes', icon: BookOpen },
            ].map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                type="button"
                onClick={() => setSubTab(id)}
                className={`min-h-[36px] px-3 py-1 rounded-[8px] flex items-center gap-1.5 font-medium cursor-pointer transition-colors ${
                  subTab === id
                    ? 'bg-[var(--color-surface-muted)] text-[var(--color-ink)] font-semibold'
                    : 'text-[var(--color-ink-secondary)] hover:text-[var(--color-ink)]'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{label}</span>
              </button>
            ))}
          </div>

          <SecondaryButton
            size="sm"
            onClick={() => setAnimateGrid((v) => !v)}
            aria-pressed={animateGrid}
          >
            {animateGrid ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            <span>{animateGrid ? 'Pause grid' : 'Animate grid'}</span>
          </SecondaryButton>

          <SecondaryButton
            size="sm"
            onClick={() => setReducedMotion((v) => !v)}
            aria-pressed={reducedMotion}
          >
            <Accessibility className="w-3.5 h-3.5" />
            <span>{reducedMotion ? 'Reduced motion' : 'Full motion'}</span>
          </SecondaryButton>
        </div>
      </div>

      {/* Tab 1: Effects Grid */}
      {subTab === 'effects' && (
        <div className="space-y-5">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
            <SearchInput
              value={query}
              onChange={setQuery}
              placeholder="Search motion effects..."
              aria-label="Search motion effects"
              className="w-full md:max-w-sm"
            />

            <div className="w-full max-w-full flex items-center gap-1.5 overflow-x-auto sm:flex-wrap sm:overflow-visible pb-1">
              {MOTION_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`min-h-[36px] px-3 py-1 rounded-[8px] text-xs font-medium whitespace-nowrap border cursor-pointer transition-colors ${
                    category === cat
                      ? 'bg-[var(--color-accent-soft)] text-[var(--color-accent-ink)] border-[var(--color-accent)]/30 font-semibold'
                      : 'bg-[var(--color-surface)] text-[var(--color-ink-secondary)] border-[var(--color-border)] hover:text-[var(--color-ink)]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {filteredEffects.length === 0 ? (
            <EmptyState
              title="No matching motion effects"
              description="Try clearing the search query or selecting All categories."
              action={
                <SecondaryButton
                  onClick={() => {
                    setQuery('');
                    setCategory('All');
                  }}
                >
                  Reset filters
                </SecondaryButton>
              }
            />
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredEffects.map((fx) => {
                const isAssigned =
                  fx.slotAssignment &&
                  motionProfile[fx.slotAssignment.slot] === fx.slotAssignment.value;

                return (
                  <button
                    key={fx.id}
                    type="button"
                    onClick={() => setSelectedMotionId(fx.id)}
                    className="group text-left rounded-[14px] bg-[var(--color-surface)] border border-[var(--color-border)] hover:border-[var(--color-border-strong)] p-4 flex flex-col gap-3 transition-colors cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--color-accent)]"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <h2 className="font-heading text-base font-semibold text-[var(--color-ink)] truncate">
                        {fx.name}
                      </h2>
                      <StudioBadge tone={isAssigned ? 'success' : 'neutral'}>
                        {isAssigned ? 'Active' : fx.category}
                      </StudioBadge>
                    </div>

                    <MotionTilePreview
                      effectId={fx.id}
                      palette={palette}
                      radius={theme.geometry.radius}
                      animateGrid={animateGrid}
                      reducedMotion={reducedMotion}
                      tabVisible={tabVisible}
                    />

                    <p className="text-xs text-[var(--color-ink-secondary)] line-clamp-2 leading-relaxed">
                      {fx.summary}
                    </p>

                    <div className="flex items-center justify-between text-[11px] font-mono text-[var(--color-ink-muted)] pt-1 border-t border-[var(--color-border)]">
                      <span>{fx.duration}</span>
                      <span>{fx.trigger}</span>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* Tab 2: Timing Curves */}
      {subTab === 'timing' && (
        <Panel className="p-5 space-y-3">
          {EASING_PRESETS.map((preset) => (
            <div
              key={preset.id}
              className="p-3.5 rounded-[12px] bg-[var(--color-surface-muted)] border border-[var(--color-border)] flex flex-col sm:flex-row sm:items-center gap-3"
            >
              <div className="sm:w-52 shrink-0">
                <div className="text-sm font-semibold text-[var(--color-ink)]">{preset.name}</div>
                <div className="text-xs font-mono text-[var(--color-ink-muted)]">{preset.duration}</div>
              </div>
              <div className="flex-1 h-7 rounded-full bg-[var(--color-surface)] border border-[var(--color-border)] relative overflow-hidden flex items-center px-2">
                <motion.div
                  animate={reducedMotion ? { x: 0 } : { x: [0, 240, 0] }}
                  transition={{
                    duration: 2.2 / speed,
                    repeat: reducedMotion ? 0 : Infinity,
                    repeatDelay: 0.35,
                    ease:
                      preset.id === 'linear'
                        ? 'linear'
                        : preset.id === 'ease-in'
                        ? [0.7, 0, 0.84, 0]
                        : preset.id === 'ease-in-out'
                        ? [0.65, 0, 0.35, 1]
                        : preset.id === 'ease-back'
                        ? [0.34, 1.56, 0.64, 1]
                        : preset.id === 'spring'
                        ? [0.22, 1.35, 0.36, 1]
                        : [0.16, 1, 0.3, 1],
                  }}
                  className="w-4 h-4 rounded-full"
                  style={{ backgroundColor: palette.accent }}
                />
              </div>
              <div className="sm:w-64 text-xs text-[var(--color-ink-secondary)] shrink-0">
                {preset.useCase}
              </div>
            </div>
          ))}
        </Panel>
      )}

      {/* Tab 3: Recipes */}
      {subTab === 'recipes' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {MOTION_RECIPES.map((recipe) => {
            const recipePrompt = `Apply "${recipe.name}" (${recipe.stack.join(' -> ')}) to "${style.name}" (${palette.name}).`;
            const isCopied = copiedId === recipe.id;
            return (
              <Panel key={recipe.id} className="p-5 flex flex-col justify-between gap-4">
                <div className="space-y-3">
                  <h2 className="font-heading text-base font-semibold text-[var(--color-ink)]">
                    {recipe.name}
                  </h2>
                  <div className="flex flex-wrap gap-1.5">
                    {recipe.stack.map((item) => (
                      <StudioBadge key={item}>{item}</StudioBadge>
                    ))}
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <PrimaryButton
                    size="sm"
                    className="flex-1"
                    onClick={() => {
                      setMotionProfile(recipe.profile);
                      setStage('mix');
                    }}
                  >
                    <span>Apply in Studio</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </PrimaryButton>
                  <SecondaryButton
                    size="sm"
                    onClick={() => copyText(recipe.id, recipePrompt)}
                    aria-label={`Copy recipe ${recipe.name}`}
                  >
                    {isCopied ? (
                      <Check className="w-3.5 h-3.5 text-[var(--color-success)]" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                    <span>{isCopied ? 'Copied' : 'Copy'}</span>
                  </SecondaryButton>
                </div>
              </Panel>
            );
          })}
        </div>
      )}
    </div>
  );
};
