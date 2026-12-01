import React from 'react';
import { useStore } from '@/state/store';
import { PALETTES } from '@/data/palettes';
import { MOTION_SLOT_OPTIONS, MotionSlotKey } from '@/data/motionPlaybook';
import { RotateCcw, Sparkles, Wand2, Palette as PaletteIcon } from 'lucide-react';

interface MotionRoleTunerProps {
  compact?: boolean;
  showQuickColors?: boolean;
}

const SLOT_ORDER: MotionSlotKey[] = [
  'cardHover',
  'buttonClick',
  'entrance',
  'background',
  'transition',
];

export const MotionRoleTuner: React.FC<MotionRoleTunerProps> = ({
  compact = false,
  showQuickColors = false,
}) => {
  const {
    theme,
    setPalette,
    setMotion,
    motionProfile,
    setMotionSlot,
    syncMotionToStyle,
    triggerMotionReplay,
    setStage,
  } = useStore();

  return (
    <div
      className={`rounded-2xl border border-white/10 bg-[#10121d]/95 backdrop-blur-xl ${
        compact ? 'px-4 py-3 space-y-3' : 'p-4 space-y-3.5'
      }`}
    >
      {/* Top Bar: Header + Motion Intensity + Quick Actions */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1.5 text-xs font-bold text-white">
            <Wand2 className="w-3.5 h-3.5 text-indigo-400" />
            <span>Motion Role Assigner</span>
          </div>
          <div className="flex items-center gap-1 p-0.5 rounded-lg bg-white/5 border border-white/10 text-[10px] font-mono">
            {(['none', 'subtle', 'expressive'] as const).map((lvl) => (
              <button
                key={lvl}
                type="button"
                onClick={() => setMotion(lvl)}
                className={`px-2 py-0.5 rounded-md capitalize cursor-pointer transition-colors ${
                  theme.motion === lvl
                    ? 'bg-indigo-600 text-white font-bold'
                    : 'text-white/55 hover:text-white'
                }`}
              >
                {lvl}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={syncMotionToStyle}
            className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-[11px] font-semibold text-white/80 cursor-pointer transition-colors"
            title="Auto-tune motion slots to fit the active design style"
          >
            <Sparkles className="w-3 h-3 text-indigo-300" />
            <span>Auto-Match Style</span>
          </button>

          <button
            type="button"
            onClick={triggerMotionReplay}
            className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-[11px] font-semibold text-white/80 cursor-pointer transition-colors"
            title="Replay section entrances inside preview"
          >
            <RotateCcw className="w-3 h-3 text-emerald-300" />
            <span>Replay</span>
          </button>

          <button
            type="button"
            onClick={() => setStage('motion')}
            className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-indigo-600/25 hover:bg-indigo-600/40 border border-indigo-400/30 text-[11px] font-semibold text-indigo-200 cursor-pointer transition-colors"
          >
            <span>Explore Playbook</span>
          </button>
        </div>
      </div>

      {/* 5 Slot Pickers */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2">
        {SLOT_ORDER.map((slotKey) => {
          const meta = MOTION_SLOT_OPTIONS[slotKey];
          const currentValue = motionProfile[slotKey];
          return (
            <label
              key={slotKey}
              className="flex flex-col gap-1 p-2 rounded-xl bg-white/[0.03] border border-white/10 hover:border-white/20 transition-colors"
            >
              <span className="text-[10px] font-mono uppercase tracking-wider text-white/50">
                {meta.label}
              </span>
              <select
                value={currentValue}
                onChange={(e) =>
                  setMotionSlot(
                    slotKey,
                    e.target.value as (typeof motionProfile)[typeof slotKey]
                  )
                }
                aria-label={meta.label}
                className="w-full bg-[#171a29] border border-white/10 rounded-lg px-2 py-1 text-xs font-semibold text-white focus:outline-none focus:border-indigo-500 cursor-pointer"
              >
                {meta.choices.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.label} ({c.badge})
                  </option>
                ))}
              </select>
            </label>
          );
        })}
      </div>

      {/* Optional Quick Color Switcher inside Prototype so users pair colors + motions together */}
      {showQuickColors && (
        <div className="flex items-center gap-2 pt-1 overflow-x-auto scrollbar-none">
          <span className="text-[10px] font-mono uppercase tracking-wider text-white/45 flex items-center gap-1 shrink-0">
            <PaletteIcon className="w-3 h-3 text-indigo-300" />
            Quick Colors:
          </span>
          <div className="flex items-center gap-1.5">
            {PALETTES.slice(0, 12).map((p) => {
              const active = theme.paletteId === p.id;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setPalette(p.id)}
                  className={`flex items-center gap-1.5 px-2 py-1 rounded-full border text-[10px] font-medium whitespace-nowrap cursor-pointer transition-all ${
                    active
                      ? 'bg-white text-black border-white font-bold'
                      : 'bg-white/5 text-white/70 border-white/10 hover:bg-white/10'
                  }`}
                  title={p.name}
                >
                  <span
                    className="w-2.5 h-2.5 rounded-full border border-white/20"
                    style={{ background: `linear-gradient(135deg, ${p.bg} 45%, ${p.accent} 55%)` }}
                  />
                  <span>{p.name}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
