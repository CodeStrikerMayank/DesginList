import React from 'react';
import { ArrowLeft, Bot, Keyboard, BookOpen, Sparkles, Terminal, ExternalLink } from 'lucide-react';
import { useStore } from '@/state/store';
import { MOTION_EFFECTS } from '@/data/motionPlaybook';
import { BLUEPRINTS } from '@/data/blueprints';
import { PALETTES } from '@/data/palettes';
import { FONT_PAIRS } from '@/data/fonts';
import { Panel, PrimaryButton, SecondaryButton, StudioBadge } from '@/components/ui';

interface DocsStageProps {
  onOpenIntegrations: () => void;
}

export const DocsStage: React.FC<DocsStageProps> = ({ onOpenIntegrations }) => {
  const { styles, setStage, setExploreSection } = useStore();
  const coreStylesCount = styles.filter((s) => !s.id.startsWith('bp-')).length;

  return (
    <div className="w-full min-w-0 max-w-[960px] mx-auto px-4 sm:px-6 lg:px-10 py-8 space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[var(--color-border)]">
        <div className="flex items-center gap-3">
          <SecondaryButton
            size="sm"
            onClick={() => {
              setExploreSection('home');
              setStage('pick');
            }}
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Explore</span>
          </SecondaryButton>
          <div>
            <h1 className="font-heading text-2xl sm:text-3xl font-semibold text-[var(--color-ink)]">
              Documentation &amp; Updates
            </h1>
            <p className="text-xs sm:text-sm text-[var(--color-ink-secondary)]">
              Guides, keyboard shortcuts, AI/MCP resources, and DesignList 2.0 release notes.
            </p>
          </div>
        </div>

        <PrimaryButton size="md" onClick={() => setStage('mix')}>
          Open Studio
        </PrimaryButton>
      </div>

      {/* Quick Start Workflow */}
      <section className="space-y-4">
        <h2 className="font-heading text-lg font-semibold text-[var(--color-ink)] flex items-center gap-2">
          <BookOpen className="w-4 h-4 text-[var(--color-accent-ink)]" />
          <span>How DesignList works</span>
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
            {
              title: '1. Explore & Library',
              body: `Browse ${coreStylesCount} UI styles, ${BLUEPRINTS.length} blueprints and showcases, ${PALETTES.length} semantic palettes, and ${FONT_PAIRS.length} typography pairings without forced onboarding overlays.`,
            },
            {
              title: '2. Unified Studio',
              body: 'Mix any style archetype with independent palettes, bundled fonts, border radius presets, Modular Bento layouts, and per-token overrides with live WCAG AA contrast readouts.',
            },
            {
              title: '3. Motion Lab',
              body: `Preview ${MOTION_EFFECTS.length} effects, easing curves, and recipes with viewport-aware playback, reduced-motion support, and direct assignment to Studio motion slots.`,
            },
            {
              title: '4. Compare, Export & MCP',
              body: 'Compare design variants side-by-side or via an accessible split slider, export CSS, Tailwind, JSON, or AI build prompts, or expose the live library to MCP clients.',
            },
          ].map((card) => (
            <Panel key={card.title} className="p-5 space-y-1.5">
              <h3 className="font-heading text-sm font-semibold text-[var(--color-ink)]">
                {card.title}
              </h3>
              <p className="text-xs sm:text-sm text-[var(--color-ink-secondary)] leading-relaxed">
                {card.body}
              </p>
            </Panel>
          ))}
        </div>
      </section>

      {/* Keyboard Shortcuts */}
      <section className="space-y-4">
        <h2 className="font-heading text-lg font-semibold text-[var(--color-ink)] flex items-center gap-2">
          <Keyboard className="w-4 h-4 text-[var(--color-accent-ink)]" />
          <span>Keyboard shortcuts &amp; deep links</span>
        </h2>
        <Panel className="p-5 divide-y divide-[var(--color-border)] text-sm">
          {[
            ['Global Library Search', 'Ctrl + K / Cmd + K', 'Search styles, blueprints, palettes, fonts, and motion effects from anywhere.'],
            ['Close Overlays & Sheets', 'Esc', 'Dismiss modals, search palette, and bottom sheets cleanly.'],
            ['Split Comparison Divider', 'Left / Right Arrows', 'Adjust interactive variant split position with keyboard or slider control.'],
            ['Direct View Deep Links', '?view=studio | motion | compare | export | docs', 'Jump straight into a workspace view; ?s= and ?b= open Studio with exact tokens.'],
          ].map(([label, shortcut, desc]) => (
            <div key={label} className="py-3 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <div className="font-medium text-[var(--color-ink)]">{label}</div>
                <div className="text-xs text-[var(--color-ink-secondary)]">{desc}</div>
              </div>
              <kbd className="self-start sm:self-center shrink-0 px-2.5 py-1 rounded-[8px] bg-[var(--color-surface-muted)] border border-[var(--color-border-strong)] font-mono text-xs text-[var(--color-ink)]">
                {shortcut}
              </kbd>
            </div>
          ))}
        </Panel>
      </section>

      {/* API & MCP Endpoints */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-heading text-lg font-semibold text-[var(--color-ink)] flex items-center gap-2">
            <Terminal className="w-4 h-4 text-[var(--color-accent-ink)]" />
            <span>Machine-readable resources &amp; MCP</span>
          </h2>
          <SecondaryButton size="sm" onClick={onOpenIntegrations}>
            <Bot className="w-4 h-4" />
            <span>Open MCP &amp; AI Setup</span>
          </SecondaryButton>
        </div>
        <Panel className="p-5 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          {[
            ['/llms-full.txt', 'Full Markdown library reference and modular styling rules'],
            ['/api/v1/catalog.json', 'UI styles, palettes, fonts, geometry, and blueprints index'],
            ['/api/v1/motions.json', `${MOTION_EFFECTS.length} motion definitions, easing curves, and role recipes`],
            ['/mcp', 'Streamable HTTP MCP server exposing 14 read-only design tools'],
          ].map(([endpoint, detail]) => (
            <a
              key={endpoint}
              href={endpoint}
              target="_blank"
              rel="noreferrer"
              className="p-3 rounded-[10px] bg-[var(--color-surface-muted)] border border-[var(--color-border)] hover:border-[var(--color-border-strong)] flex items-start justify-between gap-2 transition-colors"
            >
              <div className="space-y-1 min-w-0">
                <div className="font-mono font-semibold text-[var(--color-ink)] truncate">
                  {endpoint}
                </div>
                <div className="text-[var(--color-ink-secondary)] leading-relaxed">{detail}</div>
              </div>
              <ExternalLink className="w-3.5 h-3.5 text-[var(--color-ink-muted)] shrink-0 mt-0.5" />
            </a>
          ))}
        </Panel>
      </section>

      {/* DesignList 2.0 Release Notes */}
      <section className="space-y-4">
        <h2 className="font-heading text-lg font-semibold text-[var(--color-ink)] flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-[var(--color-accent-ink)]" />
          <span>DesignList 2.0 changelog</span>
        </h2>
        <Panel className="p-5 space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <StudioBadge tone="accent">v2.0</StudioBadge>
            <span className="font-heading text-sm font-semibold text-[var(--color-ink)]">
              Editorial Creative Studio Redesign
            </span>
          </div>
          <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm text-[var(--color-ink-secondary)]">
            <li>Direct entry to Explore Homepage with continuous live theme showcase transitions and optional path guide.</li>
            <li>Unified 3-region desktop Studio workspace paired with a mobile bottom-sheet inspector and container-aware Tablet/Mobile preview modes.</li>
            <li>Viewport-aware Motion Lab playback (`IntersectionObserver`, background tab pause, reduced-motion compliance).</li>
            <li>Accessible Compare split slider, Export Hub, Global Search (`Ctrl+K`), real recent history, and complete Light &amp; Dark theme coverage across screens and dialogs.</li>
          </ul>
        </Panel>
      </section>
    </div>
  );
};
