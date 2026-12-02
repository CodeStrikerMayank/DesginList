import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Sliders, Info, RotateCcw } from 'lucide-react';
import { useStore } from '@/state/store';
import { getResolvedTheme } from '@/theme/applyTheme';
import { checkPaletteContrast } from '@/theme/contrast';

interface AdvancedDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AdvancedDrawer: React.FC<AdvancedDrawerProps> = ({ isOpen, onClose }) => {
  const {
    theme,
    setGeometry,
    setMotion,
    setPaletteOverride,
    setFontOverride,
    resetThemeOverrides,
  } = useStore();
  const { style, palette, font } = getResolvedTheme(theme);
  const contrastInfo = checkPaletteContrast(palette.bg, palette.text);
  const hasOverrides = Boolean(theme.paletteOverrides || theme.fontOverrides);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
          />

          {/* Drawer Panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 260 }}
            className="fixed top-0 right-0 bottom-0 w-full sm:w-[460px] bg-[#11131a] border-l border-white/10 p-6 z-50 overflow-y-auto space-y-6 text-white shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between pb-4 border-b border-white/10">
              <div className="flex items-center gap-2">
                <Sliders className="w-5 h-5 text-white/80" />
                <div>
                  <h3 className="text-base font-bold">Modular Token Mixer</h3>
                  <p className="text-[11px] text-slate-300">Presets are optional starting points: override anything freely</p>
                </div>
              </div>
              <div className="flex items-center gap-1.5">
                {hasOverrides && (
                  <button
                    type="button"
                    onClick={resetThemeOverrides}
                    className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/10 hover:bg-white/15 text-[11px] font-semibold text-white/85"
                    title="Reset color and typography overrides"
                  >
                    <RotateCcw className="w-3 h-3" />
                    <span>Reset</span>
                  </button>
                )}
                <button
                  onClick={onClose}
                  className="p-1.5 rounded-full hover:bg-white/10 text-white/60 hover:text-white transition-colors"
                  aria-label="Close drawer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Style Signature Rules */}
            <div className="space-y-2">
              <div className="flex items-center gap-1.5 text-xs font-bold text-white/60 uppercase tracking-wider">
                <Info className="w-3.5 h-3.5 text-white/70" />
                <span>Baseline Style Notes (Non-Compulsory)</span>
              </div>
              <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 space-y-2 text-xs">
                {style.rules.map((rule, idx) => (
                  <div key={idx} className="flex items-start gap-2 text-white/80">
                    <span className="text-white/60 font-mono font-bold">{idx + 1}.</span>
                    <span>{rule}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Modular Color Token Overrides */}
            <div className="space-y-2.5 pt-2 border-t border-white/10">
              <span className="text-xs font-bold text-white/60 uppercase tracking-wider block">
                Custom Color Tokens (Live Override)
              </span>
              <div className="grid grid-cols-2 gap-2">
                {([
                  ['bg', 'Background'],
                  ['surface', 'Surface'],
                  ['accent', 'Accent'],
                  ['accent2', 'Accent 2'],
                  ['text', 'Text'],
                  ['border', 'Border'],
                ] as const).map(([key, label]) => (
                  <label
                    key={key}
                    className="flex items-center justify-between gap-2 p-2 rounded-xl bg-white/5 border border-white/10 hover:border-white/25 cursor-pointer"
                  >
                    <div className="min-w-0">
                      <div className="text-[11px] font-semibold text-white/85">{label}</div>
                      <div className="text-[10px] font-mono text-white/45">{palette[key]}</div>
                    </div>
                    <input
                      type="color"
                      value={palette[key]}
                      onChange={e => setPaletteOverride(key, e.target.value)}
                      className="w-7 h-7 rounded-lg bg-transparent border-0 cursor-pointer shrink-0"
                      aria-label={`Override ${label} color`}
                    />
                  </label>
                ))}
              </div>
            </div>

            {/* Typeface Specification & Overrides */}
            <div className="space-y-2.5 pt-2 border-t border-white/10">
              <span className="text-xs font-bold text-white/60 uppercase tracking-wider block">
                Typography Controls
              </span>
              <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 space-y-3 text-xs">
                <div className="flex justify-between">
                  <span className="text-white/60">Active Font Pair:</span>
                  <span className="font-mono text-white/90">{font.name}</span>
                </div>
                <div className="space-y-1">
                  <div className="flex justify-between text-[11px]">
                    <span className="text-white/70">Heading Weight</span>
                    <span className="font-mono font-bold text-white">{font.headingWeight}</span>
                  </div>
                  <input
                    type="range"
                    min={400}
                    max={900}
                    step={100}
                    value={font.headingWeight}
                    onChange={e => setFontOverride({ headingWeight: parseInt(e.target.value, 10) })}
                    className="w-full h-1.5 bg-white/10 rounded-lg appearance-none cursor-pointer accent-white"
                  />
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] text-white/70">Heading Tracking</span>
                  <div className="flex gap-1">
                    {['-0.04em', '-0.02em', '0em', '0.04em'].map(tr => (
                      <button
                        key={tr}
                        type="button"
                        onClick={() => setFontOverride({ tracking: tr })}
                        className={`px-2 py-0.5 rounded text-[10px] font-mono border ${
                          font.tracking === tr
                            ? 'bg-white text-black border-white font-bold'
                            : 'bg-white/5 border-white/10 text-white/65 hover:text-white'
                        }`}
                      >
                        {tr}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Individual Token Overrides */}
            <div className="space-y-4 pt-2 border-t border-white/10">
              <span className="text-xs font-bold text-white/60 uppercase tracking-wider">
                Geometry, Shadow &amp; Motion
              </span>

              {/* Corner Radius Slider */}
              <div className="space-y-2">
                <div className="flex justify-between text-xs">
                  <span className="text-white/80">Corner Radius</span>
                  <span className="font-mono text-white font-bold">{theme.geometry.radius}px</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={40}
                  step={2}
                  value={theme.geometry.radius > 40 ? 40 : theme.geometry.radius}
                  onChange={e => setGeometry({ radius: parseInt(e.target.value, 10) })}
                  className="w-full h-1.5 bg-white/10 rounded-lg appearance-none cursor-pointer accent-white"
                />
              </div>

              {/* Gap Spacing Slider */}
              <div className="space-y-2">
                <div className="flex justify-between text-xs">
                  <span className="text-white/80">Layout Gap</span>
                  <span className="font-mono text-white font-bold">{theme.geometry.gap}px</span>
                </div>
                <input
                  type="range"
                  min={8}
                  max={32}
                  step={4}
                  value={theme.geometry.gap}
                  onChange={e => setGeometry({ gap: parseInt(e.target.value, 10) })}
                  className="w-full h-1.5 bg-white/10 rounded-lg appearance-none cursor-pointer accent-white"
                />
              </div>

              {/* Border Width Slider */}
              <div className="space-y-2">
                <div className="flex justify-between text-xs">
                  <span className="text-white/80">Border Width</span>
                  <span className="font-mono text-white font-bold">{theme.geometry.borderWidth}px</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={4}
                  step={1}
                  value={theme.geometry.borderWidth}
                  onChange={e => setGeometry({ borderWidth: parseInt(e.target.value, 10) })}
                  className="w-full h-1.5 bg-white/10 rounded-lg appearance-none cursor-pointer accent-white"
                />
              </div>

              {/* Glass Blur Slider */}
              <div className="space-y-2">
                <div className="flex justify-between text-xs">
                  <span className="text-white/80">Surface Glass Blur</span>
                  <span className="font-mono text-white font-bold">{theme.geometry.blur}px</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={32}
                  step={2}
                  value={theme.geometry.blur > 32 ? 32 : theme.geometry.blur}
                  onChange={e => setGeometry({ blur: parseInt(e.target.value, 10) })}
                  className="w-full h-1.5 bg-white/10 rounded-lg appearance-none cursor-pointer accent-white"
                />
              </div>

              {/* Shadow Style Mode */}
              <div className="space-y-2">
                <span className="text-xs text-white/80">Shadow Depth Mode</span>
                <div className="grid grid-cols-4 gap-1.5">
                  {(['none', 'soft', 'hard', 'glow'] as const).map(sh => (
                    <button
                      key={sh}
                      type="button"
                      onClick={() => setGeometry({ shadow: sh })}
                      className={`py-1.5 text-xs font-semibold rounded-lg capitalize border transition-all ${
                        theme.geometry.shadow === sh
                          ? 'bg-white border-white text-black font-bold'
                          : 'bg-white/5 border-white/10 text-white/60 hover:text-white'
                      }`}
                    >
                      {sh}
                    </button>
                  ))}
                </div>
              </div>

              {/* Motion Physics Mode */}
              <div className="space-y-2">
                <span className="text-xs text-white/80">Motion Experience</span>
                <div className="grid grid-cols-3 gap-2">
                  {(['none', 'subtle', 'expressive'] as const).map(m => (
                    <button
                      key={m}
                      onClick={() => setMotion(m)}
                      className={`py-1.5 text-xs font-semibold rounded-lg capitalize border transition-all ${
                        theme.motion === m
                          ? 'bg-white border-white text-black font-bold'
                          : 'bg-white/5 border-white/10 text-white/60 hover:text-white'
                      }`}
                    >
                      {m}
                    </button>
                  ))}
                </div>
              </div>

              {/* WCAG Contrast Health */}
              <div className="p-3 rounded-xl bg-white/5 border border-white/10 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div
                    className={`w-3 h-3 rounded-full ${
                      contrastInfo.status === 'pass'
                        ? 'bg-emerald-400'
                        : contrastInfo.status === 'warn'
                        ? 'bg-amber-400'
                        : 'bg-rose-400'
                    }`}
                  />
                  <div>
                    <div className="text-xs font-bold">Contrast Ratio: {contrastInfo.ratio}:1</div>
                    <div className="text-[10px] text-white/50">WCAG 2.1 AA Compliance</div>
                  </div>
                </div>
                <span className={`text-[11px] font-bold uppercase ${contrastInfo.isAA ? 'text-emerald-400' : 'text-amber-400'}`}>
                  {contrastInfo.isAA ? 'AA Pass' : 'Large Only'}
                </span>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
