import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { StyleDef, Theme } from '@/types';
import { PALETTES } from '@/data/palettes';
import { FONT_PAIRS } from '@/data/fonts';
import { ARCHETYPE_VARIANTS, defineStyle, getCategoriesFromStyles } from '@/data/styleRegistry';
import { useStore } from '@/state/store';
import { ThemeScope } from '@/theme/ThemeScope';
import { Specimen } from '@/components/Specimen';
import { 
  X, 
  Sparkles, 
  Code, 
  Layers, 
  Palette, 
  Type, 
  Maximize2, 
  Download, 
  Upload, 
  Check, 
  Sliders 
} from 'lucide-react';

interface AddDesignModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AddDesignModal: React.FC<AddDesignModalProps> = ({ isOpen, onClose }) => {
  const { styles, addCustomStyle, importCustomStyles } = useStore();
  const existingCategories = useMemo(() => getCategoriesFromStyles(styles).filter(c => c !== 'All'), [styles]);

  const [activeTab, setActiveTab] = useState<'visual' | 'json'>('visual');

  // Visual Designer state
  const [name, setName] = useState('');
  const [tagline, setTagline] = useState('');
  const [category, setCategory] = useState(existingCategories[0] || 'Clean & Structured');
  const [isCustomCategory, setIsCustomCategory] = useState(false);
  const [customCategoryInput, setCustomCategoryInput] = useState('');
  
  const [variant, setVariant] = useState<string>('bento-grid');
  const [paletteId, setPaletteId] = useState<string>('bento-midnight');
  const [fontId, setFontId] = useState<string>('plus-jakarta');

  // Geometry
  const [radius, setRadius] = useState<number>(20);
  const [gap, setGap] = useState<number>(16);
  const [borderWidth, setBorderWidth] = useState<number>(1);
  const [shadow, setShadow] = useState<StyleDef['defaults']['geometry']['shadow']>('soft');
  const [blur, setBlur] = useState<number>(8);

  // Rules & Best for
  const [rules, setRules] = useState<string>('Rounded modular tiles with consistent spacing\nHigh-contrast micro-borders\nSubtle ambient backdrops');
  const [bestFor, setBestFor] = useState<string>('Web applications, SaaS landing pages, Dashboards');
  const [customCss, setCustomCss] = useState<string>('');
  const [visualError, setVisualError] = useState<string | null>(null);

  // JSON Tab state
  const [jsonInput, setJsonInput] = useState('');
  const [jsonMessage, setJsonMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  // Compute live preview theme
  const previewTheme: Theme = useMemo(() => {
    return {
      styleId: 'temp-preview',
      paletteId,
      fontId,
      geometry: {
        radius,
        gap,
        borderWidth,
        shadow,
        blur,
      },
      motion: 'subtle',
      locks: { style: false, palette: false, font: false, geometry: false },
    };
  }, [paletteId, fontId, radius, gap, borderWidth, shadow, blur]);

  const previewStyleDef: StyleDef = useMemo(() => {
    return {
      id: 'temp-preview',
      name: name || 'Untitled Design',
      category: isCustomCategory ? customCategoryInput || 'Custom' : category,
      tagline: tagline || 'Your design personality in real-time.',
      defaults: {
        paletteId,
        fontId,
        geometry: {
          radius,
          gap,
          borderWidth,
          shadow,
          blur,
        },
      },
      rules: rules.split('\n').filter(r => r.trim().length > 0),
      bestFor: bestFor.split(',').map(b => b.trim()).filter(b => b.length > 0),
      variant,
      customCss: customCss.trim() || undefined,
      isCustom: true,
    };
  }, [name, tagline, category, isCustomCategory, customCategoryInput, paletteId, fontId, radius, gap, borderWidth, shadow, blur, rules, bestFor, variant, customCss]);

  const handleSaveVisual = (e: React.FormEvent) => {
    e.preventDefault();
    setVisualError(null);
    if (!name.trim()) return;

    const finalCategory = isCustomCategory ? (customCategoryInput.trim() || 'Custom & Experimental') : category;
    
    const newStyle = defineStyle({
      name: name.trim(),
      category: finalCategory,
      tagline: tagline.trim() || 'Custom created design.',
      paletteId,
      fontId,
      variant,
      geometry: {
        radius,
        gap,
        borderWidth,
        shadow,
        blur,
      },
      rules: rules.split('\n').map(r => r.trim()).filter(Boolean),
      bestFor: bestFor.split(',').map(b => b.trim()).filter(Boolean),
      customCss: customCss.trim() || undefined,
    });

    const added = addCustomStyle(newStyle);
    if (!added) {
      setVisualError('Name conflicts with a built-in/blueprint ID or has invalid CSS/fields. Please choose another name.');
      return;
    }
    onClose();
  };

  const handleImportJson = () => {
    setJsonMessage(null);
    if (!jsonInput.trim()) {
      setJsonMessage({ type: 'error', text: 'Please paste JSON content first.' });
      return;
    }

    const res = importCustomStyles(jsonInput);
    if (res.success) {
      setJsonMessage({ type: 'success', text: `Successfully imported ${res.count} design(s)!` });
      setTimeout(() => {
        onClose();
      }, 1000);
    } else {
      setJsonMessage({ type: 'error', text: res.error || 'Failed to import design JSON' });
    }
  };

  const handleExportAll = () => {
    const jsonStr = JSON.stringify(styles, null, 2);
    const blob = new Blob([jsonStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `stylelab-all-designs-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const loadExampleTemplate = () => {
    const sample = {
      name: "Bioluminescent Studio",
      category: "Futuristic & Eco",
      tagline: "High-tech ecology and warm brass aesthetics.",
      defaults: {
        paletteId: "wabi-sabi-tea",
        fontId: "plus-jakarta",
        geometry: {
          radius: 20,
          gap: 16,
          borderWidth: 1,
          shadow: "glow",
          blur: 12
        }
      },
      rules: [
        "Warm organic brass accents with natural tones",
        "Curved plant-inspired geometry and soft glow",
        "Refined typographic hierarchy with sustainable warmth"
      ],
      bestFor: ["Climate tech", "Clean energy", "Sustainable architecture", "Eco brands"],
      variant: "glassmorphism"
    };
    setJsonInput(JSON.stringify(sample, null, 2));
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/80 backdrop-blur-md transition-opacity" 
        onClick={onClose} 
      />

      {/* Modal Dialog */}
      <motion.div 
        role="dialog"
        aria-modal="true"
        aria-label="Add New Design"
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="relative w-full max-w-5xl max-h-[92vh] flex flex-col bg-[var(--color-surface)] border border-[var(--color-border-strong)] rounded-3xl shadow-2xl overflow-hidden z-10 text-[var(--color-ink)]"
      >
        {/* Top Header */}
        <div className="px-6 py-4 border-b border-[var(--color-border)] flex flex-wrap items-center justify-between gap-3 shrink-0 bg-[var(--color-surface-muted)]">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-[var(--color-accent)] flex items-center justify-center text-white shadow-md">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-base font-bold tracking-tight text-[var(--color-ink)]">Add New Design</h3>
              <p className="text-xs text-[var(--color-ink-secondary)]">Create or import your own design style into StyleLab</p>
            </div>
          </div>

          {/* Mode Switch Tabs */}
          <div className="flex items-center gap-1 p-1 rounded-full bg-[var(--color-surface)] border border-[var(--color-border)] text-xs">
            <button
              onClick={() => setActiveTab('visual')}
              className={`flex items-center gap-1.5 px-3 py-1 rounded-full font-medium transition-all ${
                activeTab === 'visual' ? 'bg-[var(--color-accent)] text-white font-bold' : 'text-[var(--color-ink-secondary)] hover:text-[var(--color-ink)]'
              }`}
            >
              <Sliders className="w-3.5 h-3.5" />
              <span>Visual Builder</span>
            </button>
            <button
              onClick={() => setActiveTab('json')}
              className={`flex items-center gap-1.5 px-3 py-1 rounded-full font-medium transition-all ${
                activeTab === 'json' ? 'bg-[var(--color-accent)] text-white font-bold' : 'text-[var(--color-ink-secondary)] hover:text-[var(--color-ink)]'
              }`}
            >
              <Code className="w-3.5 h-3.5" />
              <span>JSON Import / Export</span>
            </button>
          </div>

          <button
            onClick={onClose}
            aria-label="Close modal"
            className="min-h-[44px] min-w-[44px] flex items-center justify-center p-2 rounded-full hover:bg-[var(--color-border)]/50 text-[var(--color-ink-secondary)] hover:text-[var(--color-ink)] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--color-accent)]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="flex-1 overflow-y-auto p-6">
          {activeTab === 'visual' ? (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Left Column: Form Controls (7 cols) */}
              <form onSubmit={handleSaveVisual} className="lg:col-span-7 space-y-4 text-xs">
                {/* Style Name & Tagline */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-[var(--color-ink-secondary)] uppercase tracking-wider">
                      Design Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={e => setName(e.target.value)}
                      placeholder="e.g. Solarpunk Utopia"
                      className="w-full bg-[var(--color-surface-muted)] border border-[var(--color-border-strong)] rounded-xl px-3 py-2 text-[var(--color-ink)] placeholder-[var(--color-ink-muted)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--color-accent)]"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-[var(--color-ink-secondary)] uppercase tracking-wider">
                      Category
                    </label>
                    {isCustomCategory ? (
                      <div className="flex gap-1.5">
                        <input
                          type="text"
                          value={customCategoryInput}
                          onChange={e => setCustomCategoryInput(e.target.value)}
                          placeholder="New category..."
                          className="flex-1 bg-[var(--color-surface-muted)] border border-[var(--color-border-strong)] rounded-xl px-3 py-2 text-[var(--color-ink)] placeholder-[var(--color-ink-muted)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--color-accent)]"
                        />
                        <button
                          type="button"
                          onClick={() => setIsCustomCategory(false)}
                          className="px-2.5 py-1 bg-[var(--color-surface-muted)] border border-[var(--color-border)] rounded-xl hover:bg-[var(--color-border)]/50 text-[var(--color-ink-secondary)] text-[10px]"
                        >
                          Select
                        </button>
                      </div>
                    ) : (
                      <div className="flex gap-1.5">
                        <select
                          value={category}
                          onChange={e => {
                            if (e.target.value === '__new__') {
                              setIsCustomCategory(true);
                            } else {
                              setCategory(e.target.value);
                            }
                          }}
                          className="flex-1 bg-[var(--color-surface-muted)] border border-[var(--color-border-strong)] rounded-xl px-3 py-2 text-[var(--color-ink)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--color-accent)]"
                        >
                          {existingCategories.map(cat => (
                            <option key={cat} value={cat}>{cat}</option>
                          ))}
                          <option value="__new__">+ New Category...</option>
                        </select>
                      </div>
                    )}
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[11px] font-bold text-[var(--color-ink-secondary)] uppercase tracking-wider">
                    Tagline
                  </label>
                  <input
                    type="text"
                    value={tagline}
                    onChange={e => setTagline(e.target.value)}
                    placeholder="e.g. High-tech ecology and warm brass aesthetics."
                    className="w-full bg-[var(--color-surface-muted)] border border-[var(--color-border-strong)] rounded-xl px-3 py-2 text-[var(--color-ink)] placeholder-[var(--color-ink-muted)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--color-accent)]"
                  />
                </div>

                {/* Personality Archetype */}
                <div className="space-y-1.5">
                  <label className="text-[11px] font-bold text-[var(--color-ink-secondary)] uppercase tracking-wider flex items-center gap-1.5">
                    <Layers className="w-3.5 h-3.5 text-[var(--color-accent-ink)]" />
                    <span>Structural Personality Archetype</span>
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {ARCHETYPE_VARIANTS.map(arch => (
                      <button
                        type="button"
                        key={arch.id}
                        onClick={() => setVariant(arch.id)}
                        className={`p-2 rounded-xl text-left border transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--color-accent)] ${
                          variant === arch.id
                            ? 'bg-[var(--color-accent-soft)] border-[var(--color-accent)] text-[var(--color-ink)] shadow-sm'
                            : 'bg-[var(--color-surface-muted)] border-[var(--color-border)] text-[var(--color-ink-secondary)] hover:text-[var(--color-ink)]'
                        }`}
                      >
                        <div className="font-bold text-xs text-[var(--color-ink)]">{arch.label}</div>
                        <div className="text-[10px] text-[var(--color-ink-muted)] truncate">{arch.desc}</div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Default Palette & Font Pair */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-[var(--color-ink-secondary)] uppercase tracking-wider flex items-center gap-1.5">
                      <Palette className="w-3.5 h-3.5 text-[var(--color-accent-ink)]" />
                      <span>Default Color Palette</span>
                    </label>
                    <select
                      value={paletteId}
                      onChange={e => setPaletteId(e.target.value)}
                      className="w-full bg-[var(--color-surface-muted)] border border-[var(--color-border-strong)] rounded-xl px-3 py-2 text-[var(--color-ink)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--color-accent)]"
                    >
                      {PALETTES.map(p => (
                        <option key={p.id} value={p.id}>{p.name}</option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-[var(--color-ink-secondary)] uppercase tracking-wider flex items-center gap-1.5">
                      <Type className="w-3.5 h-3.5 text-[var(--color-accent-ink)]" />
                      <span>Default Font Pair</span>
                    </label>
                    <select
                      value={fontId}
                      onChange={e => setFontId(e.target.value)}
                      className="w-full bg-[var(--color-surface-muted)] border border-[var(--color-border-strong)] rounded-xl px-3 py-2 text-[var(--color-ink)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--color-accent)]"
                    >
                      {FONT_PAIRS.map(f => (
                        <option key={f.id} value={f.id}>{f.name}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Geometry Quick Controls */}
                <div className="p-3.5 rounded-2xl bg-[var(--color-surface-muted)] border border-[var(--color-border)] space-y-3">
                  <div className="text-[11px] font-bold text-[var(--color-ink-secondary)] uppercase tracking-wider flex items-center justify-between">
                    <span className="flex items-center gap-1.5">
                      <Maximize2 className="w-3.5 h-3.5 text-[var(--color-accent-ink)]" />
                      <span>Default Geometry & Surface</span>
                    </span>
                    <span className="font-mono text-[10px] text-[var(--color-ink-muted)]">Radius: {radius}px · Gap: {gap}px</span>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                    <div>
                      <div className="text-[10px] text-[var(--color-ink-muted)] pb-1">Radius ({radius}px)</div>
                      <input
                        type="range"
                        aria-label="Border radius"
                        min={0}
                        max={36}
                        step={2}
                        value={radius}
                        onChange={e => setRadius(parseInt(e.target.value, 10))}
                        className="w-full accent-[var(--color-accent)] h-1 bg-[var(--color-border)] rounded"
                      />
                    </div>

                    <div>
                      <div className="text-[10px] text-[var(--color-ink-muted)] pb-1">Gap ({gap}px)</div>
                      <input
                        type="range"
                        aria-label="Grid gap"
                        min={8}
                        max={32}
                        step={2}
                        value={gap}
                        onChange={e => setGap(parseInt(e.target.value, 10))}
                        className="w-full accent-[var(--color-accent)] h-1 bg-[var(--color-border)] rounded"
                      />
                    </div>

                    <div>
                      <div className="text-[10px] text-[var(--color-ink-muted)] pb-1">Border ({borderWidth}px)</div>
                      <input
                        type="range"
                        aria-label="Border width"
                        min={0}
                        max={3}
                        value={borderWidth}
                        onChange={e => setBorderWidth(parseInt(e.target.value, 10))}
                        className="w-full accent-[var(--color-accent)] h-1 bg-[var(--color-border)] rounded"
                      />
                    </div>

                    <div>
                      <div className="text-[10px] text-[var(--color-ink-muted)] pb-1">Blur ({blur}px)</div>
                      <input
                        type="range"
                        aria-label="Backdrop blur"
                        min={0}
                        max={24}
                        step={2}
                        value={blur}
                        onChange={e => setBlur(parseInt(e.target.value, 10))}
                        className="w-full accent-[var(--color-accent)] h-1 bg-[var(--color-border)] rounded"
                      />
                    </div>

                    <div>
                      <div className="text-[10px] text-[var(--color-ink-muted)] pb-1">Shadow</div>
                      <select
                        aria-label="Shadow preset"
                        value={shadow}
                        onChange={e => setShadow(e.target.value as any)}
                        className="w-full bg-[var(--color-surface)] border border-[var(--color-border-strong)] rounded-lg px-2 py-1 text-xs text-[var(--color-ink)]"
                      >
                        <option value="none">None</option>
                        <option value="soft">Soft</option>
                        <option value="hard">Hard</option>
                        <option value="glow">Glow</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* Rules & Best For */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-[var(--color-ink-secondary)] uppercase tracking-wider">
                      Signature Rules (1 per line)
                    </label>
                    <textarea
                      rows={2}
                      value={rules}
                      onChange={e => setRules(e.target.value)}
                      placeholder="High whitespace&#10;Consistent borders"
                      className="w-full bg-[var(--color-surface-muted)] border border-[var(--color-border-strong)] rounded-xl p-2 text-[var(--color-ink)] placeholder-[var(--color-ink-muted)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--color-accent)] font-mono text-[11px]"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-[var(--color-ink-secondary)] uppercase tracking-wider">
                      Best For (comma-separated)
                    </label>
                    <textarea
                      rows={2}
                      value={bestFor}
                      onChange={e => setBestFor(e.target.value)}
                      placeholder="SaaS, Portfolios, Studios"
                      className="w-full bg-[var(--color-surface-muted)] border border-[var(--color-border-strong)] rounded-xl p-2 text-[var(--color-ink)] placeholder-[var(--color-ink-muted)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--color-accent)] font-mono text-[11px]"
                    />
                  </div>
                </div>

                {/* Optional Custom CSS */}
                <div className="space-y-1">
                  <label className="text-[11px] font-bold text-[var(--color-ink-secondary)] uppercase tracking-wider flex items-center justify-between">
                    <span>Optional Custom CSS Rules</span>
                    <span className="text-[10px] font-normal text-[var(--color-ink-muted)]">Power user override</span>
                  </label>
                  <textarea
                    rows={2}
                    value={customCss}
                    onChange={e => setCustomCss(e.target.value)}
                    placeholder="[data-style='...'] .card { border-style: dashed; }"
                    className="w-full bg-[var(--color-surface-muted)] border border-[var(--color-border-strong)] rounded-xl p-2 text-[var(--color-ink)] placeholder-[var(--color-ink-muted)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--color-accent)] font-mono text-[11px]"
                  />
                </div>

                {visualError && (
                  <div className="p-2.5 rounded-xl bg-rose-500/15 border border-rose-500/30 text-xs text-[var(--color-danger)]">
                    {visualError}
                  </div>
                )}

                {/* Submit Buttons */}
                <div className="pt-2 flex items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={onClose}
                    className="min-h-[44px] px-4 py-2 rounded-xl bg-[var(--color-surface-muted)] hover:bg-[var(--color-border)]/60 border border-[var(--color-border)] text-[var(--color-ink)] transition-colors font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--color-accent)]"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="min-h-[44px] px-6 py-2 rounded-xl bg-[var(--color-accent)] hover:bg-[var(--color-accent-hover)] text-white font-bold transition-colors shadow-md flex items-center gap-1.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--color-accent)]"
                  >
                    <Check className="w-4 h-4" />
                    <span>Create & Save Design</span>
                  </button>
                </div>
              </form>

              {/* Right Column: Live Mini Preview (5 cols) */}
              <div className="lg:col-span-5 flex flex-col items-center">
                <div className="w-full text-center pb-2 text-[11px] font-mono text-[var(--color-ink-muted)] uppercase tracking-wider">
                  Live Real-Time Preview
                </div>
                <div className="w-full h-[460px] rounded-2xl overflow-hidden border border-[var(--color-border-strong)] shadow-xl relative bg-[var(--color-surface-muted)]">
                  <ThemeScope
                    theme={previewTheme}
                    styleOverride={previewStyleDef}
                    className="w-full h-full flex flex-col justify-between overflow-hidden bg-[var(--bg)] border border-[var(--border)]"
                  >
                    <div className="p-4 z-20 space-y-1">
                      <span className="text-[9px] font-mono uppercase tracking-widest text-[var(--accent)] font-bold">
                        {previewStyleDef.category}
                      </span>
                      <h4 className="text-2xl font-black text-[var(--text)] tracking-[var(--tracking)] leading-tight">
                        {previewStyleDef.name}
                      </h4>
                      <p className="text-[11px] text-[var(--muted)] line-clamp-1">
                        {previewStyleDef.tagline}
                      </p>
                    </div>

                    <div className="flex-1 mx-4 mb-4 rounded-[var(--radius)] overflow-hidden border border-[var(--border)] bg-[var(--surface)] shadow-[var(--shadow)] relative z-10">
                      <Specimen compact={true} />
                    </div>
                  </ThemeScope>
                </div>
              </div>
            </div>
          ) : (
            /* JSON Import / Export Tab */
            <div className="space-y-4 max-w-3xl mx-auto py-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h4 className="font-bold text-sm text-[var(--color-ink)]">Paste or Upload StyleDef JSON</h4>
                  <p className="text-xs text-[var(--color-ink-secondary)]">Import single design or array of designs</p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={loadExampleTemplate}
                    className="px-3 py-1.5 rounded-xl bg-[var(--color-surface-muted)] hover:bg-[var(--color-border)]/60 text-[var(--color-ink)] text-xs font-semibold border border-[var(--color-border)] transition-all"
                  >
                    Load Sample Template
                  </button>
                  <button
                    type="button"
                    onClick={handleExportAll}
                    className="min-h-[44px] flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[var(--color-accent-soft)] text-[var(--color-accent-ink)] border border-[var(--color-accent)]/30 text-xs font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--color-accent)]"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Export All Designs</span>
                  </button>
                </div>
              </div>

              <textarea
                rows={12}
                value={jsonInput}
                onChange={e => setJsonInput(e.target.value)}
                placeholder='{\n  "name": "My Style",\n  "category": "Futuristic",\n  "tagline": "...",\n  "defaults": {\n    "paletteId": "bento-midnight",\n    "fontId": "inter-modern",\n    "geometry": { "radius": 16, "gap": 16, "borderWidth": 1, "shadow": "soft", "blur": 0 }\n  }\n}'
                className="w-full bg-[var(--color-surface-muted)] border border-[var(--color-border-strong)] rounded-2xl p-4 font-mono text-xs text-[var(--color-ink)] placeholder-[var(--color-ink-muted)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--color-accent)]"
              />

              {jsonMessage && (
                <div className={`p-3 rounded-xl text-xs font-mono ${
                  jsonMessage.type === 'success' ? 'bg-emerald-500/15 text-[var(--color-success)] border border-emerald-500/30' : 'bg-rose-500/15 text-[var(--color-danger)] border border-rose-500/30'
                }`}>
                  {jsonMessage.text}
                </div>
              )}

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="min-h-[44px] px-4 py-2 rounded-xl bg-[var(--color-surface-muted)] hover:bg-[var(--color-border)]/60 border border-[var(--color-border)] text-[var(--color-ink)] text-xs font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--color-accent)]"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={handleImportJson}
                  className="min-h-[44px] flex items-center gap-1.5 px-6 py-2 rounded-xl bg-[var(--color-accent)] hover:bg-[var(--color-accent-hover)] text-white text-xs font-bold transition-colors shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--color-accent)]"
                >
                  <Upload className="w-3.5 h-3.5" />
                  <span>Import Design(s)</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
};
