import React, { useState } from 'react';
import {
  Layers,
  Palette as PaletteIcon,
  Type,
  LayoutGrid,
  Shapes,
  Sparkles,
  Sliders,
  Lock,
  Unlock,
  Dices,
  Bookmark,
  Check,
  GitCompare,
  Maximize2,
  RotateCcw,
  Plus,
  ChevronDown,
  ChevronUp,
  Monitor,
  Tablet,
  Smartphone,
  X,
  Play,
  ArrowRight,
} from 'lucide-react';
import { useStore, StudioSection } from '@/state/store';
import { PALETTES } from '@/data/palettes';
import { FONT_PAIRS, loadFontPair } from '@/data/fonts';
import { GEOMETRY_PRESETS } from '@/data/geometry';
import { BLUEPRINTS } from '@/data/blueprints';
import { MOTION_SLOT_OPTIONS, MotionSlotKey } from '@/data/motionPlaybook';
import { getResolvedTheme } from '@/theme/applyTheme';
import { checkPaletteContrast } from '@/theme/contrast';
import { ThemeScope } from '@/theme/ThemeScope';
import { BlueprintRenderer } from '@/components/blueprints/BlueprintRenderer';
import { PrimaryButton, SecondaryButton, Panel, StudioBadge } from '@/components/ui';
import { PaletteOverrides, ShadowStyle } from '@/types';

interface StudioWorkspaceProps {
  onOpenAddDesign: () => void;
}

const SECTIONS: { id: StudioSection; label: string; icon: React.FC<{ className?: string }> }[] = [
  { id: 'overview', label: 'Overview', icon: Sliders },
  { id: 'style', label: 'Style', icon: Layers },
  { id: 'colors', label: 'Colors', icon: PaletteIcon },
  { id: 'typography', label: 'Typography', icon: Type },
  { id: 'layout', label: 'Layout', icon: LayoutGrid },
  { id: 'shape', label: 'Shape', icon: Shapes },
  { id: 'motion', label: 'Motion', icon: Sparkles },
];

const OVERRIDE_KEYS: { key: keyof PaletteOverrides; label: string }[] = [
  { key: 'bg', label: 'Background' },
  { key: 'surface', label: 'Surface' },
  { key: 'surface2', label: 'Muted surface' },
  { key: 'text', label: 'Text' },
  { key: 'muted', label: 'Muted text' },
  { key: 'accent', label: 'Accent' },
  { key: 'accent2', label: 'Accent 2' },
  { key: 'border', label: 'Border' },
];

export const StudioWorkspace: React.FC<StudioWorkspaceProps> = ({ onOpenAddDesign }) => {
  const {
    styles,
    theme,
    hoverPreviewTheme,
    setHoverPreviewTheme,
    studioSection,
    setStudioSection,
    blueprintId,
    setBlueprint,
    modularBento,
    setModularBento,
    toggleBentoUpgrade,
    viewport,
    setViewport,
    setStyle,
    setPalette,
    setFont,
    setGeometry,
    setPaletteOverride,
    setFontOverride,
    resetThemeOverrides,
    setMotion,
    motionProfile,
    setMotionSlot,
    syncMotionToStyle,
    triggerMotionReplay,
    toggleLock,
    shuffle,
    bucket,
    addToBucket,
    addToCompare,
    setStage,
  } = useStore();

  const [mobileSheetOpen, setMobileSheetOpen] = useState(false);
  const [advancedColorOpen, setAdvancedColorOpen] = useState(false);
  const [advancedTypeOpen, setAdvancedTypeOpen] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);

  const activeTheme = hoverPreviewTheme || theme;
  const resolved = getResolvedTheme(activeTheme);
  const bodyContrast = checkPaletteContrast(resolved.palette.bg, resolved.palette.text);
  const isSavedInBucket = bucket.some(
    (b) =>
      b.styleId === theme.styleId &&
      b.paletteId === theme.paletteId &&
      b.fontId === theme.fontId &&
      b.geometry.radius === theme.geometry.radius
  );

  const hasOverrides = Boolean(theme.paletteOverrides || theme.fontOverrides);

  const viewportWidth =
    viewport === 'mobile'
      ? 'min(412px, 100%)'
      : viewport === 'tablet'
      ? 'min(768px, 100%)'
      : '100%';

  const styleItems = styles.filter((s) => !s.id.startsWith('bp-'));
  const currentBp = BLUEPRINTS.find((b) => b.id === blueprintId);

  const renderInspectorBody = () => {
    switch (studioSection) {
      case 'overview':
        return (
          <div className="space-y-5">
            <div className="space-y-2">
              <div className="text-xs font-medium text-[var(--color-ink-muted)]">Active Design</div>
              <div className="p-3.5 rounded-[12px] bg-[var(--color-surface-muted)] border border-[var(--color-border)] space-y-2">
                <div className="font-heading font-semibold text-base text-[var(--color-ink)]">
                  {resolved.style.name}
                </div>
                <div className="text-xs text-[var(--color-ink-secondary)]">
                  {resolved.palette.name} · {resolved.font.name} · {theme.geometry.radius}px
                </div>
                <div className="text-xs text-[var(--color-ink-secondary)]">
                  Preview: {currentBp ? currentBp.name : 'Generic Specimen'}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <SecondaryButton size="sm" onClick={shuffle}>
                <Dices className="w-3.5 h-3.5" />
                <span>Shuffle unlocked</span>
              </SecondaryButton>
              <SecondaryButton size="sm" onClick={onOpenAddDesign}>
                <Plus className="w-3.5 h-3.5" />
                <span>New / Import</span>
              </SecondaryButton>
            </div>

            <div className="space-y-2 border-t border-[var(--color-border)] pt-4">
              <div className="text-xs font-semibold text-[var(--color-ink-secondary)]">
                Slot Locks (preserved on shuffle)
              </div>
              {(['style', 'palette', 'font', 'geometry'] as const).map((slot) => (
                <button
                  key={slot}
                  type="button"
                  onClick={() => toggleLock(slot)}
                  className="w-full min-h-[40px] px-3 py-1.5 rounded-[10px] bg-[var(--color-surface-muted)] hover:bg-[var(--color-border)]/50 flex items-center justify-between text-xs font-medium text-[var(--color-ink)] capitalize cursor-pointer"
                >
                  <span>{slot}</span>
                  <span className="inline-flex items-center gap-1 text-[var(--color-ink-secondary)]">
                    {theme.locks[slot] ? (
                      <>
                        <Lock className="w-3.5 h-3.5 text-[var(--color-warning)]" />
                        <span>Locked</span>
                      </>
                    ) : (
                      <>
                        <Unlock className="w-3.5 h-3.5" />
                        <span>Unlocked</span>
                      </>
                    )}
                  </span>
                </button>
              ))}
            </div>

            {hasOverrides && (
              <div className="border-t border-[var(--color-border)] pt-4 space-y-2">
                {!confirmReset ? (
                  <SecondaryButton
                    size="sm"
                    className="w-full"
                    onClick={() => setConfirmReset(true)}
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Reset token overrides</span>
                  </SecondaryButton>
                ) : (
                  <div className="p-3 rounded-[10px] bg-[var(--color-surface-muted)] border border-[var(--color-border-strong)] space-y-2">
                    <p className="text-xs text-[var(--color-ink)]">
                      Reset custom color and typography overrides?
                    </p>
                    <div className="flex gap-2">
                      <SecondaryButton
                        size="sm"
                        className="flex-1"
                        onClick={() => setConfirmReset(false)}
                      >
                        Cancel
                      </SecondaryButton>
                      <PrimaryButton
                        size="sm"
                        className="flex-1"
                        onClick={() => {
                          resetThemeOverrides();
                          setConfirmReset(false);
                        }}
                      >
                        Reset
                      </PrimaryButton>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        );

      case 'style':
        return (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <button
                type="button"
                onClick={() => toggleLock('style')}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--color-ink-secondary)] hover:text-[var(--color-ink)] cursor-pointer"
              >
                {theme.locks.style ? (
                  <Lock className="w-3.5 h-3.5 text-[var(--color-warning)]" />
                ) : (
                  <Unlock className="w-3.5 h-3.5" />
                )}
                <span>{theme.locks.style ? 'Locked' : 'Unlocked'}</span>
              </button>
              <button
                type="button"
                onClick={onOpenAddDesign}
                className="text-xs font-medium text-[var(--color-accent-ink)] hover:underline cursor-pointer"
              >
                + New style
              </button>
            </div>

            <div className="space-y-1.5 max-h-[520px] overflow-y-auto pr-1">
              {styleItems.map((s) => {
                const active = theme.styleId === s.id;
                return (
                  <button
                    key={s.id}
                    type="button"
                    onMouseEnter={() => setHoverPreviewTheme({ ...theme, styleId: s.id })}
                    onMouseLeave={() => setHoverPreviewTheme(null)}
                    onClick={() => setStyle(s.id)}
                    className={`w-full min-h-[44px] p-2.5 rounded-[10px] text-left border transition-colors cursor-pointer ${
                      active
                        ? 'bg-[var(--color-accent-soft)] border-[var(--color-accent)]/40 text-[var(--color-ink)]'
                        : 'bg-[var(--color-surface-muted)]/60 border-transparent hover:border-[var(--color-border-strong)] text-[var(--color-ink)]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-medium">{s.name}</span>
                      <span className="text-[11px] text-[var(--color-ink-muted)]">{s.category}</span>
                    </div>
                    <div className="text-xs text-[var(--color-ink-secondary)] line-clamp-1 mt-0.5">
                      {s.tagline}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        );

      case 'colors':
        return (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <StudioBadge tone={bodyContrast.isAA ? 'success' : 'warning'}>
                Body contrast {bodyContrast.ratio}:1 ({bodyContrast.isAA ? 'AA Pass' : 'Low'})
              </StudioBadge>
              <button
                type="button"
                onClick={() => toggleLock('palette')}
                className="inline-flex items-center gap-1 text-xs font-medium text-[var(--color-ink-secondary)] hover:text-[var(--color-ink)] cursor-pointer"
              >
                {theme.locks.palette ? (
                  <Lock className="w-3.5 h-3.5 text-[var(--color-warning)]" />
                ) : (
                  <Unlock className="w-3.5 h-3.5" />
                )}
                <span>{theme.locks.palette ? 'Locked' : 'Unlocked'}</span>
              </button>
            </div>

            <div className="grid grid-cols-1 gap-1.5 max-h-[340px] overflow-y-auto pr-1">
              {PALETTES.map((pal) => {
                const active = theme.paletteId === pal.id;
                return (
                  <button
                    key={pal.id}
                    type="button"
                    onMouseEnter={() => setHoverPreviewTheme({ ...theme, paletteId: pal.id })}
                    onMouseLeave={() => setHoverPreviewTheme(null)}
                    onClick={() => setPalette(pal.id)}
                    className={`w-full min-h-[44px] px-3 py-2 rounded-[10px] border flex items-center justify-between gap-3 cursor-pointer transition-colors ${
                      active
                        ? 'bg-[var(--color-accent-soft)] border-[var(--color-accent)]/40'
                        : 'bg-[var(--color-surface-muted)]/60 border-transparent hover:border-[var(--color-border-strong)]'
                    }`}
                  >
                    <span className="text-xs font-medium text-[var(--color-ink)] truncate">
                      {pal.name}
                    </span>
                    <span className="flex items-center gap-1 shrink-0">
                      {[pal.bg, pal.surface, pal.text, pal.accent, pal.accent2].map((hex, i) => (
                        <span
                          key={i}
                          className="w-4 h-4 rounded-sm border border-[var(--color-border-strong)]"
                          style={{ backgroundColor: hex }}
                        />
                      ))}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Advanced Color Token Overrides */}
            <div className="border-t border-[var(--color-border)] pt-3 space-y-3">
              <button
                type="button"
                onClick={() => setAdvancedColorOpen((v) => !v)}
                className="w-full min-h-[36px] flex items-center justify-between text-xs font-semibold text-[var(--color-ink-secondary)] hover:text-[var(--color-ink)] cursor-pointer"
              >
                <span>Custom color overrides</span>
                {advancedColorOpen ? (
                  <ChevronUp className="w-4 h-4" />
                ) : (
                  <ChevronDown className="w-4 h-4" />
                )}
              </button>

              {advancedColorOpen && (
                <div className="grid grid-cols-2 gap-2.5">
                  {OVERRIDE_KEYS.map(({ key, label }) => {
                    const currentVal = resolved.palette[key];
                    return (
                      <label
                        key={key}
                        className="flex flex-col gap-1 p-2 rounded-[8px] bg-[var(--color-surface-muted)] border border-[var(--color-border)] text-xs"
                      >
                        <span className="text-[11px] text-[var(--color-ink-secondary)]">
                          {label}
                        </span>
                        <span className="flex items-center gap-2">
                          <input
                            type="color"
                            aria-label={`${label} color`}
                            value={currentVal}
                            onChange={(e) => setPaletteOverride(key, e.target.value)}
                            className="w-6 h-6 rounded border-0 bg-transparent cursor-pointer p-0"
                          />
                          <span className="font-mono text-[11px] text-[var(--color-ink)]">
                            {currentVal}
                          </span>
                        </span>
                      </label>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        );

      case 'typography':
        return (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-[var(--color-ink-secondary)]">
                Font pairings ({FONT_PAIRS.length})
              </span>
              <button
                type="button"
                onClick={() => toggleLock('font')}
                className="inline-flex items-center gap-1 text-xs font-medium text-[var(--color-ink-secondary)] hover:text-[var(--color-ink)] cursor-pointer"
              >
                {theme.locks.font ? (
                  <Lock className="w-3.5 h-3.5 text-[var(--color-warning)]" />
                ) : (
                  <Unlock className="w-3.5 h-3.5" />
                )}
                <span>{theme.locks.font ? 'Locked' : 'Unlocked'}</span>
              </button>
            </div>

            <div className="space-y-1.5 max-h-[340px] overflow-y-auto pr-1">
              {FONT_PAIRS.map((f) => {
                const active = theme.fontId === f.id;
                return (
                  <button
                    key={f.id}
                    type="button"
                    onMouseEnter={() => {
                      loadFontPair(f.id);
                      setHoverPreviewTheme({ ...theme, fontId: f.id });
                    }}
                    onMouseLeave={() => setHoverPreviewTheme(null)}
                    onClick={() => {
                      loadFontPair(f.id);
                      setFont(f.id);
                    }}
                    className={`w-full min-h-[44px] px-3 py-2 rounded-[10px] border text-left flex items-center justify-between cursor-pointer transition-colors ${
                      active
                        ? 'bg-[var(--color-accent-soft)] border-[var(--color-accent)]/40'
                        : 'bg-[var(--color-surface-muted)]/60 border-transparent hover:border-[var(--color-border-strong)]'
                    }`}
                  >
                    <span className="text-sm font-medium text-[var(--color-ink)]" style={{ fontFamily: f.heading }}>
                      {f.name}
                    </span>
                    <span className="text-[11px] font-mono text-[var(--color-ink-muted)]">
                      {f.tracking}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="border-t border-[var(--color-border)] pt-3 space-y-3">
              <button
                type="button"
                onClick={() => setAdvancedTypeOpen((v) => !v)}
                className="w-full min-h-[36px] flex items-center justify-between text-xs font-semibold text-[var(--color-ink-secondary)] hover:text-[var(--color-ink)] cursor-pointer"
              >
                <span>Weight &amp; tracking overrides</span>
                {advancedTypeOpen ? (
                  <ChevronUp className="w-4 h-4" />
                ) : (
                  <ChevronDown className="w-4 h-4" />
                )}
              </button>

              {advancedTypeOpen && (
                <div className="space-y-3 text-xs">
                  <label className="block space-y-1">
                    <span className="text-[var(--color-ink-secondary)] flex justify-between">
                      <span>Heading Weight</span>
                      <span className="font-mono">{resolved.font.headingWeight}</span>
                    </span>
                    <input
                      type="range"
                      min={400}
                      max={900}
                      step={100}
                      value={resolved.font.headingWeight}
                      onChange={(e) =>
                        setFontOverride({ headingWeight: parseInt(e.target.value, 10) })
                      }
                      className="w-full accent-[var(--color-accent)]"
                    />
                  </label>
                  <label className="block space-y-1">
                    <span className="text-[var(--color-ink-secondary)] flex justify-between">
                      <span>Body Weight</span>
                      <span className="font-mono">{resolved.font.bodyWeight}</span>
                    </span>
                    <input
                      type="range"
                      min={300}
                      max={700}
                      step={100}
                      value={resolved.font.bodyWeight}
                      onChange={(e) =>
                        setFontOverride({ bodyWeight: parseInt(e.target.value, 10) })
                      }
                      className="w-full accent-[var(--color-accent)]"
                    />
                  </label>
                </div>
              )}
            </div>
          </div>
        );

      case 'layout':
        return (
          <div className="space-y-4">
            <div className="text-xs font-medium text-[var(--color-ink-secondary)]">
              Preview Canvas Blueprint
            </div>

            <div className="space-y-1.5 max-h-[380px] overflow-y-auto pr-1">
              <button
                type="button"
                onClick={() => setBlueprint(null)}
                className={`w-full min-h-[44px] px-3 py-2 rounded-[10px] border text-left cursor-pointer ${
                  blueprintId === null
                    ? 'bg-[var(--color-accent-soft)] border-[var(--color-accent)]/40 text-[var(--color-ink)] font-semibold'
                    : 'bg-[var(--color-surface-muted)]/60 border-transparent hover:border-[var(--color-border-strong)] text-[var(--color-ink)]'
                }`}
              >
                <div className="text-sm">Generic Specimen</div>
                <div className="text-xs text-[var(--color-ink-secondary)]">
                  Buttons, forms, typography &amp; cards
                </div>
              </button>

              {BLUEPRINTS.map((bp) => {
                const active = blueprintId === bp.id;
                return (
                  <button
                    key={bp.id}
                    type="button"
                    onClick={() => setBlueprint(bp.id)}
                    className={`w-full min-h-[44px] px-3 py-2 rounded-[10px] border text-left cursor-pointer ${
                      active
                        ? 'bg-[var(--color-accent-soft)] border-[var(--color-accent)]/40 text-[var(--color-ink)]'
                        : 'bg-[var(--color-surface-muted)]/60 border-transparent hover:border-[var(--color-border-strong)] text-[var(--color-ink)]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-medium">{bp.name}</span>
                      <span className="text-[11px] text-[var(--color-ink-muted)]">{bp.group}</span>
                    </div>
                  </button>
                );
              })}
            </div>

            {blueprintId === 'bento-features' && (
              <div className="border-t border-[var(--color-border)] pt-3 space-y-3">
                <div className="text-xs font-semibold text-[var(--color-ink-secondary)]">
                  Modular Bento Columns
                </div>
                <div className="flex gap-1.5">
                  {([2, 3, 4] as const).map((cols) => (
                    <button
                      key={cols}
                      type="button"
                      onClick={() => setModularBento({ columns: cols })}
                      className={`flex-1 min-h-[40px] rounded-[8px] border text-xs font-medium cursor-pointer ${
                        modularBento.columns === cols
                          ? 'bg-[var(--color-accent)] text-white border-[var(--color-accent)]'
                          : 'bg-[var(--color-surface-muted)] border-[var(--color-border)] text-[var(--color-ink)]'
                      }`}
                    >
                      {cols} Cols
                    </button>
                  ))}
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {['cmd-k', 'live-stream', 'filters', 'telemetry'].map((u) => {
                    const active = modularBento.upgrades.includes(u);
                    return (
                      <button
                        key={u}
                        type="button"
                        onClick={() => toggleBentoUpgrade(u)}
                        className={`min-h-[34px] px-2.5 py-1 rounded-[8px] border text-xs font-mono cursor-pointer ${
                          active
                            ? 'bg-[var(--color-accent-soft)] border-[var(--color-accent)]/40 text-[var(--color-accent-ink)]'
                            : 'bg-[var(--color-surface-muted)] border-[var(--color-border)] text-[var(--color-ink-secondary)]'
                        }`}
                      >
                        {u}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        );

      case 'shape':
        return (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-[var(--color-ink-secondary)]">
                Geometry presets
              </span>
              <button
                type="button"
                onClick={() => toggleLock('geometry')}
                className="inline-flex items-center gap-1 text-xs font-medium text-[var(--color-ink-secondary)] hover:text-[var(--color-ink)] cursor-pointer"
              >
                {theme.locks.geometry ? (
                  <Lock className="w-3.5 h-3.5 text-[var(--color-warning)]" />
                ) : (
                  <Unlock className="w-3.5 h-3.5" />
                )}
                <span>{theme.locks.geometry ? 'Locked' : 'Unlocked'}</span>
              </button>
            </div>

            <div className="grid grid-cols-1 gap-1.5">
              {GEOMETRY_PRESETS.map((preset) => {
                const active =
                  theme.geometry.radius === preset.geometry.radius &&
                  theme.geometry.shadow === preset.geometry.shadow;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onMouseEnter={() =>
                      setHoverPreviewTheme({ ...theme, geometry: preset.geometry })
                    }
                    onMouseLeave={() => setHoverPreviewTheme(null)}
                    onClick={() => setGeometry(preset.geometry)}
                    className={`w-full min-h-[44px] px-3 py-2 rounded-[10px] border text-left flex items-center justify-between cursor-pointer ${
                      active
                        ? 'bg-[var(--color-accent-soft)] border-[var(--color-accent)]/40 text-[var(--color-ink)]'
                        : 'bg-[var(--color-surface-muted)]/60 border-transparent hover:border-[var(--color-border-strong)] text-[var(--color-ink)]'
                    }`}
                  >
                    <span className="text-sm font-medium">{preset.name}</span>
                    <span className="text-xs font-mono text-[var(--color-ink-muted)]">
                      {preset.geometry.radius}px · {preset.geometry.shadow}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="border-t border-[var(--color-border)] pt-3 space-y-3 text-xs">
              <label className="block space-y-1">
                <span className="text-[var(--color-ink-secondary)] flex justify-between">
                  <span>Radius</span>
                  <span className="font-mono">{theme.geometry.radius}px</span>
                </span>
                <input
                  type="range"
                  min={0}
                  max={36}
                  step={2}
                  value={Math.min(theme.geometry.radius, 36)}
                  onChange={(e) => setGeometry({ radius: parseInt(e.target.value, 10) })}
                  className="w-full accent-[var(--color-accent)]"
                />
              </label>

              <label className="block space-y-1">
                <span className="text-[var(--color-ink-secondary)] flex justify-between">
                  <span>Spacing gap</span>
                  <span className="font-mono">{theme.geometry.gap}px</span>
                </span>
                <input
                  type="range"
                  min={8}
                  max={32}
                  step={4}
                  value={theme.geometry.gap}
                  onChange={(e) => setGeometry({ gap: parseInt(e.target.value, 10) })}
                  className="w-full accent-[var(--color-accent)]"
                />
              </label>

              <label className="block space-y-1">
                <span className="text-[var(--color-ink-secondary)] flex justify-between">
                  <span>Border width</span>
                  <span className="font-mono">{theme.geometry.borderWidth}px</span>
                </span>
                <input
                  type="range"
                  min={0}
                  max={3}
                  step={1}
                  value={theme.geometry.borderWidth}
                  onChange={(e) => setGeometry({ borderWidth: parseInt(e.target.value, 10) })}
                  className="w-full accent-[var(--color-accent)]"
                />
              </label>

              <label className="block space-y-1">
                <span className="text-[var(--color-ink-secondary)]">Shadow treatment</span>
                <select
                  value={theme.geometry.shadow}
                  onChange={(e) => setGeometry({ shadow: e.target.value as ShadowStyle })}
                  className="w-full min-h-[40px] rounded-[8px] bg-[var(--color-surface-muted)] border border-[var(--color-border-strong)] px-2.5 py-1.5 text-xs text-[var(--color-ink)]"
                >
                  <option value="none">None</option>
                  <option value="soft">Soft</option>
                  <option value="hard">Hard</option>
                  <option value="glow">Glow</option>
                </select>
              </label>
            </div>
          </div>
        );

      case 'motion':
        return (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-[var(--color-ink-secondary)]">
                Motion intensity
              </span>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={syncMotionToStyle}
                  className="text-xs font-medium text-[var(--color-accent-ink)] hover:underline cursor-pointer"
                >
                  Auto-match
                </button>
                <span className="text-[var(--color-ink-muted)]">·</span>
                <button
                  type="button"
                  onClick={triggerMotionReplay}
                  className="inline-flex items-center gap-1 text-xs font-medium text-[var(--color-ink-secondary)] hover:text-[var(--color-ink)] cursor-pointer"
                >
                  <Play className="w-3 h-3" />
                  <span>Replay</span>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-1.5">
              {(['none', 'subtle', 'expressive'] as const).map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => setMotion(lvl)}
                  className={`min-h-[40px] rounded-[8px] border text-xs font-medium capitalize cursor-pointer ${
                    theme.motion === lvl
                      ? 'bg-[var(--color-accent)] text-white border-[var(--color-accent)]'
                      : 'bg-[var(--color-surface-muted)] border-[var(--color-border)] text-[var(--color-ink)]'
                  }`}
                >
                  {lvl}
                </button>
              ))}
            </div>

            <div className="space-y-2.5 border-t border-[var(--color-border)] pt-3">
              {(
                ['cardHover', 'buttonClick', 'entrance', 'background', 'transition'] as MotionSlotKey[]
              ).map((slotKey) => {
                const meta = MOTION_SLOT_OPTIONS[slotKey];
                return (
                  <label key={slotKey} className="block space-y-1 text-xs">
                    <span className="text-[var(--color-ink-secondary)]">{meta.label}</span>
                    <select
                      value={motionProfile[slotKey]}
                      onChange={(e) =>
                        setMotionSlot(
                          slotKey,
                          e.target.value as (typeof motionProfile)[typeof slotKey]
                        )
                      }
                      className="w-full min-h-[40px] rounded-[8px] bg-[var(--color-surface-muted)] border border-[var(--color-border-strong)] px-2.5 py-1.5 text-xs text-[var(--color-ink)]"
                    >
                      {meta.choices.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.label}
                        </option>
                      ))}
                    </select>
                  </label>
                );
              })}
            </div>

            <SecondaryButton size="sm" className="w-full" onClick={() => setStage('motion')}>
              <span>Open Motion Lab</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </SecondaryButton>
          </div>
        );
    }
  };

  return (
    <div className="w-full min-w-0 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6 space-y-4">
      {/* Compact Studio Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[var(--color-border)]">
        <div className="flex items-center gap-3 min-w-0">
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <h1 className="font-heading text-lg font-semibold text-[var(--color-ink)] truncate">
                {resolved.style.name}
              </h1>
              <StudioBadge tone={isSavedInBucket ? 'success' : 'neutral'}>
                {isSavedInBucket ? 'Saved' : 'Unsaved'}
              </StudioBadge>
            </div>
            <p className="text-xs text-[var(--color-ink-secondary)] truncate">
              {currentBp ? currentBp.name : 'Generic Specimen'} · {resolved.palette.name}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Viewport Switcher */}
          <div
            role="group"
            aria-label="Preview viewport size"
            className="hidden sm:inline-flex items-center p-1 rounded-[10px] bg-[var(--color-surface)] border border-[var(--color-border)]"
          >
            {(
              [
                { id: 'desktop', label: 'Desktop', icon: Monitor },
                { id: 'tablet', label: 'Tablet', icon: Tablet },
                { id: 'mobile', label: 'Mobile', icon: Smartphone },
              ] as const
            ).map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                type="button"
                onClick={() => setViewport(id)}
                aria-label={`Switch to ${label} preview`}
                title={`${label} preview`}
                className={`min-h-[34px] px-2.5 rounded-[7px] flex items-center gap-1.5 text-xs font-medium cursor-pointer transition-colors ${
                  viewport === id
                    ? 'bg-[var(--color-surface-muted)] text-[var(--color-ink)] font-semibold'
                    : 'text-[var(--color-ink-secondary)] hover:text-[var(--color-ink)]'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span className="hidden xl:inline">{label}</span>
              </button>
            ))}
          </div>

          <SecondaryButton size="sm" onClick={shuffle} title="Randomize unlocked tokens">
            <Dices className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Shuffle</span>
          </SecondaryButton>

          <SecondaryButton
            size="sm"
            onClick={() => addToBucket()}
            title="Save design to library"
          >
            {isSavedInBucket ? (
              <Check className="w-3.5 h-3.5 text-[var(--color-success)]" />
            ) : (
              <Bookmark className="w-3.5 h-3.5" />
            )}
            <span>{isSavedInBucket ? 'Saved' : 'Save'}</span>
          </SecondaryButton>

          <SecondaryButton
            size="sm"
            className="hidden sm:inline-flex"
            onClick={() => {
              addToCompare(theme);
              setStage('compare');
            }}
          >
            <GitCompare className="w-3.5 h-3.5" />
            <span>Compare</span>
          </SecondaryButton>

          <SecondaryButton
            size="sm"
            className="hidden md:inline-flex"
            onClick={() => setStage('prototype')}
          >
            <Maximize2 className="w-3.5 h-3.5" />
            <span>Full Preview</span>
          </SecondaryButton>
        </div>
      </div>

      {/* Mobile Section Selector Bar (opens focused bottom-sheet inspector) */}
      <div className="lg:hidden w-full max-w-full flex items-center gap-1.5 overflow-x-auto pb-1">
        {SECTIONS.map(({ id, label, icon: Icon }) => {
          const active = studioSection === id && mobileSheetOpen;
          return (
            <button
              key={id}
              type="button"
              onClick={() => {
                setStudioSection(id);
                setMobileSheetOpen(true);
              }}
              className={`min-h-[44px] px-3.5 py-2 rounded-[10px] border text-xs font-medium whitespace-nowrap flex items-center gap-1.5 cursor-pointer ${
                active
                  ? 'bg-[var(--color-accent-soft)] border-[var(--color-accent)]/40 text-[var(--color-accent-ink)] font-semibold'
                  : 'bg-[var(--color-surface)] border-[var(--color-border)] text-[var(--color-ink)]'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{label}</span>
            </button>
          );
        })}
      </div>

      {/* Desktop 3-Region Workspace: Left Rail | Center Canvas | Right Inspector */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Left Section Rail */}
        <aside aria-label="Studio sections" className="hidden lg:block lg:col-span-2">
          <Panel className="p-2 space-y-1">
            {SECTIONS.map(({ id, label, icon: Icon }) => {
              const active = studioSection === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setStudioSection(id)}
                  className={`w-full min-h-[44px] px-3 py-2 rounded-[10px] flex items-center gap-2.5 text-sm font-medium text-left transition-colors cursor-pointer ${
                    active
                      ? 'bg-[var(--color-accent-soft)] text-[var(--color-accent-ink)] font-semibold'
                      : 'text-[var(--color-ink-secondary)] hover:text-[var(--color-ink)] hover:bg-[var(--color-surface-muted)]'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{label}</span>
                </button>
              );
            })}
          </Panel>
        </aside>

        {/* Center Preview Canvas */}
        <section aria-label="Design preview canvas" className="lg:col-span-7 min-w-0">
          <div className="rounded-[16px] border border-[var(--color-border)] bg-[var(--color-surface-muted)] p-3 sm:p-6 overflow-x-auto flex justify-center">
            <div
              data-preview-viewport={viewport}
              style={{
                width: viewportWidth,
                boxShadow: viewport === 'mobile' ? 'var(--color-shadow-float)' : undefined,
              }}
              className={`max-w-full overflow-x-auto overflow-y-hidden bg-[var(--color-surface)] transition-[width,border-radius] duration-200 ${
                viewport === 'mobile'
                  ? 'rounded-[28px] border-2 border-[var(--color-border-strong)]'
                  : 'rounded-[12px] border border-[var(--color-border-strong)]'
              }`}
            >
              {viewport === 'mobile' && (
                <div
                  aria-hidden="true"
                  className="px-5 py-2 border-b border-[var(--color-border)] bg-[var(--color-surface)] flex items-center justify-between text-[11px] font-mono text-[var(--color-ink-muted)] select-none"
                >
                  <span>9:41</span>
                  <span className="w-16 h-1.5 rounded-full bg-[var(--color-border-strong)]" />
                  <span>412px</span>
                </div>
              )}
              <ThemeScope theme={activeTheme} className="w-full bg-[var(--bg)] text-[var(--text)]">
                <BlueprintRenderer blueprintId={blueprintId} />
              </ThemeScope>
            </div>
          </div>
        </section>

        {/* Right Contextual Inspector (Desktop) */}
        <aside aria-label="Contextual inspector" className="hidden lg:block lg:col-span-3">
          <Panel className="p-4 space-y-4">
            <div className="pb-3 border-b border-[var(--color-border)] flex items-center justify-between">
              <h2 className="font-heading text-base font-semibold text-[var(--color-ink)] capitalize">
                {studioSection} Inspector
              </h2>
            </div>
            {renderInspectorBody()}
          </Panel>
        </aside>
      </div>

      {/* Mobile Focused Inspector Sheet */}
      {mobileSheetOpen && (
        <div
          className="lg:hidden fixed inset-0 z-50 bg-black/45 flex items-end"
          onClick={() => setMobileSheetOpen(false)}
        >
          <div
            role="dialog"
            aria-label={`${studioSection} inspector`}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-h-[82vh] rounded-t-[20px] bg-[var(--color-surface)] border-t border-[var(--color-border)] flex flex-col"
            style={{ boxShadow: 'var(--color-shadow-float)' }}
          >
            <div className="px-4 py-3 border-b border-[var(--color-border)] flex items-center justify-between shrink-0">
              <h2 className="font-heading text-base font-semibold text-[var(--color-ink)] capitalize">
                {studioSection} Inspector
              </h2>
              <button
                type="button"
                onClick={() => setMobileSheetOpen(false)}
                aria-label="Close inspector"
                className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-[10px] text-[var(--color-ink-secondary)]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-4 overflow-y-auto pb-[calc(1.5rem+env(safe-area-inset-bottom))]">
              {renderInspectorBody()}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
