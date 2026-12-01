import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Sliders, Info, RotateCcw } from 'lucide-react';
import { useStore } from '@/state/store';
import { getResolvedTheme } from '@/theme/applyTheme';
import { checkPaletteContrast } from '@/theme/contrast';
import { Palette, ShadowStyle } from '@/types';

interface AdvancedDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

const COLOR_OVERRIDE_FIELDS: Array<{ key: keyof Omit<Palette, 'id' | 'name'>; label: string }> = [
  { key: 'accent', label: 'Accent' },
  { key: 'accent2', label: 'Accent 2' },
  { key: 'bg', label: 'Background' },
  { key: 'surface', label: 'Surface' },
  { key: 'text', label: 'Text' },
  { key: 'border', label: 'Border' },
];

export const AdvancedDrawer: React.FC<AdvancedDrawerProps> = ({ isOpen, onClose }) => {
  const { theme, setGeometry, setMotion, setPaletteOverrides } = useStore();
  const { style, palette, font } = getResolvedTheme(theme);
  const contrastInfo = checkPaletteContrast(palette.bg, palette.text);
  const hasColorOverrides = Boolean(theme.paletteOverrides && Object.keys(theme.paletteOverrides).length > 0);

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
            className="fixed top-0 right-0 bottom-0 w-full sm:w-[460px] bg-[#111319] border-l border-white/12 p-6 z-50 overflow-y-auto space-y-6 text-white shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between pb-4 border-b border-white/10">
              <div className="flex items-center gap-2">
                <Sliders className="w-5 h-5 text-white/75" />
                <div>
                  <h3 className="text-base font-bold">Modular Token Lab</h3>
                  <p className="text-[11px] text-white/45">Defaults are starting points—customize any layer freely</p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="p-1.5 rounded-full hover:bg-white/10 text-white/60 hover:text-white transition-colors"
                aria-label="Close drawer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Archetype Starting Cues */}
            <div className="space-y-2">
              <div className="flex items-center gap-1.5 text-xs font-bold text-white/60 uppercase tracking-wider">
                <Info className="w-3.5 h-3.5 text-white/65" />
                <span>Archetype Starting Cues (Optional)</span>
              </div>
              <div className="p-3.5 rounded-xl bg-white/[0.04] border border-white/10 space-y-2 text-xs">
                {style.rules.map((rule, idx) => (
                  <div key={idx} className="flex items-start gap-2 text-white/80">
                    <span className="text-white/50 font-mono font-bold">{idx + 1}.</span>
                    <span>{rule}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Custom Color Overrides */}
            <div className="space-y-3 pt-2 border-t border-white/10">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-white/60 uppercase tracking-wider">
                  Modular Color Overrides
                </span>
                {hasColorOverrides && (
                  <button
                    type="button"
                    onClick={() => setPaletteOverrides(null)}
                    className="flex items-center gap-1 text-[11px] font-semibold text-white/70 hover:text-white cursor-pointer"
                  >
                    <RotateCcw className="w-3 h-3" />
                    <span>Reset Palette</span>
                  </button>
                )}
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                {COLOR_OVERRIDE_FIELDS.map(({ key, label }) => {
                  const currentHex = palette[key];
                  return (
                    <label
                      key={key}
                      className="flex items-center justify-between gap-2 p-2.5 rounded-xl bg-white/[0.04] border border-white/10 hover:border-white/25 cursor-pointer transition-colors"
                    >
                      <div className="min-w-0">
                        <div className="text-[11px] font-semibold text-white/85">{label}</div>
                        <div className="text-[10px] font-mono text-white/45 uppercase">{currentHex}</div>
                      </div>
                      <input
                        type="color"
                        value={/^#[0-9A-Fa-f]{6}$/.test(currentHex) ? currentHex : '#ffffff'}
                        onChange={e => setPaletteOverrides({ [key]: e.target.value })}
                        aria-label={`Override ${label} color`}
                        className="w-7 h-7 rounded-lg bg-transparent border border-white/15 cursor-pointer shrink-0"
                      />
                    </label>
                  );
                })}
              </div>
            </div>

            {/* Individual Geometry Overrides */}
            <div className="space-y-4 pt-2 border-t border-white/10">
              <span className="text-xs font-bold text-white/60 uppercase tracking-wider">
                Geometry &amp; Depth Overrides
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

              {/* Backdrop Glass Blur Slider */}
              <div className="space-y-2">
                <div className="flex justify-between text-xs">
                  <span className="text-white/80">Glass Blur</span>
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

              {/* Shadow Elevation Mode */}
              <div className="space-y-2">
                <span className="text-xs text-white/80">Shadow Mode</span>
                <div className="grid grid-cols-4 gap-2">
                  {(['none', 'soft', 'hard', 'glow'] as ShadowStyle[]).map(s => (
                    <button
                      key={s}
                      onClick={() => setGeometry({ shadow: s })}
                      className={`py-1.5 text-xs font-semibold rounded-lg capitalize border transition-all ${
                        theme.geometry.shadow === s
                          ? 'bg-white border-white text-black font-bold'
                          : 'bg-white/5 border-white/10 text-white/65 hover:text-white'
                      }`}
                    >
                      {s}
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
                          : 'bg-white/5 border-white/10 text-white/65 hover:text-white'
                      }`}
                    >
                      {m}
                    </button>
                  ))}
                </div>
              </div>

              {/* Typeface Summary */}
              <div className="p-3.5 rounded-xl bg-white/[0.04] border border-white/10 space-y-1.5 text-xs">
                <div className="flex justify-between">
                  <span className="text-white/55">Heading Font:</span>
                  <span className="font-mono text-white/90">{font.name} ({font.headingWeight})</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/55">Body Font:</span>
                  <span className="font-mono text-white/90">{font.name} ({font.bodyWeight})</span>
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
