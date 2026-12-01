import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useStore } from '@/state/store';
import { getResolvedTheme } from '@/theme/applyTheme';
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
  Search,
  RotateCcw,
  Copy,
  Check,
  Code2,
  Sparkles,
  Gauge,
  BookOpen,
  Accessibility,
  X,
  ArrowRight,
  Sliders,
} from 'lucide-react';

type SubTab = 'effects' | 'timing' | 'recipes';

export const MotionStage: React.FC = () => {
  const { theme, setStage, motionProfile, setMotionSlot, setMotionProfile } = useStore();
  const { style, palette, font } = getResolvedTheme(theme);

  const [subTab, setSubTab] = useState<SubTab>('effects');
  const [category, setCategory] = useState<MotionCategory>('All');
  const [query, setQuery] = useState('');
  const [speed, setSpeed] = useState<0.5 | 1 | 1.75>(1);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [globalReplaySeed, setGlobalReplaySeed] = useState(1);
  const [cardReplayMap, setCardReplayMap] = useState<Record<string, number>>({});
  const [selectedEffect, setSelectedEffect] = useState<MotionEffectDef | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [raceSeed, setRaceSeed] = useState(0);
  const [codeTab, setCodeTab] = useState<'css' | 'js' | 'prompt'>('css');

  const filteredEffects = useMemo(() => {
    const q = query.trim().toLowerCase();
    return MOTION_EFFECTS.filter((fx) => {
      if (category !== 'All' && fx.category !== category) return false;
      if (!q) return true;
      return (
        fx.name.toLowerCase().includes(q) ||
        fx.summary.toLowerCase().includes(q) ||
        fx.target.toLowerCase().includes(q) ||
        fx.category.toLowerCase().includes(q) ||
        fx.trigger.toLowerCase().includes(q)
      );
    });
  }, [category, query]);

  const copyText = (key: string, value: string) => {
    navigator.clipboard.writeText(value);
    setCopiedId(key);
    window.setTimeout(() => setCopiedId((curr) => (curr === key ? null : curr)), 1800);
  };

  const buildAiEffectPrompt = (fx: MotionEffectDef) =>
    [
      `Implement the "${fx.name}" (${fx.category}, section ${fx.section}) animation using the ${style.name} design system.`,
      ``,
      `Active Design Tokens:`,
      `- Style: ${style.name} (${style.id})`,
      `- Palette (${palette.name}): bg ${palette.bg}, surface ${palette.surface}, text ${palette.text}, accent ${palette.accent}, accent2 ${palette.accent2}`,
      `- Typography: ${font.heading} / ${font.body} (radius ${theme.geometry.radius}px)`,
      ``,
      `Animation Spec:`,
      `- Target: ${fx.target}`,
      `- Movement: ${fx.movement}`,
      `- Duration & Easing: ${fx.duration}, ${fx.easing}`,
      `- Trigger: ${fx.trigger}`,
      ``,
      `Constraints:`,
      `- Animate GPU-composited properties only (transform, opacity, clip-path, filter).`,
      `- Wrap animation with @media (prefers-reduced-motion: reduce) fallback.`,
      ``,
      `Reference Code:`,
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

  return (
    <div
      style={motionScopeVars}
      className={`dl-motion-scope w-full max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-6 space-y-6 ${
        reducedMotion ? 'dl-reduce-motion' : ''
      }`}
    >
      {/* Hero Header Bar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-white/10">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[11px] font-mono uppercase tracking-widest px-2.5 py-0.5 rounded-full bg-indigo-500/15 text-indigo-300 border border-indigo-500/30">
              Interactive Motion Playbook · {MOTION_EFFECTS.length} Live Effects
            </span>
            <button
              type="button"
              onClick={() => setStage('mix')}
              className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-white/5 hover:bg-white/10 text-white/75 border border-white/10 flex items-center gap-1.5 cursor-pointer transition-colors"
              title="Customize active palette and theme tokens in Mix Studio"
            >
              <span className="w-2 h-2 rounded-full" style={{ backgroundColor: palette.accent }} />
              <span>Theme: {style.name} · {palette.name}</span>
              <Sliders className="w-3 h-3 text-white/50" />
            </button>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
            Animation &amp; Transition Playground
          </h1>
          <p className="text-xs sm:text-sm text-white/60 max-w-2xl">
            Test entrances, cursor-reactive 3D cards, text decoders, SVG draws, scroll mechanics, and physics springs rendered live with your active StyleLab palette.
          </p>
        </div>

        {/* Playback Controls: Speed, Reduced Motion, Sub-Tabs */}
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center p-1 rounded-xl bg-white/5 border border-white/10 text-xs">
            {[
              { id: 'effects' as SubTab, label: 'Live Effects', icon: Sparkles },
              { id: 'timing' as SubTab, label: 'Timing & Easings', icon: Gauge },
              { id: 'recipes' as SubTab, label: 'Recipes', icon: BookOpen },
            ].map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                type="button"
                onClick={() => setSubTab(id)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-semibold transition-all cursor-pointer ${
                  subTab === id
                    ? 'bg-white text-black shadow'
                    : 'text-white/65 hover:text-white'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{label}</span>
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1 p-1 rounded-xl bg-white/5 border border-white/10 text-[11px] font-mono">
            {([0.5, 1, 1.75] as const).map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setSpeed(s)}
                className={`px-2 py-1 rounded-lg cursor-pointer transition-colors ${
                  speed === s ? 'bg-indigo-600 text-white font-bold' : 'text-white/60 hover:text-white'
                }`}
                title={`Playback speed ${s}x`}
              >
                {s}x
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setReducedMotion((v) => !v)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border cursor-pointer transition-all ${
              reducedMotion
                ? 'bg-amber-500/20 border-amber-400/50 text-amber-200'
                : 'bg-white/5 border-white/10 text-white/70 hover:text-white'
            }`}
            title="Simulate prefers-reduced-motion: reduce"
          >
            <Accessibility className="w-3.5 h-3.5" />
            <span>{reducedMotion ? 'Reduced: ON' : 'Reduced Motion'}</span>
          </button>

          <button
            type="button"
            onClick={() => setGlobalReplaySeed((n) => n + 1)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold shadow cursor-pointer transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Replay All</span>
          </button>
        </div>
      </div>

      {/* TAB 1: LIVE EFFECTS PLAYGROUND */}
      {subTab === 'effects' && (
        <div className="space-y-5">
          {/* Active Prototype Motion Stack Strip */}
          <div className="rounded-2xl bg-white/[0.03] border border-white/10 px-4 py-3 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2 text-[11px]">
              <span className="font-mono uppercase tracking-wider text-white/45 mr-1">
                Active Prototype Stack:
              </span>
              {[
                ['Cards', motionProfile.cardHover],
                ['Buttons', motionProfile.buttonClick],
                ['Entrance', motionProfile.entrance],
                ['Canvas', motionProfile.background],
                ['Switch', motionProfile.transition],
              ].map(([k, v]) => (
                <span
                  key={k}
                  className="px-2.5 py-0.5 rounded-full bg-white/5 border border-white/10 font-mono text-white/80"
                >
                  <span className="text-white/45 mr-1">{k}:</span>
                  <span style={{ color: palette.accent }}>{v}</span>
                </span>
              ))}
            </div>
            <button
              type="button"
              onClick={() => setStage('prototype')}
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold shadow cursor-pointer transition-colors"
            >
              <span>Test Live in Prototype</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Filter Bar */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-1.5">
              {MOTION_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-all cursor-pointer ${
                    category === cat
                      ? 'bg-white text-black border-white font-bold'
                      : 'bg-white/5 text-white/65 border-white/10 hover:text-white hover:bg-white/10'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="relative w-full md:w-64 shrink-0">
              <Search className="w-3.5 h-3.5 text-white/40 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search fade, tilt, blur, confetti..."
                aria-label="Search motion effects"
                className="w-full pl-8 pr-3 py-1.5 rounded-xl bg-white/5 border border-white/10 text-xs text-white placeholder:text-white/35 focus:outline-none focus:border-indigo-500"
              />
            </div>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {filteredEffects.map((fx) => {
              const seed = globalReplaySeed + (cardReplayMap[fx.id] ?? 0);
              const isCopied = copiedId === fx.id;
              const isAssigned =
                fx.slotAssignment &&
                motionProfile[fx.slotAssignment.slot] === fx.slotAssignment.value;

              return (
                <div
                  key={fx.id}
                  onMouseEnter={() => {
                    if (fx.trigger === 'Load' || fx.id === 'animated-chart' || fx.id === 'highlight-marker' || fx.id === 'typewriter') {
                      setCardReplayMap((prev) => ({ ...prev, [fx.id]: (prev[fx.id] ?? 0) + 1 }));
                    }
                  }}
                  className="dl-playbook-card rounded-2xl bg-[#12141f] border border-white/10 flex flex-col justify-between overflow-hidden group"
                >
                  {/* Top Meta Row */}
                  <div className="px-4 pt-3.5 pb-2 flex items-start justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-1.5 text-[10px] font-mono text-white/45">
                        <span>§{fx.section}</span>
                        <span>·</span>
                        <span>{fx.category}</span>
                      </div>
                      <h3 className="text-sm font-bold text-white mt-0.5">{fx.name}</h3>
                    </div>
                    <div className="flex items-center gap-1 shrink-0">
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-mono bg-white/5 text-white/70 border border-white/10">
                        {fx.trigger}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          setCardReplayMap((prev) => ({ ...prev, [fx.id]: (prev[fx.id] ?? 0) + 1 }))
                        }
                        className="p-1.5 rounded-lg bg-white/5 hover:bg-white/15 text-white/70 hover:text-white cursor-pointer transition-colors"
                        title={`Replay ${fx.name}`}
                        aria-label={`Replay ${fx.name}`}
                      >
                        <RotateCcw className="w-3 h-3" />
                      </button>
                    </div>
                  </div>

                  {/* Interactive Demo Canvas */}
                  <div
                    className="mx-3.5 h-32 rounded-xl border flex items-center justify-center relative overflow-hidden"
                    style={{
                      backgroundColor: palette.bg,
                      borderColor: palette.border,
                    }}
                  >
                    <EffectSandbox
                      effectId={fx.id}
                      palette={palette}
                      radius={theme.geometry.radius}
                      replaySeed={seed}
                    />
                  </div>

                  {/* Details & Action Buttons */}
                  <div className="p-4 pt-3 space-y-3">
                    <p className="text-xs text-white/60 leading-relaxed line-clamp-2">{fx.summary}</p>
                    <div className="flex flex-wrap items-center gap-2 text-[10px] font-mono text-white/45">
                      <span className="px-1.5 py-0.5 rounded bg-white/5">{fx.duration}</span>
                      <span className="px-1.5 py-0.5 rounded bg-white/5 truncate max-w-[175px]">
                        {fx.easing}
                      </span>
                      <span className="px-1.5 py-0.5 rounded bg-indigo-500/15 text-indigo-300">
                        {fx.difficulty}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-1.5 pt-1">
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedEffect(fx);
                          setCodeTab('css');
                        }}
                        className="flex-1 flex items-center justify-center gap-1.5 py-1.5 px-3 rounded-xl bg-white/10 hover:bg-white/15 text-white text-xs font-semibold cursor-pointer transition-colors"
                      >
                        <Code2 className="w-3.5 h-3.5" />
                        <span>Inspect &amp; Prompt</span>
                      </button>
                      {fx.slotAssignment && (
                        <button
                          type="button"
                          onClick={() =>
                            setMotionSlot(fx.slotAssignment!.slot, fx.slotAssignment!.value)
                          }
                          className={`flex items-center gap-1 py-1.5 px-2.5 rounded-xl border text-[11px] font-semibold cursor-pointer transition-all ${
                            isAssigned
                              ? 'bg-emerald-500/20 border-emerald-400/50 text-emerald-300'
                              : 'bg-indigo-500/15 hover:bg-indigo-500/25 border-indigo-400/30 text-indigo-200'
                          }`}
                          title={`Assign this effect to Prototype ${fx.slotAssignment.slot}`}
                        >
                          {isAssigned ? <Check className="w-3 h-3" /> : <Sparkles className="w-3 h-3" />}
                          <span>{isAssigned ? 'Active ✓' : fx.slotAssignment.label}</span>
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() =>
                          copyText(fx.id, fx.jsCode ? `${fx.cssCode}\n\n${fx.jsCode}` : fx.cssCode)
                        }
                        className="flex items-center gap-1 py-1.5 px-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-semibold text-white/80 cursor-pointer transition-colors"
                      >
                        {isCopied ? (
                          <Check className="w-3.5 h-3.5 text-emerald-400" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" />
                        )}
                        <span>{isCopied ? 'Copied' : 'CSS'}</span>
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 2: TIMING & EASING CURVES */}
      {subTab === 'timing' && (
        <div className="space-y-6">
          <div className="rounded-2xl bg-[#12141f] border border-white/10 p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-base font-bold text-white">Interactive Easing Curve Track</h2>
                <p className="text-xs text-white/55">
                  Trigger a synchronized glide across all 6 easing families from Section 2 &amp; 36.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setRaceSeed((r) => r + 1)}
                className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Race All Curves</span>
              </button>
            </div>

            <div className="space-y-3">
              {EASING_PRESETS.map((preset) => (
                <div
                  key={preset.id}
                  className="p-3 rounded-xl bg-black/30 border border-white/10 flex flex-col sm:flex-row sm:items-center gap-3"
                >
                  <div className="sm:w-56 shrink-0">
                    <div className="text-xs font-bold text-white">{preset.name}</div>
                    <div className="text-[10px] font-mono text-indigo-300 truncate">{preset.value}</div>
                  </div>
                  <div className="flex-1 h-7 rounded-full bg-white/5 relative overflow-hidden flex items-center px-2">
                    <motion.div
                      key={`${preset.id}-${raceSeed}`}
                      initial={{ x: 0 }}
                      animate={{ x: 'calc(100% + 140px)' }}
                      transition={{
                        duration: 1.2 / speed,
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
                            ? [0.22, 1.4, 0.36, 1]
                            : [0.16, 1, 0.3, 1],
                      }}
                      className="w-5 h-5 rounded-full shadow"
                      style={{ backgroundColor: palette.accent }}
                    />
                  </div>
                  <div className="sm:w-56 text-[11px] text-white/60 shrink-0">
                    <span className="font-mono text-white/40 mr-1.5">{preset.duration}</span>
                    {preset.useCase}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 3 Golden Performance & Accessibility Rules */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              {
                title: 'GPU-Only Properties',
                body: 'Prefer transform, opacity, clip-path, and filter. Avoid animating top, left, width, height, or margin.',
              },
              {
                title: 'Interruptible & Exit-Aware',
                body: 'Keep micro-interactions 100–250ms and exits faster than entrances (ease-in). Never trap user clicks behind slow transitions.',
              },
              {
                title: 'Reduced Motion Safe',
                body: 'Always pair CSS animations with @media (prefers-reduced-motion: reduce) falling back to instant/fade states.',
              },
            ].map((rule) => (
              <div key={rule.title} className="p-4 rounded-2xl bg-[#12141f] border border-white/10 space-y-1.5">
                <div className="text-xs font-bold text-white">{rule.title}</div>
                <p className="text-xs text-white/60 leading-relaxed">{rule.body}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: AGENCY RECIPES */}
      {subTab === 'recipes' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {MOTION_RECIPES.map((recipe) => {
            const recipePrompt = `Apply "${recipe.name}" with active theme "${style.name}" (${palette.name}, ${font.heading}, radius ${theme.geometry.radius}px).\nEffects stack: ${recipe.stack.join(' -> ')}.\nEnsure GPU-only transform/opacity and prefers-reduced-motion support.`;
            const isCopied = copiedId === recipe.id;
            return (
              <div
                key={recipe.id}
                className="p-5 rounded-2xl bg-[#12141f] border border-white/10 flex flex-col justify-between gap-4"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-sm font-bold text-white">{recipe.name}</h3>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-indigo-500/15 text-indigo-300">
                      Section 15
                    </span>
                  </div>
                  <p className="text-xs text-white/60 leading-relaxed">{recipe.summary}</p>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {recipe.stack.map((item) => (
                      <span
                        key={item}
                        className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-[11px] font-mono text-white/80"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setMotionProfile(recipe.profile);
                      setStage('prototype');
                    }}
                    className="flex-1 py-2 px-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Apply in Prototype</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => copyText(recipe.id, recipePrompt)}
                    className="py-2 px-3 rounded-xl bg-white/10 hover:bg-white/15 text-white text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
                  >
                    {isCopied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{isCopied ? 'Copied' : 'Prompt'}</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Inspector Modal */}
      <AnimatePresence>
        {selectedEffect && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setSelectedEffect(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl rounded-2xl bg-[#141624] border border-white/15 shadow-2xl overflow-hidden"
            >
              <div className="px-5 py-4 border-b border-white/10 flex items-center justify-between gap-3">
                <div>
                  <div className="text-[11px] font-mono text-indigo-300">
                    §{selectedEffect.section} · {selectedEffect.category} · {selectedEffect.trigger}
                  </div>
                  <h2 className="text-lg font-bold text-white">{selectedEffect.name}</h2>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedEffect(null)}
                  className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-white/70 cursor-pointer"
                  aria-label="Close effect inspector"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-5 space-y-4 max-h-[80vh] overflow-y-auto">
                {/* Large Live Stage */}
                <div
                  className="h-44 rounded-2xl border flex items-center justify-center relative overflow-hidden"
                  style={{ backgroundColor: palette.bg, borderColor: palette.border }}
                >
                  <EffectSandbox
                    effectId={selectedEffect.id}
                    palette={palette}
                    radius={theme.geometry.radius}
                    replaySeed={globalReplaySeed + (cardReplayMap[selectedEffect.id] ?? 0)}
                  />
                  <button
                    type="button"
                    onClick={() =>
                      setCardReplayMap((prev) => ({
                        ...prev,
                        [selectedEffect.id]: (prev[selectedEffect.id] ?? 0) + 1,
                      }))
                    }
                    className="absolute bottom-2.5 right-2.5 px-2.5 py-1 rounded-lg bg-black/50 hover:bg-black/75 border border-white/15 text-[11px] font-mono text-white flex items-center gap-1 cursor-pointer"
                  >
                    <RotateCcw className="w-3 h-3" />
                    Replay
                  </button>
                </div>

                {/* Spec Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
                  {[
                    ['Target', selectedEffect.target],
                    ['Movement', selectedEffect.movement],
                    ['Duration', selectedEffect.duration],
                    ['Easing', selectedEffect.easing],
                  ].map(([k, v]) => (
                    <div key={k} className="p-2.5 rounded-xl bg-white/5 border border-white/10">
                      <div className="text-[10px] font-mono text-white/45 uppercase">{k}</div>
                      <div className="text-white/90 font-medium mt-0.5 break-words">{v}</div>
                    </div>
                  ))}
                </div>

                {/* Code / Prompt Tabs */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1 p-1 rounded-xl bg-white/5 border border-white/10 text-xs">
                      <button
                        type="button"
                        onClick={() => setCodeTab('css')}
                        className={`px-3 py-1 rounded-lg font-semibold cursor-pointer ${
                          codeTab === 'css' ? 'bg-white text-black' : 'text-white/65'
                        }`}
                      >
                        CSS
                      </button>
                      {selectedEffect.jsCode && (
                        <button
                          type="button"
                          onClick={() => setCodeTab('js')}
                          className={`px-3 py-1 rounded-lg font-semibold cursor-pointer ${
                            codeTab === 'js' ? 'bg-white text-black' : 'text-white/65'
                          }`}
                        >
                          JS / Pointer
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => setCodeTab('prompt')}
                        className={`px-3 py-1 rounded-lg font-semibold cursor-pointer ${
                          codeTab === 'prompt' ? 'bg-indigo-500 text-white' : 'text-white/65'
                        }`}
                      >
                        AI Prompt ({style.name})
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        const text =
                          codeTab === 'css'
                            ? selectedEffect.cssCode
                            : codeTab === 'js'
                            ? selectedEffect.jsCode ?? selectedEffect.cssCode
                            : buildAiEffectPrompt(selectedEffect);
                        copyText(`modal-${codeTab}`, text);
                      }}
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold cursor-pointer"
                    >
                      {copiedId === `modal-${codeTab}` ? (
                        <Check className="w-3.5 h-3.5" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                      <span>{copiedId === `modal-${codeTab}` ? 'Copied' : 'Copy'}</span>
                    </button>
                  </div>

                  <pre className="p-3.5 rounded-xl bg-black/60 border border-white/10 text-[11px] font-mono text-indigo-100 overflow-x-auto leading-relaxed whitespace-pre-wrap">
                    {codeTab === 'css'
                      ? selectedEffect.cssCode
                      : codeTab === 'js'
                      ? selectedEffect.jsCode
                      : buildAiEffectPrompt(selectedEffect)}
                  </pre>
                </div>

                <div className="flex items-center justify-between text-[11px] text-white/50 pt-1">
                  <span>Rendered using your active DesignList palette &amp; radius tokens.</span>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedEffect(null);
                      setStage('prototype');
                    }}
                    className="text-indigo-300 hover:text-indigo-200 font-semibold flex items-center gap-1 cursor-pointer"
                  >
                    <span>Open Prototype</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
