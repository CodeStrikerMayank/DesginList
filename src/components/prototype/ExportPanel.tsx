import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Theme } from '@/types';
import { 
  copyToClipboard,
  exportCssVariables, 
  exportTailwindConfig, 
  exportJsonTheme, 
  exportShareUrl 
} from '@/theme/exporters';
import { generateAiPrompt } from '@/theme/promptGen';
import { assemblePrompt } from '@/theme/assemblePrompt';
import { getBlueprintById } from '@/data/blueprints';
import { buildMotionProfileCss } from '@/data/motionPlaybook';
import { useStore } from '@/state/store';
import confetti from 'canvas-confetti';
import { 
  X, 
  Copy, 
  Check, 
  Download, 
  Code, 
  Share2, 
  FileJson, 
  Sparkles,
  Palette
} from 'lucide-react';

interface ExportPanelProps {
  isOpen: boolean;
  onClose: () => void;
  theme: Theme;
}

export const ExportPanel: React.FC<ExportPanelProps> = ({
  isOpen,
  onClose,
  theme,
}) => {
  const { blueprintId, motionProfile, modularBento } = useStore();
  const [activeTab, setActiveTab] = useState<'css' | 'tailwind' | 'json' | 'prompt' | 'share'>('css');
  const [copied, setCopied] = useState(false);

  // Blueprint inputs
  const [project, setProject] = useState('');
  const [audience, setAudience] = useState('');
  const [approvedContent, setApprovedContent] = useState('');
  const [brandRules, setBrandRules] = useState('');
  const [hasReferenceImage, setHasReferenceImage] = useState(false);
  const [selectedUpgrades, setSelectedUpgrades] = useState<string[]>([
    'Customize & swap colors/typography freely',
    'Upgrade Bento spans & add interactive modules',
  ]);
  const [customUpgradeNotes, setCustomUpgradeNotes] = useState('');

  const currentBlueprint = blueprintId ? getBlueprintById(blueprintId) : null;

  const baseCssCode = exportCssVariables(theme);
  const cssCode = `${baseCssCode}\n\n${buildMotionProfileCss(motionProfile)}`;
  const tailwindCode = exportTailwindConfig(theme);
  const jsonCode = exportJsonTheme(theme);

  const motionSpecLines = `\nMotion & Interaction Roles (Modular):\n- Cards: ${motionProfile.cardHover}\n- Buttons & Clicks: ${motionProfile.buttonClick}\n- Section Entrance: ${motionProfile.entrance}\n- Ambient Canvas: ${motionProfile.background}\n- View Switch: ${motionProfile.transition}\n- Respect @media (prefers-reduced-motion: reduce).`;

  const combinedUpgrades = [
    ...selectedUpgrades,
    ...(currentBlueprint?.id === 'bento-features'
      ? [`Bento layout configured at ${modularBento.columns} columns (${modularBento.upgrades.join(', ') || 'base cards'})`]
      : []),
  ];

  const basePrompt = currentBlueprint
    ? assemblePrompt(
        currentBlueprint,
        theme,
        {
          PROJECT: project,
          AUDIENCE: audience,
          APPROVED_CONTENT: approvedContent,
          BRAND_RULES: brandRules,
        },
        {
          reference: hasReferenceImage,
          upgrades: combinedUpgrades,
          customInstructions: customUpgradeNotes,
        }
      )
    : generateAiPrompt(theme, 'landing page and dashboard', {
        upgrades: combinedUpgrades,
        customInstructions: customUpgradeNotes,
      });
  const promptCode = `${basePrompt}\n${motionSpecLines}`;

  const shareUrl = exportShareUrl(theme, blueprintId, modularBento);

  const triggerConfetti = () => {
    if (theme.motion !== 'none') {
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.7 },
        colors: [theme.geometry.shadow === 'none' ? '#ffffff' : '#6366f1', '#a855f7', '#38bdf8'],
        disableForReducedMotion: true,
      });
    }
  };

  const handleCopy = async (text: string) => {
    if (await copyToClipboard(text)) {
      setCopied(true);
      triggerConfetti();
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleDownloadJson = () => {
    const blob = new Blob([jsonCode], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `stylelab-theme-${theme.styleId}.json`;
    a.click();
    URL.revokeObjectURL(url);
    triggerConfetti();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-0"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            transition={{ type: 'spring', damping: 28, stiffness: 300 }}
            className="relative w-full max-w-2xl bg-[#12141c] border border-white/15 rounded-2xl sm:rounded-3xl shadow-2xl z-10 overflow-hidden text-white flex flex-col max-h-[88vh] sm:max-h-[85vh]"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-3.5 sm:p-5 border-b border-white/10">
              <div className="flex items-center gap-2">
                <Code className="w-4 h-4 sm:w-5 sm:h-5 text-white/75 shrink-0" />
                <h3 className="text-sm sm:text-base font-bold truncate">Export Theme Specs &amp; Code</h3>
              </div>
              <button
                onClick={onClose}
                className="p-1.5 rounded-full hover:bg-white/10 text-white/60 hover:text-white transition-colors shrink-0"
                aria-label="Close export dialog"
              >
                <X className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>
            </div>

            {/* Tab Navigation */}
            <div className="flex items-center gap-1 sm:gap-1.5 px-3 sm:px-5 pt-2.5 sm:pt-3 overflow-x-auto border-b border-white/10 text-xs scrollbar-none">
              {[
                { id: 'css', label: 'CSS', fullLabel: 'CSS Variables', icon: Code },
                { id: 'tailwind', label: 'Tailwind', fullLabel: 'Tailwind Config', icon: Palette },
                { id: 'json', label: 'JSON', fullLabel: 'Theme JSON', icon: FileJson },
                { id: 'prompt', label: 'AI Prompt', fullLabel: 'AI Prompt', icon: Sparkles },
                { id: 'share', label: 'Share', fullLabel: 'Share Link', icon: Share2 },
              ].map(({ id, label, fullLabel, icon: Icon }) => (
                <button
                  key={id}
                  onClick={() => setActiveTab(id as any)}
                  className={`shrink-0 flex items-center gap-1.5 px-2.5 sm:px-3 py-2 border-b-2 font-medium transition-colors whitespace-nowrap ${
                    activeTab === id
                      ? 'border-white text-white font-bold'
                      : 'border-transparent text-white/50 hover:text-white/80'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span className="sm:hidden">{label}</span>
                  <span className="hidden sm:inline">{fullLabel}</span>
                </button>
              ))}
            </div>

            {/* Content Body */}
            <div className="p-3.5 sm:p-5 flex-1 overflow-y-auto space-y-4">
              {activeTab === 'css' && (
                <div className="space-y-3">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 text-xs text-white/60">
                    <span className="break-words">Pure CSS Custom Properties (zero framework dependency)</span>
                    <button
                      onClick={() => handleCopy(cssCode)}
                      className="btn-primary py-1.5 px-3.5 text-xs w-full sm:w-auto justify-center shrink-0"
                    >
                      {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copied ? 'Copied!' : 'Copy CSS'}</span>
                    </button>
                  </div>
                  <pre className="p-3 sm:p-4 rounded-xl bg-black/60 border border-white/10 text-xs font-mono text-emerald-400 overflow-x-auto max-h-64 sm:max-h-72">
                    {cssCode}
                  </pre>
                </div>
              )}

              {activeTab === 'tailwind' && (
                <div className="space-y-3">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 text-xs text-white/60">
                    <span className="break-words">tailwind.config.js extend tokens snippet</span>
                    <button
                      onClick={() => handleCopy(tailwindCode)}
                      className="btn-primary py-1.5 px-3.5 text-xs w-full sm:w-auto justify-center shrink-0"
                    >
                      {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copied ? 'Copied!' : 'Copy Tailwind'}</span>
                    </button>
                  </div>
                  <pre className="p-3 sm:p-4 rounded-xl bg-black/60 border border-white/10 text-xs font-mono text-white/85 overflow-x-auto max-h-64 sm:max-h-72">
                    {tailwindCode}
                  </pre>
                </div>
              )}

              {activeTab === 'json' && (
                <div className="space-y-3">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 text-xs text-white/60">
                    <span className="break-words">Comprehensive JSON theme representation</span>
                    <div className="flex items-center gap-2 w-full sm:w-auto">
                      <button
                        onClick={handleDownloadJson}
                        className="btn-secondary py-1.5 px-3 text-xs flex-1 sm:flex-initial justify-center shrink-0"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>Download</span>
                      </button>
                      <button
                        onClick={() => handleCopy(jsonCode)}
                        className="btn-primary py-1.5 px-3.5 text-xs flex-1 sm:flex-initial justify-center shrink-0"
                      >
                        {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                        <span>{copied ? 'Copied!' : 'Copy JSON'}</span>
                      </button>
                    </div>
                  </div>
                  <pre className="p-3 sm:p-4 rounded-xl bg-black/60 border border-white/10 text-xs font-mono text-amber-300 overflow-x-auto max-h-64 sm:max-h-72">
                    {jsonCode}
                  </pre>
                </div>
              )}

              {activeTab === 'prompt' && (
                <div className="space-y-3.5">
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2.5 text-xs text-white/60">
                    <div className="min-w-0 flex-1">
                      <span className="font-bold text-white text-xs sm:text-sm block break-words">
                        {currentBlueprint ? `Ready-to-Paste Blueprint Build Prompt: ${currentBlueprint.name}` : 'Theme Spec AI Prompt'}
                      </span>
                      <div className="text-[11px] text-white/50 pt-0.5">Paste directly into Claude, Cursor, v0, ChatGPT, or Antigravity</div>
                    </div>
                    <button
                      onClick={() => handleCopy(promptCode)}
                      className="btn-primary py-2 px-4 text-xs font-bold shadow-md w-full sm:w-auto justify-center shrink-0 active:scale-95 transition-all"
                    >
                      {copied ? <Check className="w-3.5 h-3.5 text-emerald-300" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copied ? 'Copied Prompt!' : 'Copy Build Prompt'}</span>
                    </button>
                  </div>

                  {/* Modular Upgrades Builder (Always available — Remix & Extend Freely) */}
                  <div className="p-3 sm:p-3.5 rounded-xl bg-white/5 border border-white/10 space-y-2.5">
                    <span className="font-bold font-mono text-[10px] sm:text-[11px] text-white/75 uppercase tracking-wider block">
                      Modular Remix &amp; Upgrade Freedom (Non-Compulsory)
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {[
                        'Customize & swap colors/typography freely',
                        'Upgrade Bento spans & add interactive modules',
                        'Add ⌘K Command Palette & quick filters',
                        'Include buffering skeletons & streaming states',
                      ].map(upg => {
                        const active = selectedUpgrades.includes(upg);
                        return (
                          <button
                            key={upg}
                            type="button"
                            onClick={() =>
                              setSelectedUpgrades(prev =>
                                prev.includes(upg) ? prev.filter(x => x !== upg) : [...prev, upg]
                              )
                            }
                            className={`px-2.5 py-1 rounded-full text-[11px] border transition-colors ${
                              active
                                ? 'bg-white text-black border-white font-semibold'
                                : 'bg-black/40 text-white/65 border-white/10 hover:text-white'
                            }`}
                          >
                            {active ? '✓ ' : '+ '}
                            {upg}
                          </button>
                        );
                      })}
                    </div>
                    <input
                      type="text"
                      value={customUpgradeNotes}
                      onChange={e => setCustomUpgradeNotes(e.target.value)}
                      placeholder="Custom upgrade notes (e.g. Swap Bento into 5-col layout with dark OLED accent)..."
                      className="w-full px-2.5 py-1.5 rounded-lg bg-black/50 border border-white/10 text-white placeholder-white/30 text-xs focus:outline-none focus:ring-1 focus:ring-white/30"
                    />
                  </div>

                  {/* Blueprint Inputs (Placeholders) */}
                  {currentBlueprint && (
                    <div className="p-3 sm:p-3.5 rounded-xl bg-white/5 border border-white/10 space-y-3">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                        <span className="font-bold font-mono text-[10px] sm:text-[11px] text-white/75 uppercase tracking-wider">
                          Prompt Variables (Optional)
                        </span>
                        <label className="flex items-center gap-2 cursor-pointer select-none">
                          <input
                            type="checkbox"
                            checked={hasReferenceImage}
                            onChange={e => setHasReferenceImage(e.target.checked)}
                            className="rounded accent-white"
                          />
                          <span className="text-[11px] text-white/70">I have a reference image (Adds Blocks C &amp; E)</span>
                        </label>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                        <div>
                          <label className="text-[10px] font-mono text-white/50 block pb-0.5">[PROJECT] Name</label>
                          <input
                            type="text"
                            value={project}
                            onChange={e => setProject(e.target.value)}
                            placeholder="e.g. Acme Cloud Console"
                            className="w-full px-2.5 py-1.5 rounded-lg bg-black/50 border border-white/10 text-white placeholder-white/30 text-xs focus:outline-none focus:ring-1 focus:ring-white/30"
                          />
                        </div>
                        <div>
                          <label className="text-[10px] font-mono text-white/50 block pb-0.5">[AUDIENCE] User Group</label>
                          <input
                            type="text"
                            value={audience}
                            onChange={e => setAudience(e.target.value)}
                            placeholder="e.g. Site reliability engineers"
                            className="w-full px-2.5 py-1.5 rounded-lg bg-black/50 border border-white/10 text-white placeholder-white/30 text-xs focus:outline-none focus:ring-1 focus:ring-white/30"
                          />
                        </div>
                        <div>
                          <label className="text-[10px] font-mono text-white/50 block pb-0.5">[APPROVED_CONTENT] Source</label>
                          <input
                            type="text"
                            value={approvedContent}
                            onChange={e => setApprovedContent(e.target.value)}
                            placeholder="e.g. docs/approved-metrics.json"
                            className="w-full px-2.5 py-1.5 rounded-lg bg-black/50 border border-white/10 text-white placeholder-white/30 text-xs focus:outline-none focus:ring-1 focus:ring-white/30"
                          />
                        </div>
                        <div>
                          <label className="text-[10px] font-mono text-white/50 block pb-0.5">[BRAND_RULES] Source</label>
                          <input
                            type="text"
                            value={brandRules}
                            onChange={e => setBrandRules(e.target.value)}
                            placeholder="e.g. Acme Design System v4 tokens"
                            className="w-full px-2.5 py-1.5 rounded-lg bg-black/50 border border-white/10 text-white placeholder-white/30 text-xs focus:outline-none focus:ring-1 focus:ring-white/30"
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  <pre className="p-3 sm:p-4 rounded-xl bg-black/70 border border-white/10 text-[11px] sm:text-xs text-white/85 leading-relaxed font-mono whitespace-pre-wrap break-words max-h-64 sm:max-h-80 overflow-y-auto overflow-x-hidden">
                    {promptCode}
                  </pre>

                  {/* Quick Bottom Copy button for mobile convenience */}
                  <button
                    onClick={() => handleCopy(promptCode)}
                    className="sm:hidden btn-primary py-2 px-4 text-xs font-bold w-full justify-center shadow-md active:scale-95 transition-all"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-emerald-300" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copied ? 'Copied Prompt!' : 'Copy Full AI Prompt'}</span>
                  </button>
                </div>
              )}

              {activeTab === 'share' && (
                <div className="space-y-3">
                  <span className="text-xs text-white/60 block break-words">
                    Instant shareable URL encoded with your exact design combination:
                  </span>
                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
                    <input
                      type="text"
                      readOnly
                      value={shareUrl}
                      className="flex-1 min-w-0 px-3.5 py-2 rounded-xl bg-black/60 border border-white/10 text-xs font-mono text-white/90 focus:outline-none truncate"
                    />
                    <button
                      onClick={() => handleCopy(shareUrl)}
                      className="btn-primary py-2 px-4 text-xs font-semibold justify-center shrink-0"
                    >
                      {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copied ? 'Copied!' : 'Copy URL'}</span>
                    </button>
                  </div>
                  <p className="text-[11px] text-white/40">
                    Anyone opening this URL will instantly hydrate this exact combo with zero server dependency.
                  </p>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

