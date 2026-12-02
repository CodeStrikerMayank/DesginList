import React, { useEffect, useRef, useState } from 'react';
import {
  Search,
  Sun,
  Moon,
  MoreHorizontal,
  Bookmark,
  Plus,
  Bot,
  Share2,
  Check,
  Trash2,
  ArrowUpRight,
} from 'lucide-react';
import { useStore, resolveEffectiveAppTheme } from '@/state/store';
import { copyToClipboard } from '@/theme/exporters';
import { PrimaryButton, IconButton } from '@/components/ui';
import { Download, BookOpen } from 'lucide-react';

interface GlobalHeaderProps {
  onOpenSearch: () => void;
  onOpenAddDesign: () => void;
  onOpenIntegrations: () => void;
}

const NAV_ITEMS: { key: 'explore' | 'studio' | 'motion' | 'blueprints' | 'compare'; label: string }[] = [
  { key: 'explore', label: 'Explore' },
  { key: 'studio', label: 'Studio' },
  { key: 'motion', label: 'Motion Lab' },
  { key: 'blueprints', label: 'Blueprints' },
  { key: 'compare', label: 'Compare' },
];

export const GlobalHeader: React.FC<GlobalHeaderProps> = ({
  onOpenSearch,
  onOpenAddDesign,
  onOpenIntegrations,
}) => {
  const {
    stage,
    exploreSection,
    setStage,
    setExploreSection,
    setSelectedResourceId,
    appTheme,
    toggleAppTheme,
    bucket,
    applyThemeDirectly,
    removeFromBucket,
  } = useStore();
  const effectiveTheme = resolveEffectiveAppTheme(appTheme, stage);

  const [menuOpen, setMenuOpen] = useState(false);
  const [copiedShare, setCopiedShare] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    const onClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('mousedown', onClickOutside);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('mousedown', onClickOutside);
    };
  }, [menuOpen]);

  const handleShare = async () => {
    if (await copyToClipboard(window.location.href)) {
      setCopiedShare(true);
      setTimeout(() => setCopiedShare(false), 2000);
    }
  };

  const inStudio = stage === 'mix' || stage === 'prototype';

  return (
    <header className="sticky top-0 z-40 w-full bg-[var(--color-surface)]/95 backdrop-blur-md border-b border-[var(--color-border)]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Left: Brand Mark */}
        <button
          type="button"
          onClick={() => {
            setExploreSection('home');
            setStage('pick');
          }}
          className="flex items-center gap-2.5 min-h-[44px] px-1 rounded-[10px] text-left cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--color-accent)]"
        >
          <span
            className="w-8 h-8 rounded-[9px] bg-[var(--color-surface-muted)] border border-[var(--color-border-strong)] flex items-center justify-center shrink-0"
            aria-hidden="true"
          >
            <svg viewBox="0 0 20 20" className="w-4 h-4" fill="none">
              <rect
                x="2.5"
                y="2.5"
                width="8.5"
                height="8.5"
                rx="1.5"
                stroke="var(--color-ink)"
                strokeWidth="1.6"
              />
              <rect
                x="9"
                y="9"
                width="8.5"
                height="8.5"
                rx="1.5"
                stroke="var(--color-accent)"
                strokeWidth="1.6"
              />
            </svg>
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-heading font-bold text-base tracking-tight text-[var(--color-ink)]">
              DesignList
            </span>
            <span className="text-[11px] text-[var(--color-ink-muted)] mt-0.5 hidden sm:inline">
              StyleLab Studio
            </span>
          </span>
        </button>

        {/* Center: Primary Navigation (Desktop) */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-1">
          {NAV_ITEMS.map(({ key, label }) => {
            const active =
              key === 'explore'
                ? stage === 'pick' && exploreSection !== 'blueprints'
                : key === 'blueprints'
                ? stage === 'pick' && exploreSection === 'blueprints'
                : key === 'studio'
                ? stage === 'mix' || stage === 'prototype'
                : stage === key;
            const handleNav = () => {
              if (key === 'explore') {
                setSelectedResourceId(null);
                setExploreSection('home');
                setStage('pick');
              } else if (key === 'blueprints') {
                setSelectedResourceId(null);
                setExploreSection('blueprints');
                setStage('pick');
              } else if (key === 'studio') {
                setStage('mix');
              } else {
                setStage(key);
              }
            };
            return (
              <button
                key={key}
                type="button"
                onClick={handleNav}
                aria-current={active ? 'page' : undefined}
                className={`relative min-h-[44px] px-3.5 py-2 rounded-[10px] text-sm font-medium transition-colors cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--color-accent)] ${
                  active
                    ? 'text-[var(--color-ink)] bg-[var(--color-surface-muted)] font-semibold'
                    : 'text-[var(--color-ink-secondary)] hover:text-[var(--color-ink)] hover:bg-[var(--color-surface-muted)]/60'
                }`}
              >
                <span>{label}</span>
                {active && (
                  <span
                    className="absolute bottom-1 left-3.5 right-3.5 h-[2px] rounded-full bg-[var(--color-accent)]"
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Right: Search, Theme, Secondary Menu, Primary CTA */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Search library"
            className="inline-flex items-center gap-2 min-h-[44px] px-3 rounded-[10px] bg-[var(--color-surface-muted)] hover:bg-[var(--color-border)]/60 border border-[var(--color-border)] text-sm text-[var(--color-ink-secondary)] hover:text-[var(--color-ink)] transition-colors cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--color-accent)]"
          >
            <Search className="w-4 h-4" />
            <span className="hidden lg:inline">Search</span>
            <kbd className="hidden xl:inline-block px-1.5 py-0.5 text-[11px] font-mono rounded bg-[var(--color-surface)] border border-[var(--color-border)] text-[var(--color-ink-muted)]">
              Ctrl K
            </kbd>
          </button>

          <button
            type="button"
            onClick={onOpenIntegrations}
            aria-label="MCP integrations and endpoints"
            title="Connect an MCP client or inspect API endpoints"
            className="hidden lg:inline-flex items-center gap-1.5 min-h-[44px] px-3 rounded-[10px] bg-[var(--color-surface-muted)] hover:bg-[var(--color-border)]/60 border border-[var(--color-border)] text-xs font-mono font-medium text-[var(--color-ink-secondary)] hover:text-[var(--color-ink)] transition-colors cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--color-accent)]"
          >
            <Bot className="w-3.5 h-3.5" />
            <span>MCP</span>
          </button>

          <IconButton
            onClick={toggleAppTheme}
            aria-label={effectiveTheme === 'light' ? 'Switch to dark graphite theme' : 'Switch to warm light theme'}
            title={effectiveTheme === 'light' ? 'Dark theme' : 'Light theme'}
          >
            {effectiveTheme === 'light' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
          </IconButton>

          {/* Secondary Menu: Saved Designs, Import/New, MCP Integrations, Share */}
          <div className="relative hidden sm:block" ref={menuRef}>
            <IconButton
              onClick={() => setMenuOpen((v) => !v)}
              aria-label="More options and integrations"
              aria-expanded={menuOpen}
              title="Saved designs, import & integrations"
            >
              <MoreHorizontal className="w-4 h-4" />
            </IconButton>

            {menuOpen && (
              <div
                role="dialog"
                aria-label="Workspace tools and saved designs"
                className="absolute right-0 mt-2 w-80 max-w-[calc(100vw-24px)] rounded-[14px] bg-[var(--color-surface)] border border-[var(--color-border-strong)] p-3 z-50 space-y-3"
                style={{ boxShadow: 'var(--color-shadow-float)' }}
              >
                <div className="space-y-1">
                  <button
                    type="button"
                    onClick={() => {
                      setMenuOpen(false);
                      setStage('export');
                    }}
                    className="w-full min-h-[44px] px-3 py-2 rounded-[10px] flex items-center justify-between text-sm font-medium text-[var(--color-ink)] hover:bg-[var(--color-surface-muted)] cursor-pointer transition-colors"
                  >
                    <span className="flex items-center gap-2.5">
                      <Download className="w-4 h-4 text-[var(--color-ink-secondary)]" />
                      <span>Export Tokens &amp; Prompt</span>
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setMenuOpen(false);
                      onOpenAddDesign();
                    }}
                    className="w-full min-h-[44px] px-3 py-2 rounded-[10px] flex items-center justify-between text-sm font-medium text-[var(--color-ink)] hover:bg-[var(--color-surface-muted)] cursor-pointer transition-colors"
                  >
                    <span className="flex items-center gap-2.5">
                      <Plus className="w-4 h-4 text-[var(--color-accent-ink)]" />
                      <span>New Design / Import JSON</span>
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setMenuOpen(false);
                      onOpenIntegrations();
                    }}
                    className="w-full min-h-[44px] px-3 py-2 rounded-[10px] flex items-center justify-between text-sm font-medium text-[var(--color-ink)] hover:bg-[var(--color-surface-muted)] cursor-pointer transition-colors"
                  >
                    <span className="flex items-center gap-2.5">
                      <Bot className="w-4 h-4 text-[var(--color-ink-secondary)]" />
                      <span>Integrations &amp; MCP</span>
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[var(--color-ink-muted)]" />
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setMenuOpen(false);
                      setStage('docs');
                    }}
                    className="w-full min-h-[44px] px-3 py-2 rounded-[10px] flex items-center justify-between text-sm font-medium text-[var(--color-ink)] hover:bg-[var(--color-surface-muted)] cursor-pointer transition-colors"
                  >
                    <span className="flex items-center gap-2.5">
                      <BookOpen className="w-4 h-4 text-[var(--color-ink-secondary)]" />
                      <span>Documentation &amp; Updates</span>
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={handleShare}
                    className="w-full min-h-[44px] px-3 py-2 rounded-[10px] flex items-center justify-between text-sm font-medium text-[var(--color-ink)] hover:bg-[var(--color-surface-muted)] cursor-pointer transition-colors"
                  >
                    <span className="flex items-center gap-2.5">
                      {copiedShare ? (
                        <Check className="w-4 h-4 text-[var(--color-success)]" />
                      ) : (
                        <Share2 className="w-4 h-4 text-[var(--color-ink-secondary)]" />
                      )}
                      <span>{copiedShare ? 'Link copied' : 'Copy share link'}</span>
                    </span>
                  </button>
                </div>

                <div className="border-t border-[var(--color-border)] pt-2.5 space-y-2">
                  <div className="px-1 flex items-center justify-between">
                    <span className="text-xs font-semibold text-[var(--color-ink-secondary)] flex items-center gap-1.5">
                      <Bookmark className="w-3.5 h-3.5" />
                      <span>Saved Designs ({bucket.length})</span>
                    </span>
                  </div>

                  {bucket.length === 0 ? (
                    <p className="px-2 py-3 text-xs text-[var(--color-ink-muted)] text-center bg-[var(--color-surface-muted)] rounded-[10px]">
                      Save a design from Studio to revisit it here.
                    </p>
                  ) : (
                    <div className="max-h-52 overflow-y-auto space-y-1">
                      {bucket.map((bTheme, idx) => (
                        <div
                          key={`${bTheme.styleId}-${bTheme.paletteId}-${idx}`}
                          className="flex items-center gap-1 rounded-[10px] bg-[var(--color-surface-muted)] hover:bg-[var(--color-border)]/50 p-1.5"
                        >
                          <button
                            type="button"
                            onClick={() => {
                              applyThemeDirectly(bTheme);
                              setMenuOpen(false);
                            }}
                            className="flex-1 min-h-[36px] px-2 text-left cursor-pointer"
                          >
                            <div className="text-xs font-semibold text-[var(--color-ink)] truncate">
                              {bTheme.styleId}
                            </div>
                            <div className="text-[11px] text-[var(--color-ink-muted)] truncate">
                              {bTheme.paletteId} · {bTheme.fontId}
                            </div>
                          </button>
                          <button
                            type="button"
                            onClick={() => removeFromBucket(idx)}
                            aria-label={`Remove saved ${bTheme.styleId}`}
                            className="w-8 h-8 rounded-md flex items-center justify-center text-[var(--color-ink-muted)] hover:text-[var(--color-danger)] cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Primary Context CTA */}
          <PrimaryButton
            size="md"
            className="hidden sm:inline-flex"
            onClick={() => setStage(inStudio ? 'export' : 'mix')}
          >
            {inStudio ? 'Export' : 'Open Studio'}
          </PrimaryButton>
        </div>
      </div>
    </header>
  );
};
