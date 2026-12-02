import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useStore } from '@/state/store';
import { getResolvedTheme } from '@/theme/applyTheme';
import { DEFAULT_STUDIO_BASE_URL } from '../../core/compose';
import { copyToClipboard } from '@/theme/exporters';
import { MOTION_EFFECTS } from '@/data/motionPlaybook';
import { Bot, Check, Copy, ExternalLink, Sparkles, Terminal, X, Globe } from 'lucide-react';

interface AiAccessModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AiAccessModal: React.FC<AiAccessModalProps> = ({ isOpen, onClose }) => {
  const { theme, motionProfile } = useStore();
  const { style, palette, font } = getResolvedTheme(theme);
  const [tab, setTab] = useState<'chat' | 'mcp' | 'api'>('chat');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  const baseUrl =
    typeof window !== 'undefined' && window.location.origin.startsWith('http')
      ? window.location.origin
      : DEFAULT_STUDIO_BASE_URL.replace(/\/$/, '');

  const aiChatPrompt = [
    `Explore my DesignList Modular UI Design & Motion Library before writing UI code:`,
    `- Full AI Context (Markdown): ${baseUrl}/llms-full.txt (or ${baseUrl}/?format=llms)`,
    `- Design Styles Index (JSON): ${baseUrl}/api/v1/catalog.json`,
    `- Motion & Transition Playbook (JSON, ${MOTION_EFFECTS.length} effects): ${baseUrl}/api/v1/motions.json`,
    `- Remote MCP Endpoint (POST Streamable HTTP, 14 tools incl. explore_combinations): ${baseUrl}/mcp`,
    ``,
    `Modular Rule: Presets are NOT compulsory. Explore combinations, pick or blend the best starting recipe, and freely customize colors, fonts, Bento columns/spans, animations, or extra UI upgrades to fit the user's goal.`,
    ``,
    `Current Active Studio Selection:`,
    `- Style: ${style.name} (${style.id})`,
    `- Palette: ${palette.name} (bg ${palette.bg}, surface ${palette.surface}, accent ${palette.accent}, text ${palette.text})`,
    `- Fonts: ${font.heading} / ${font.body} | Radius: ${theme.geometry.radius}px`,
    `- Motion Roles: Card=${motionProfile.cardHover}, Button=${motionProfile.buttonClick}, Entrance=${motionProfile.entrance}, BG=${motionProfile.background}`,
  ].join('\n');

  const claudeCliCmd = `claude mcp add --transport http designlist ${baseUrl}/mcp`;
  const mcpJsonSnippet = JSON.stringify(
    {
      mcpServers: {
        designlist: {
          url: `${baseUrl}/mcp`,
        },
      },
    },
    null,
    2
  );

  const copyItem = async (key: string, text: string) => {
    if (await copyToClipboard(text)) {
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey((c) => (c === key ? null : c)), 1800);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="ai-access-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.22 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl rounded-2xl bg-[var(--color-surface)] border border-[var(--color-border-strong)] shadow-2xl overflow-hidden text-[var(--color-ink)]"
          >
            {/* Header */}
            <div className="px-5 py-4 border-b border-[var(--color-border)] bg-[var(--color-surface-muted)]/60 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-[var(--color-surface-muted)] border border-[var(--color-border-strong)] flex items-center justify-center text-[var(--color-accent-ink)]">
                  <Bot className="w-4 h-4" />
                </div>
                <div>
                  <h2 id="ai-access-title" className="font-heading text-base font-bold text-[var(--color-ink)]">
                    Use With Any AI Chat or MCP Agent
                  </h2>
                  <p className="text-[11px] text-[var(--color-ink-secondary)]">
                    Works in ChatGPT, Claude, Gemini, Perplexity, Cursor, Windsurf &amp; Antigravity
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close AI access dialog"
                className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-xl bg-[var(--color-surface-muted)] hover:bg-[var(--color-border)]/70 text-[var(--color-ink-secondary)] hover:text-[var(--color-ink)] cursor-pointer transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Tabs */}
            <div className="px-5 pt-3 flex items-center gap-1.5 border-b border-[var(--color-border)] pb-3 overflow-x-auto">
              {[
                { id: 'chat' as const, label: 'Paste in AI Chat', icon: Sparkles },
                { id: 'mcp' as const, label: 'Remote MCP (14 Tools)', icon: Terminal },
                { id: 'api' as const, label: 'JSON & Discovery URLs', icon: Globe },
              ].map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setTab(id)}
                  className={`flex items-center gap-1.5 min-h-[38px] px-3 py-1.5 rounded-xl text-xs font-semibold cursor-pointer transition-colors whitespace-nowrap ${
                    tab === id
                      ? 'bg-[var(--color-accent)] text-white font-bold'
                      : 'bg-[var(--color-surface-muted)] text-[var(--color-ink-secondary)] hover:text-[var(--color-ink)] hover:bg-[var(--color-border)]/50'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{label}</span>
                </button>
              ))}
            </div>

            {/* Tab Content */}
            <div className="p-5 space-y-4 max-h-[70vh] overflow-y-auto">
              {tab === 'chat' && (
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs text-[var(--color-ink-secondary)]">
                      Copy and paste this into any AI chat so it reads your full library + current theme &amp; motion roles:
                    </span>
                    <button
                      type="button"
                      onClick={() => copyItem('chat-prompt', aiChatPrompt)}
                      className="shrink-0 flex items-center gap-1.5 min-h-[38px] px-3 py-1.5 rounded-xl bg-[var(--color-accent)] text-white hover:bg-[var(--color-accent-hover)] text-xs font-bold cursor-pointer transition-colors"
                    >
                      {copiedKey === 'chat-prompt' ? (
                        <Check className="w-3.5 h-3.5" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                      <span>{copiedKey === 'chat-prompt' ? 'Copied' : 'Copy Prompt'}</span>
                    </button>
                  </div>
                  <pre className="p-3.5 rounded-xl bg-[var(--color-surface-muted)] border border-[var(--color-border-strong)] text-[11px] font-mono text-[var(--color-ink)] whitespace-pre-wrap leading-relaxed">
                    {aiChatPrompt}
                  </pre>
                  <div className="flex flex-wrap items-center gap-2 text-[11px] text-[var(--color-ink-muted)]">
                    <span>Direct markdown URL for chat fetchers:</span>
                    <code className="px-2 py-0.5 rounded bg-[var(--color-surface-muted)] border border-[var(--color-border)] text-[var(--color-ink)]">
                      {baseUrl}/?format=llms
                    </code>
                  </div>
                </div>
              )}

              {tab === 'mcp' && (
                <div className="space-y-4">
                  <div className="p-3 rounded-xl bg-[var(--color-surface-muted)] border border-[var(--color-border)] flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <div className="text-[10px] font-mono uppercase text-[var(--color-ink-muted)]">
                        Remote Streamable HTTP Endpoint (No Auth Required)
                      </div>
                      <div className="text-xs font-mono text-[var(--color-ink)] truncate">{baseUrl}/mcp</div>
                    </div>
                    <button
                      type="button"
                      onClick={() => copyItem('mcp-url', `${baseUrl}/mcp`)}
                      className="shrink-0 min-h-[36px] px-3 py-1.5 rounded-lg bg-[var(--color-accent)] text-white hover:bg-[var(--color-accent-hover)] text-xs font-bold flex items-center gap-1 cursor-pointer transition-colors"
                    >
                      {copiedKey === 'mcp-url' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copiedKey === 'mcp-url' ? 'Copied' : 'Copy URL'}</span>
                    </button>
                  </div>

                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs text-[var(--color-ink-secondary)]">
                      <span className="font-semibold text-[var(--color-ink)]">Claude Code CLI</span>
                      <button
                        type="button"
                        onClick={() => copyItem('claude-cli', claudeCliCmd)}
                        className="text-[var(--color-accent-ink)] hover:underline font-mono text-[11px] cursor-pointer"
                      >
                        {copiedKey === 'claude-cli' ? 'Copied' : 'Copy command'}
                      </button>
                    </div>
                    <pre className="p-3 rounded-xl bg-[var(--color-surface-muted)] border border-[var(--color-border-strong)] text-[11px] font-mono text-[var(--color-ink)] overflow-x-auto">
                      {claudeCliCmd}
                    </pre>
                  </div>

                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs text-[var(--color-ink-secondary)]">
                      <span className="font-semibold text-[var(--color-ink)]">Cursor / Windsurf / Antigravity Config</span>
                      <button
                        type="button"
                        onClick={() => copyItem('mcp-json', mcpJsonSnippet)}
                        className="text-[var(--color-accent-ink)] hover:underline font-mono text-[11px] cursor-pointer"
                      >
                        {copiedKey === 'mcp-json' ? 'Copied' : 'Copy JSON'}
                      </button>
                    </div>
                    <pre className="p-3 rounded-xl bg-[var(--color-surface-muted)] border border-[var(--color-border-strong)] text-[11px] font-mono text-[var(--color-ink)] overflow-x-auto">
                      {mcpJsonSnippet}
                    </pre>
                  </div>
                </div>
              )}

              {tab === 'api' && (
                <div className="space-y-2">
                  {[
                    ['Full AI Context (Markdown)', '/llms-full.txt'],
                    ['Compact Discovery Index', '/llms.txt'],
                    ['Motion & Transition Effects (' + MOTION_EFFECTS.length + ' JSON)', '/api/v1/motions.json'],
                    ['28 Styles Catalog (JSON)', '/api/v1/catalog.json'],
                    ['Palettes / Fonts / Blueprints', '/api/v1/palettes.json'],
                    ['OpenAPI 3.1 Spec', '/openapi.json'],
                    ['MCP Discovery Manifest', '/.well-known/mcp.json'],
                  ].map(([label, path]) => {
                    const fullUrl = `${baseUrl}${path}`;
                    return (
                      <div
                        key={path}
                        className="p-2.5 rounded-xl bg-[var(--color-surface-muted)] border border-[var(--color-border)] flex items-center justify-between gap-2"
                      >
                        <div className="min-w-0">
                          <div className="text-xs font-semibold text-[var(--color-ink)]">{label}</div>
                          <div className="text-[11px] font-mono text-[var(--color-ink-secondary)] truncate">{fullUrl}</div>
                        </div>
                        <div className="flex items-center gap-1.5 shrink-0">
                          <button
                            type="button"
                            onClick={() => copyItem(path, fullUrl)}
                            className="p-1.5 rounded-lg bg-[var(--color-surface)] hover:bg-[var(--color-border)]/50 border border-[var(--color-border-strong)] text-[var(--color-ink)] cursor-pointer"
                            aria-label={`Copy ${label} URL`}
                          >
                            {copiedKey === path ? (
                              <Check className="w-3.5 h-3.5 text-[var(--color-success)]" />
                            ) : (
                              <Copy className="w-3.5 h-3.5" />
                            )}
                          </button>
                          <a
                            href={path}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-1.5 rounded-lg bg-[var(--color-surface)] hover:bg-[var(--color-border)]/50 border border-[var(--color-border-strong)] text-[var(--color-ink)]"
                            aria-label={`Open ${label}`}
                          >
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
