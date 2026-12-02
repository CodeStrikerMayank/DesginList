import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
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
  Search,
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
  const [selectedEffect, setSelectedEffect] = useState<MotionEffectDef | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [codeTab, setCodeTab] = useState<'css' | 'js' | 'prompt'>('css');

  const filteredEffects = useMemo(() => {
    const q = query.trim().toLowerCase();
    return MOTION_EFFECTS.filter((fx) => {
      if (category !== 'All' && fx.category !== category) return false;
      if (!q) return true;
      return (
        fx.name.toLowerCase().includes(q) ||
        fx.category.toLowerCase().includes(q) ||
        fx.target.toLowerCase().includes(q)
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

  return (
    <div
      style={motionScopeVars}
      className={`dl-motion-scope w-full max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-5 space-y-5 ${
        reducedMotion ? 'dl-reduce-motion' : ''
      }`}
    >
      {/* Compact Header Bar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 pb-4 border-b border-white/10">
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight text-white">
            Animation &amp; Transition Playground
          </h1>
          <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-white/[0.06] text-white/80 border border-white/12">
            {MOTION_EFFECTS.length} Live Effects · Auto-Loop
          </span>
          <button
            type="button"
            onClick={() => setStage('mix')}
            className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-white/5 hover:bg-white/10 text-white/80 border border-white/10 flex items-center gap-1.5 cursor-pointer transition-colors"
            title="Switch active style or color palette"
          >
            <span className="w-2 h-2 rounded-full" style={{ backgroundColor: palette.accent }} />
            <span>{style.name}</span>
            <Sliders className="w-3 h-3 text-white/50" />
          </button>
        </div>

        {/* Controls */}
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center p-1 rounded-xl bg-white/5 border border-white/10 text-xs">
            {[
              { id: 'effects' as SubTab, label: 'Effects', icon: Sparkles },
              { id: 'timing' as SubTab, label: 'Curves', icon: Gauge },
              { id: 'recipes' as SubTab, label: 'Recipes', icon: BookOpen },
            ].map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                type="button"
                onClick={() => setSubTab(id)}
                className={`flex items-center gap-1.5 px-3 py-1 rounded-lg font-semibold transition-all cursor-pointer ${
                  subTab === id ? 'bg-white text-black shadow' : 'text-white/65 hover:text-white'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{label}</span>
              </button>
            ))}
          </div>

          <div className="flex items-center gap-0.5 p-1 rounded-xl bg-white/5 border border-white/10 text-[11px] font-mono">
            {([0.5, 1, 1.75] as const).map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setSpeed(s)}
                className={`px-2 py-1 rounded-lg cursor-pointer transition-colors ${
                  speed === s ? 'bg-white text-black font-bold' : 'text-white/60 hover:text-white'
                }`}
              >
                {s}x
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setReducedMotion((v) => !v)}
            className={`p-2 rounded-xl border cursor-pointer transition-all ${
              reducedMotion
                ? 'bg-amber-500/20 border-amber-400/50 text-amber-200'
                : 'bg-white/5 border-white/10 text-white/70 hover:text-white'
            }`}
            title="Toggle prefers-reduced-motion preview"
            aria-label="Toggle reduced motion preview"
          >
            <Accessibility className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => setStage('prototype')}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-white text-black hover:bg-white/90 text-xs font-bold shadow-sm cursor-pointer transition-colors"
          >
            <span>Prototype</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* TAB 1: LIVE EFFECTS GALLERY (Minimal Text, Visual Auto-Loop) */}
      {subTab === 'effects' && (
        <div className="space-y-4">
          {/* Filter Row */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-2.5">
            <div className="flex flex-wrap items-center gap-1.5">
              {MOTION_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`px-3 py-1 rounded-full text-xs font-semibold border transition-all cursor-pointer ${
                    category === cat
                      ? 'bg-white text-black border-white font-bold'
                      : 'bg-white/5 text-white/65 border-white/10 hover:text-white hover:bg-white/10'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="relative w-full md:w-56 shrink-0">
              <Search className="w-3.5 h-3.5 text-white/40 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Filter effects..."
                aria-label="Search motion effects"
                className="w-full pl-8 pr-3 py-1.5 rounded-xl bg-white/5 border border-white/10 text-xs text-white placeholder:text-white/35 focus:outline-none focus:border-white/30"
              />
            </div>
          </div>

          {/* Clean Auto-Animating Visual Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredEffects.map((fx) => {
              const isCopied = copiedId === fx.id;
              const isAssigned =
                fx.slotAssignment &&
                motionProfile[fx.slotAssignment.slot] === fx.slotAssignment.value;

              return (
                <div
                  key={fx.id}
                  className="dl-playbook-card rounded-2xl bg-[#11131a] border border-white/10 flex flex-col justify-between overflow-hidden p-3.5 gap-3"
                >
                  {/* Minimal Card Header */}
                  <div className="flex items-center justify-between gap-2 px-0.5">
                    <h3 className="text-sm font-bold text-white truncate">{fx.name}</h3>
                    <span className="text-[10px] font-mono text-white/50 px-2 py-0.5 rounded-full bg-white/5 shrink-0">
                      {fx.category}
                    </span>
                  </div>

                  {/* Continuous Auto-Loop Preview Stage */}
                  <div
                    className="h-32 rounded-xl border flex items-center justify-center relative overflow-hidden"
                    style={{ backgroundColor: palette.bg, borderColor: palette.border }}
                  >
                    <EffectSandbox
                      effectId={fx.id}
                      palette={palette}
                      radius={theme.geometry.radius}
                    />
                  </div>

                  {/* Clean Compact Action Row */}
                  <div className="flex items-center justify-between gap-1.5">
                    {fx.slotAssignment ? (
                      <button
                        type="button"
                        onClick={() =>
                          setMotionSlot(fx.slotAssignment!.slot, fx.slotAssignment!.value)
                        }
                        className={`flex-1 flex items-center justify-center gap-1 py-1.5 px-2.5 rounded-xl border text-[11px] font-semibold cursor-pointer transition-all ${
                          isAssigned
                            ? 'bg-emerald-500/18 border-emerald-400/45 text-emerald-300'
                            : 'bg-white/[0.06] hover:bg-white/[0.12] border-white/12 text-white/90'
                        }`}
                      >
                        {isAssigned ? <Check className="w-3 h-3" /> : <Sliders className="w-3 h-3 text-white/60" />}
                        <span>{isAssigned ? 'Active ✓' : fx.slotAssignment.label}</span>
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedEffect(fx);
                          setCodeTab('css');
                        }}
                        className="flex-1 flex items-center justify-center gap-1.5 py-1.5 px-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-white/80 text-[11px] font-semibold cursor-pointer transition-colors"
                      >
                        <Code2 className="w-3.5 h-3.5" />
                        <span>Code &amp; Spec</span>
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => {
                        setSelectedEffect(fx);
                        setCodeTab('css');
                      }}
                      className="p-1.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white/75 cursor-pointer transition-colors"
                      title="Inspect Code & Prompt"
                      aria-label={`Inspect ${fx.name}`}
                    >
                      <Code2 className="w-3.5 h-3.5" />
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        copyText(fx.id, fx.jsCode ? `${fx.cssCode}\n\n${fx.jsCode}` : fx.cssCode)
                      }
                      className="p-1.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white/75 cursor-pointer transition-colors"
                      title="Copy CSS"
                      aria-label={`Copy CSS for ${fx.name}`}
                    >
                      {isCopied ? (
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 2: AUTO-LOOPING TIMING & EASING CURVES */}
      {subTab === 'timing' && (
        <div className="rounded-2xl bg-[#12141f] border border-white/10 p-5 space-y-3">
          {EASING_PRESETS.map((preset) => (
            <div
              key={preset.id}
              className="p-3 rounded-xl bg-black/30 border border-white/10 flex flex-col sm:flex-row sm:items-center gap-3"
            >
              <div className="sm:w-48 shrink-0">
                <div className="text-xs font-bold text-white">{preset.name}</div>
                <div className="text-[10px] font-mono text-white/55 truncate">{preset.duration}</div>
              </div>
              <div className="flex-1 h-7 rounded-full bg-white/5 relative overflow-hidden flex items-center px-2">
                <motion.div
                  animate={{ x: [0, 260, 0] }}
                  transition={{
                    duration: 2.2 / speed,
                    repeat: Infinity,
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
                  className="w-5 h-5 rounded-full shadow"
                  style={{ backgroundColor: palette.accent }}
                />
              </div>
              <div className="sm:w-56 text-[11px] text-white/60 shrink-0 truncate">{preset.useCase}</div>
            </div>
          ))}
        </div>
      )}

      {/* TAB 3: ONE-CLICK RECIPES */}
      {subTab === 'recipes' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {MOTION_RECIPES.map((recipe) => {
            const recipePrompt = `Apply "${recipe.name}" (${recipe.stack.join(' -> ')}) to "${style.name}" (${palette.name}).`;
            const isCopied = copiedId === recipe.id;
            return (
              <div
                key={recipe.id}
                className="dl-playbook-card p-5 rounded-2xl bg-[#12141f] border border-white/10 flex flex-col justify-between gap-4"
              >
                <div className="space-y-2">
                  <h3 className="text-sm font-bold text-white">{recipe.name}</h3>
                  <div className="flex flex-wrap gap-1.5">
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
                    className="flex-1 py-2 px-3 rounded-xl bg-white text-black hover:bg-white/90 text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
                  >
                    <ArrowRight className="w-3.5 h-3.5" />
                    <span>Apply &amp; Preview</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => copyText(recipe.id, recipePrompt)}
                    className="py-2 px-3 rounded-xl bg-white/10 hover:bg-white/15 text-white text-xs font-semibold flex items-center gap-1.5 cursor-pointer transition-colors"
                  >
                    {isCopied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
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
                  <div className="text-[11px] font-mono text-white/55">
                    §{selectedEffect.section} · {selectedEffect.category}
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
                <div
                  className="h-44 rounded-2xl border flex items-center justify-center relative overflow-hidden"
                  style={{ backgroundColor: palette.bg, borderColor: palette.border }}
                >
                  <EffectSandbox
                    effectId={selectedEffect.id}
                    palette={palette}
                    radius={theme.geometry.radius}
                  />
                </div>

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
                          JS
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => setCodeTab('prompt')}
                        className={`px-3 py-1 rounded-lg font-semibold cursor-pointer ${
                          codeTab === 'prompt' ? 'bg-white text-black' : 'text-white/65'
                        }`}
                      >
                        AI Prompt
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
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white text-black hover:bg-white/90 text-xs font-bold cursor-pointer"
                    >
                      {copiedId === `modal-${codeTab}` ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copiedId === `modal-${codeTab}` ? 'Copied' : 'Copy'}</span>
                    </button>
                  </div>

                  <pre className="p-3.5 rounded-xl bg-black/60 border border-white/10 text-[11px] font-mono text-white/85 overflow-x-auto leading-relaxed whitespace-pre-wrap">
                    {codeTab === 'css'
                      ? selectedEffect.cssCode
                      : codeTab === 'js'
                      ? selectedEffect.jsCode
                      : buildAiEffectPrompt(selectedEffect)}
                  </pre>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
