import React, { useState } from 'react';
import {
  Compass,
  Sliders,
  Sparkles,
  MoreHorizontal,
  GitCompare,
  Download,
  Plus,
  Bot,
  Sun,
  Moon,
  X,
} from 'lucide-react';
import { useStore, resolveEffectiveAppTheme } from '@/state/store';
import { Layers, BookOpen } from 'lucide-react';
import { Stage } from '@/types';

interface MobileNavProps {
  onOpenAddDesign: () => void;
  onOpenIntegrations: () => void;
}

export const MobileNav: React.FC<MobileNavProps> = ({
  onOpenAddDesign,
  onOpenIntegrations,
}) => {
  const { stage, setStage, setExploreSection, setSelectedResourceId, appTheme, toggleAppTheme, bucket } = useStore();
  const [moreOpen, setMoreOpen] = useState(false);
  const effectiveTheme = resolveEffectiveAppTheme(appTheme, stage);

  const go = (next: Stage) => {
    if (next === 'pick') setExploreSection('home');
    setStage(next);
    setMoreOpen(false);
  };

  const isExplore = stage === 'pick';
  const isStudio = stage === 'mix' || stage === 'prototype';
  const isMotion = stage === 'motion';
  const isMore = stage === 'compare' || stage === 'export' || stage === 'docs' || moreOpen;

  return (
    <>
      <nav
        aria-label="Mobile navigation"
        className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-[var(--color-surface)] border-t border-[var(--color-border-strong)] pb-[env(safe-area-inset-bottom)]"
      >
        <div className="grid grid-cols-4 h-16 px-2">
          <button
            type="button"
            onClick={() => go('pick')}
            aria-current={isExplore ? 'page' : undefined}
            className={`flex flex-col items-center justify-center gap-1 min-h-[44px] rounded-[10px] text-[11px] font-medium cursor-pointer ${
              isExplore ? 'text-[var(--color-accent-ink)] font-semibold' : 'text-[var(--color-ink-secondary)]'
            }`}
          >
            <Compass className="w-5 h-5" />
            <span>Explore</span>
          </button>

          <button
            type="button"
            onClick={() => go('mix')}
            aria-current={isStudio ? 'page' : undefined}
            className={`flex flex-col items-center justify-center gap-1 min-h-[44px] rounded-[10px] text-[11px] font-medium cursor-pointer ${
              isStudio ? 'text-[var(--color-accent-ink)] font-semibold' : 'text-[var(--color-ink-secondary)]'
            }`}
          >
            <Sliders className="w-5 h-5" />
            <span>Studio</span>
          </button>

          <button
            type="button"
            onClick={() => go('motion')}
            aria-current={isMotion ? 'page' : undefined}
            className={`flex flex-col items-center justify-center gap-1 min-h-[44px] rounded-[10px] text-[11px] font-medium cursor-pointer ${
              isMotion ? 'text-[var(--color-accent-ink)] font-semibold' : 'text-[var(--color-ink-secondary)]'
            }`}
          >
            <Sparkles className="w-5 h-5" />
            <span>Motion</span>
          </button>

          <button
            type="button"
            onClick={() => setMoreOpen((v) => !v)}
            aria-expanded={moreOpen}
            className={`flex flex-col items-center justify-center gap-1 min-h-[44px] rounded-[10px] text-[11px] font-medium cursor-pointer ${
              isMore ? 'text-[var(--color-accent-ink)] font-semibold' : 'text-[var(--color-ink-secondary)]'
            }`}
          >
            <MoreHorizontal className="w-5 h-5" />
            <span>More</span>
          </button>
        </div>
      </nav>

      {/* Mobile More Bottom Sheet */}
      {moreOpen && (
        <div
          className="md:hidden fixed inset-0 z-50 bg-black/40 backdrop-blur-[2px] flex items-end"
          onClick={() => setMoreOpen(false)}
        >
          <div
            role="dialog"
            aria-label="More destinations and settings"
            onClick={(e) => e.stopPropagation()}
            className="w-full rounded-t-[20px] bg-[var(--color-surface)] border-t border-[var(--color-border)] p-4 pb-[calc(1rem+env(safe-area-inset-bottom))] space-y-2"
            style={{ boxShadow: 'var(--color-shadow-float)' }}
          >
            <div className="flex items-center justify-between pb-2 border-b border-[var(--color-border)]">
              <span className="font-heading font-semibold text-base text-[var(--color-ink)]">
                Workspace &amp; Tools
              </span>
              <button
                type="button"
                onClick={() => setMoreOpen(false)}
                aria-label="Close more menu"
                className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-[10px] text-[var(--color-ink-secondary)] hover:bg-[var(--color-surface-muted)]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                setSelectedResourceId(null);
                setExploreSection('blueprints');
                setStage('pick');
                setMoreOpen(false);
              }}
              className="w-full min-h-[44px] px-3 py-2.5 rounded-[10px] flex items-center gap-3 text-sm font-medium text-[var(--color-ink)] hover:bg-[var(--color-surface-muted)]"
            >
              <Layers className="w-4 h-4 text-[var(--color-ink-secondary)]" />
              <span>Blueprints &amp; Showcases</span>
            </button>

            <button
              type="button"
              onClick={() => go('compare')}
              className="w-full min-h-[44px] px-3 py-2.5 rounded-[10px] flex items-center gap-3 text-sm font-medium text-[var(--color-ink)] hover:bg-[var(--color-surface-muted)]"
            >
              <GitCompare className="w-4 h-4 text-[var(--color-ink-secondary)]" />
              <span>Compare Variants</span>
            </button>

            <button
              type="button"
              onClick={() => go('export')}
              className="w-full min-h-[44px] px-3 py-2.5 rounded-[10px] flex items-center gap-3 text-sm font-medium text-[var(--color-ink)] hover:bg-[var(--color-surface-muted)]"
            >
              <Download className="w-4 h-4 text-[var(--color-ink-secondary)]" />
              <span>Export Design</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setMoreOpen(false);
                onOpenAddDesign();
              }}
              className="w-full min-h-[44px] px-3 py-2.5 rounded-[10px] flex items-center justify-between text-sm font-medium text-[var(--color-ink)] hover:bg-[var(--color-surface-muted)]"
            >
              <span className="flex items-center gap-3">
                <Plus className="w-4 h-4 text-[var(--color-accent-ink)]" />
                <span>New Design / Import JSON</span>
              </span>
              {bucket.length > 0 && (
                <span className="text-xs text-[var(--color-ink-muted)]">{bucket.length} saved</span>
              )}
            </button>

            <button
              type="button"
              onClick={() => {
                setMoreOpen(false);
                onOpenIntegrations();
              }}
              className="w-full min-h-[44px] px-3 py-2.5 rounded-[10px] flex items-center gap-3 text-sm font-medium text-[var(--color-ink)] hover:bg-[var(--color-surface-muted)]"
            >
              <Bot className="w-4 h-4 text-[var(--color-ink-secondary)]" />
              <span>Integrations &amp; MCP</span>
            </button>

            <button
              type="button"
              onClick={() => go('docs')}
              className="w-full min-h-[44px] px-3 py-2.5 rounded-[10px] flex items-center gap-3 text-sm font-medium text-[var(--color-ink)] hover:bg-[var(--color-surface-muted)]"
            >
              <BookOpen className="w-4 h-4 text-[var(--color-ink-secondary)]" />
              <span>Documentation &amp; Updates</span>
            </button>

            <button
              type="button"
              onClick={() => {
                toggleAppTheme();
                setMoreOpen(false);
              }}
              className="w-full min-h-[44px] px-3 py-2.5 rounded-[10px] flex items-center gap-3 text-sm font-medium text-[var(--color-ink)] hover:bg-[var(--color-surface-muted)]"
            >
              {effectiveTheme === 'light' ? (
                <Moon className="w-4 h-4 text-[var(--color-ink-secondary)]" />
              ) : (
                <Sun className="w-4 h-4 text-[var(--color-ink-secondary)]" />
              )}
              <span>{effectiveTheme === 'light' ? 'Switch to dark theme' : 'Switch to light theme'}</span>
            </button>
          </div>
        </div>
      )}
    </>
  );
};
