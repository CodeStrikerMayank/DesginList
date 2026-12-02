import React, { useState } from 'react';
import {
  Copy,
  Check,
  Download,
  ArrowLeft,
  Bot,
  ChevronDown,
  ChevronUp,
  Share2,
} from 'lucide-react';
import { useStore } from '@/state/store';
import {
  exportCssVariables,
  exportTailwindConfig,
  exportJsonTheme,
  exportShareUrl,
  copyToClipboard,
} from '@/theme/exporters';
import { generateAiPrompt } from '@/theme/promptGen';
import { getBlueprintById } from '@/data/blueprints';
import { assemblePrompt } from '@/theme/assemblePrompt';
import { buildMotionProfileCss } from '@/data/motionPlaybook';
import { getResolvedTheme } from '@/theme/applyTheme';
import { PrimaryButton, SecondaryButton, Panel, StudioBadge } from '@/components/ui';

interface ExportStageProps {
  onOpenIntegrations: () => void;
}

type ExportFormat = 'css' | 'tailwind' | 'json' | 'prompt' | 'share';

const FORMAT_INFO: Record<ExportFormat, { title: string; description: string }> = {
  css: {
    title: 'CSS Custom Properties',
    description: 'Drop-in :root variables plus your active motion role rules.',
  },
  tailwind: {
    title: 'Tailwind Configuration',
    description: 'Theme extend block mapping colors, fonts, and border radius.',
  },
  json: {
    title: 'Design Tokens JSON',
    description: 'Portable structured theme object compatible with StyleLab import.',
  },
  prompt: {
    title: 'AI Build Prompt',
    description: 'Structured implementation brief referencing your active tokens and blueprint.',
  },
  share: {
    title: 'Shareable Studio URL',
    description: 'Deep link encoding your current style, palette, font, geometry, and blueprint.',
  },
};

export const ExportStage: React.FC<ExportStageProps> = ({ onOpenIntegrations }) => {
  const { theme, blueprintId, motionProfile, modularBento, setStage } = useStore();
  const resolved = getResolvedTheme(theme);

  const [format, setFormat] = useState<ExportFormat>('css');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [showPromptOptions, setShowPromptOptions] = useState(false);
  const [project, setProject] = useState('');
  const [audience, setAudience] = useState('');
  const [brandRules, setBrandRules] = useState('');
  const [customNotes, setCustomNotes] = useState('');

  const currentBlueprint = blueprintId ? getBlueprintById(blueprintId) : null;

  const cssCode = `${exportCssVariables(theme)}\n\n${buildMotionProfileCss(motionProfile)}`;
  const tailwindCode = exportTailwindConfig(theme);
  const jsonCode = exportJsonTheme(theme);
  const shareUrl = exportShareUrl(theme, blueprintId, modularBento);

  const motionSpecLines = `\nMotion & Interaction Roles (Modular):\n- Cards: ${motionProfile.cardHover}\n- Buttons & Clicks: ${motionProfile.buttonClick}\n- Section Entrance: ${motionProfile.entrance}\n- Ambient Canvas: ${motionProfile.background}\n- View Switch: ${motionProfile.transition}\n- Respect @media (prefers-reduced-motion: reduce).`;

  const basePrompt = currentBlueprint
    ? assemblePrompt(
        currentBlueprint,
        theme,
        {
          PROJECT: project,
          AUDIENCE: audience,
          APPROVED_CONTENT: '',
          BRAND_RULES: brandRules,
        },
        {
          upgrades:
            currentBlueprint.id === 'bento-features'
              ? [
                  `Bento layout configured at ${modularBento.columns} columns (${
                    modularBento.upgrades.join(', ') || 'base cards'
                  })`,
                ]
              : [],
          customInstructions: customNotes,
        }
      )
    : generateAiPrompt(theme, 'landing page and dashboard', {
        customInstructions: customNotes,
      });
  const promptCode = `${basePrompt}\n${motionSpecLines}`;

  const activeOutput =
    format === 'css'
      ? cssCode
      : format === 'tailwind'
      ? tailwindCode
      : format === 'json'
      ? jsonCode
      : format === 'prompt'
      ? promptCode
      : shareUrl;

  const handleCopy = async () => {
    if (await copyToClipboard(activeOutput)) {
      setCopiedKey(format);
      window.setTimeout(() => setCopiedKey(null), 2000);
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
  };

  return (
    <div className="w-full min-w-0 max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-10 py-8 space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[var(--color-border)]">
        <div className="flex items-center gap-3">
          <SecondaryButton size="sm" onClick={() => setStage('mix')}>
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Studio</span>
          </SecondaryButton>
          <div>
            <h1 className="font-heading text-2xl sm:text-3xl font-semibold text-[var(--color-ink)]">
              Export Design
            </h1>
            <p className="text-xs sm:text-sm text-[var(--color-ink-secondary)]">
              {resolved.style.name} · {resolved.palette.name} · {resolved.font.name}
            </p>
          </div>
        </div>

        <SecondaryButton size="sm" onClick={onOpenIntegrations}>
          <Bot className="w-4 h-4" />
          <span>MCP &amp; AI Integrations</span>
        </SecondaryButton>
      </div>

      {/* Format Tabs + Output */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-4 space-y-2">
          <Panel className="p-2 space-y-1">
            {(['css', 'tailwind', 'json', 'prompt', 'share'] as ExportFormat[]).map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => setFormat(key)}
                className={`w-full min-h-[44px] px-3 py-2.5 rounded-[10px] text-left cursor-pointer transition-colors ${
                  format === key
                    ? 'bg-[var(--color-accent-soft)] text-[var(--color-accent-ink)] font-semibold'
                    : 'text-[var(--color-ink)] hover:bg-[var(--color-surface-muted)]'
                }`}
              >
                <div className="text-sm">{FORMAT_INFO[key].title}</div>
                <div className="text-xs text-[var(--color-ink-secondary)] font-normal mt-0.5">
                  {FORMAT_INFO[key].description}
                </div>
              </button>
            ))}
          </Panel>

          <Panel muted className="p-4 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-[var(--color-ink)]">Active Tokens</span>
              <StudioBadge>{theme.geometry.radius}px radius</StudioBadge>
            </div>
            <div className="flex gap-1.5 pt-1">
              {[
                resolved.palette.bg,
                resolved.palette.surface,
                resolved.palette.text,
                resolved.palette.accent,
                resolved.palette.accent2,
              ].map((hex, i) => (
                <span
                  key={i}
                  title={hex}
                  className="h-5 flex-1 rounded-[5px] border border-[var(--color-border-strong)]"
                  style={{ backgroundColor: hex }}
                />
              ))}
            </div>
          </Panel>
        </div>

        <div className="lg:col-span-8 space-y-4">
          <Panel className="overflow-hidden">
            <div className="px-4 py-3 border-b border-[var(--color-border)] bg-[var(--color-surface-muted)] flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="font-heading text-sm font-semibold text-[var(--color-ink)]">
                  {FORMAT_INFO[format].title}
                </h2>
              </div>

              <div className="flex items-center gap-2">
                {format === 'json' && (
                  <SecondaryButton size="sm" onClick={handleDownloadJson}>
                    <Download className="w-3.5 h-3.5" />
                    <span>Download .json</span>
                  </SecondaryButton>
                )}
                <PrimaryButton size="sm" onClick={handleCopy}>
                  {copiedKey === format ? (
                    <Check className="w-3.5 h-3.5" />
                  ) : format === 'share' ? (
                    <Share2 className="w-3.5 h-3.5" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                  <span>{copiedKey === format ? 'Copied' : 'Copy output'}</span>
                </PrimaryButton>
              </div>
            </div>

            {format === 'prompt' && (
              <div className="border-b border-[var(--color-border)] px-4 py-2.5 bg-[var(--color-surface)]">
                <button
                  type="button"
                  onClick={() => setShowPromptOptions((v) => !v)}
                  className="w-full min-h-[36px] flex items-center justify-between text-xs font-medium text-[var(--color-ink-secondary)] hover:text-[var(--color-ink)] cursor-pointer"
                >
                  <span>Optional prompt context (project name, audience, brand notes)</span>
                  {showPromptOptions ? (
                    <ChevronUp className="w-4 h-4" />
                  ) : (
                    <ChevronDown className="w-4 h-4" />
                  )}
                </button>
                {showPromptOptions && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-3 pb-2 text-xs">
                    <label className="space-y-1">
                      <span className="text-[var(--color-ink-secondary)]">Project name</span>
                      <input
                        type="text"
                        value={project}
                        onChange={(e) => setProject(e.target.value)}
                        placeholder="e.g. Acme Studio"
                        className="w-full min-h-[38px] rounded-[8px] bg-[var(--color-surface-muted)] border border-[var(--color-border-strong)] px-3 py-1.5 text-[var(--color-ink)]"
                      />
                    </label>
                    <label className="space-y-1">
                      <span className="text-[var(--color-ink-secondary)]">Target audience</span>
                      <input
                        type="text"
                        value={audience}
                        onChange={(e) => setAudience(e.target.value)}
                        placeholder="e.g. Product designers"
                        className="w-full min-h-[38px] rounded-[8px] bg-[var(--color-surface-muted)] border border-[var(--color-border-strong)] px-3 py-1.5 text-[var(--color-ink)]"
                      />
                    </label>
                    <label className="space-y-1 sm:col-span-2">
                      <span className="text-[var(--color-ink-secondary)]">Brand notes</span>
                      <input
                        type="text"
                        value={brandRules}
                        onChange={(e) => setBrandRules(e.target.value)}
                        placeholder="Optional brand constraints"
                        className="w-full min-h-[38px] rounded-[8px] bg-[var(--color-surface-muted)] border border-[var(--color-border-strong)] px-3 py-1.5 text-[var(--color-ink)]"
                      />
                    </label>
                    <label className="space-y-1 sm:col-span-2">
                      <span className="text-[var(--color-ink-secondary)]">Custom instructions</span>
                      <input
                        type="text"
                        value={customNotes}
                        onChange={(e) => setCustomNotes(e.target.value)}
                        placeholder="Additional implementation notes"
                        className="w-full min-h-[38px] rounded-[8px] bg-[var(--color-surface-muted)] border border-[var(--color-border-strong)] px-3 py-1.5 text-[var(--color-ink)]"
                      />
                    </label>
                  </div>
                )}
              </div>
            )}

            <pre className="p-4 sm:p-5 text-xs font-mono text-[var(--color-ink)] bg-[var(--color-surface)] overflow-x-auto max-h-[540px] whitespace-pre-wrap leading-relaxed">
              {activeOutput}
            </pre>
          </Panel>
        </div>
      </div>
    </div>
  );
};
