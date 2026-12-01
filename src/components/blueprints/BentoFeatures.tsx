import React, { useState } from 'react';
import {
  Zap,
  Lock,
  Globe2,
  Server,
  HelpCircle,
  EyeOff,
  Terminal,
  Activity,
  Plus,
} from 'lucide-react';
import { useStore } from '@/state/store';

interface BentoFeaturesProps {
  compact?: boolean;
}

const BENTO_UPGRADE_OPTIONS = [
  { id: 'cmd-k', label: '+ ⌘K Command Bar' },
  { id: 'live-stream', label: '+ AI Stream Buffer' },
  { id: 'deploy-health', label: '+ Edge Pipeline' },
] as const;

export const BentoFeatures: React.FC<BentoFeaturesProps> = ({ compact = false }) => {
  const [ssoActive, setSsoActive] = useState<string>('okta');
  const [testReducedMotion, setTestReducedMotion] = useState<boolean>(false);
  const { modularBento, setModularBento, toggleBentoUpgrade } = useStore();

  // Growth bars data for Tile 2
  const barHeights = [40, 65, 52, 85, 72, 95, 60, 88];

  if (compact) {
    return (
      <div className="p-4 space-y-3 text-xs bg-[var(--bg)] text-[var(--text)] font-body h-full overflow-hidden select-none">
        <div className="flex items-center justify-between border-b border-[var(--border)] pb-2">
          <div className="flex items-center gap-1.5 font-bold font-heading">
            <Zap className="w-3.5 h-3.5 text-[var(--accent)]" />
            <span>Bento Features</span>
          </div>
          <span className="badge-themed text-[9px] px-2 py-0.5">4 Tiles</span>
        </div>

        <div className="grid grid-cols-2 gap-2 h-44">
          <div className="card p-2 flex flex-col justify-between">
            <span className="text-[9px] font-mono text-[var(--accent)] font-bold">Real-time sync</span>
            <div className="text-[10px] font-bold">14 regions connected</div>
          </div>
          <div className="card p-2 flex flex-col justify-between">
            <span className="text-[9px] font-mono text-[var(--muted)]">99.99% Uptime</span>
            <div className="w-6 h-6 rounded-full border-2 border-[var(--accent)] border-t-transparent animate-spin mx-auto" />
          </div>
          <div className="card col-span-2 p-2 flex items-center justify-between">
            <span className="text-[10px] font-bold">SSO Authentication</span>
            <Lock className="w-3.5 h-3.5 text-[var(--accent)]" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full p-4 sm:p-8 space-y-8 bg-[var(--bg)] text-[var(--text)] font-body min-h-[520px]">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[var(--border)]">
        <div>
          <span className="text-xs font-mono font-bold text-[var(--accent)] uppercase tracking-wider">
            Modular Bento Architecture · {modularBento.columns}-Col Grid
          </span>
          <h2 className="text-2xl sm:text-4xl font-black font-heading tracking-[var(--tracking)] text-[var(--text)] pt-1">
            Everything your team needs. Upgraded freely.
          </h2>
        </div>

        {/* Reduced motion toggle */}
        <button
          onClick={() => setTestReducedMotion(!testReducedMotion)}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-[var(--radius)] text-xs font-semibold border transition-all self-start sm:self-auto ${
            testReducedMotion
              ? 'bg-amber-500/20 text-amber-300 border-amber-500/40'
              : 'bg-[var(--surface2)] text-[var(--muted)] border-[var(--border)] hover:text-[var(--text)]'
          }`}
        >
          <EyeOff className="w-3.5 h-3.5" />
          <span>{testReducedMotion ? 'Reduced Motion: ON' : 'Test Reduced Motion'}</span>
        </button>
      </div>

      {/* Live Modular Bento Controls (Columns + Add-on Upgrades) */}
      <div className="flex flex-wrap items-center justify-between gap-2.5 p-3 rounded-[var(--radius)] bg-[var(--surface)] border border-[var(--border)] text-xs">
        <div className="flex items-center gap-1.5">
          <span className="text-[11px] font-mono text-[var(--muted)] mr-1">Columns:</span>
          {([2, 3, 4] as const).map(cols => (
            <button
              key={cols}
              type="button"
              onClick={() => setModularBento({ columns: cols })}
              className={`px-2.5 py-1 rounded-[var(--radius)] font-mono font-bold border transition-all cursor-pointer ${
                modularBento.columns === cols
                  ? 'bg-[var(--accent)] text-white border-[var(--accent)]'
                  : 'bg-[var(--surface2)] text-[var(--text)] border-[var(--border)] hover:border-[var(--accent)]'
              }`}
            >
              {cols} Cols
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-[11px] font-mono text-[var(--muted)] mr-1 flex items-center gap-1">
            <Plus className="w-3 h-3" /> Upgrade Modules:
          </span>
          {BENTO_UPGRADE_OPTIONS.map(opt => {
            const active = modularBento.upgrades.includes(opt.id);
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => toggleBentoUpgrade(opt.id)}
                className={`px-2.5 py-1 rounded-full text-[11px] font-semibold border transition-all cursor-pointer ${
                  active
                    ? 'bg-[var(--accent)] text-white border-[var(--accent)]'
                    : 'bg-[var(--surface2)] text-[var(--muted)] border-[var(--border)] hover:text-[var(--text)]'
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Modular Bento Grid Layout */}
      <div
        className={`grid gap-5 max-w-5xl mx-auto ${
          modularBento.columns === 2
            ? 'grid-cols-1 md:grid-cols-2'
            : modularBento.columns === 3
            ? 'grid-cols-1 md:grid-cols-3'
            : 'grid-cols-1 md:grid-cols-12'
        }`}
      >
        {/* Tile 1: Large Tile - Real-time Sync */}
        <div
          className={`${
            modularBento.columns === 4 ? 'md:col-span-7' : ''
          } card p-6 sm:p-8 flex flex-col justify-between space-y-6 relative overflow-hidden bg-[var(--surface)] border border-[var(--border)]`}
        >
          <div className="space-y-2 z-10">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[var(--success)] animate-pulse" />
              <span className="text-xs font-mono uppercase font-bold text-[var(--accent)] tracking-wider">
                Live Sub-Millisecond Replication
              </span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-black font-heading text-[var(--text)]">
              Real-time Global Sync
            </h3>
            <p className="text-xs sm:text-sm text-[var(--muted)] max-w-md leading-relaxed">
              Every token mutation, style selection, and user bucket save broadcasts across connected browser sessions without database poll loops.
            </p>
          </div>

          {/* Interactive node visualization */}
          <div className="p-4 rounded-[var(--radius)] bg-[var(--surface2)]/80 border border-[var(--border)] font-mono text-xs flex items-center justify-between z-10">
            <div className="flex items-center gap-2.5">
              <Server className="w-4 h-4 text-[var(--accent)]" />
              <span className="text-[var(--text)] font-bold">edge-node-iad1</span>
            </div>
            <span className="text-[11px] text-[var(--success)] font-bold">● Active (0.4ms)</span>
          </div>
        </div>

        {/* Tile 2: Live Analytics Growing Bars */}
        <div
          className={`${
            modularBento.columns === 4 ? 'md:col-span-5' : ''
          } card p-6 sm:p-8 flex flex-col justify-between space-y-6 bg-[var(--surface)] border border-[var(--border)]`}
        >
          <div className="space-y-1">
            <span className="text-xs font-mono uppercase font-bold text-[var(--accent)] tracking-wider">
              Telemetry
            </span>
            <h3 className="text-xl sm:text-2xl font-black font-heading text-[var(--text)]">
              Live Analytics
            </h3>
            <p className="text-xs text-[var(--muted)]">
              Automatic metrics capture with staggered animation.
            </p>
          </div>

          {/* Staggered animated bar visualizer */}
          <div className="h-28 flex items-end gap-2 p-3 rounded-[var(--radius)] bg-[var(--surface2)]/70 border border-[var(--border)]">
            {barHeights.map((h, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-1 h-full justify-end">
                <div 
                  className="w-full bg-[var(--accent)] rounded-t transition-all"
                  style={{ 
                    height: testReducedMotion ? `${h}%` : `${h}%`,
                    transitionDuration: testReducedMotion ? '0ms' : `${300 + i * 80}ms`
                  }} 
                />
              </div>
            ))}
          </div>
        </div>

        {/* Tile 3: 99.99% Uptime with Slowly Spinning Ring */}
        <div
          className={`${
            modularBento.columns === 4 ? 'md:col-span-5' : ''
          } card p-6 sm:p-8 flex flex-col justify-between space-y-6 bg-[var(--surface)] border border-[var(--border)]`}
        >
          <div className="space-y-1">
            <div className="flex items-center gap-1.5 text-xs font-mono text-amber-400 font-bold">
              <HelpCircle className="w-3.5 h-3.5" />
              <span>[Confirm before publishing]</span>
            </div>
            <h3 className="text-3xl sm:text-4xl font-black font-heading text-[var(--text)]">
              99.99% Uptime
            </h3>
            <p className="text-xs text-[var(--muted)]">
              Across 14 distributed edge availability regions.
            </p>
          </div>

          {/* Slowly Spinning Ring (40s linear rotation, stopped on reduced motion) */}
          <div className="py-2 flex items-center justify-center">
            <div className="relative w-24 h-24 flex items-center justify-center">
              <div 
                className={`absolute inset-0 rounded-full border-2 border-[var(--border)] border-t-[var(--accent)] border-r-[var(--accent)] ${
                  testReducedMotion ? '' : 'animate-spin'
                }`}
                style={{ animationDuration: '40s' }}
              />
              <div className="text-center">
                <Globe2 className="w-6 h-6 text-[var(--accent)] mx-auto" />
                <span className="text-[10px] font-mono font-bold text-[var(--muted)]">14 Zones</span>
              </div>
            </div>
          </div>
        </div>

        {/* Tile 4: SSO with Okta, Google and Azure */}
        <div
          className={`${
            modularBento.columns === 4 ? 'md:col-span-7' : ''
          } card p-6 sm:p-8 flex flex-col justify-between space-y-6 bg-[var(--surface)] border border-[var(--border)]`}
        >
          <div className="flex items-start justify-between">
            <div className="space-y-1">
              <span className="text-xs font-mono uppercase font-bold text-[var(--accent)] tracking-wider">
                Access Security
              </span>
              <h3 className="text-2xl font-black font-heading text-[var(--text)]">
                Enterprise SSO
              </h3>
              <p className="text-xs text-[var(--muted)]">
                Pre-configured SAML 2.0 & OIDC providers.
              </p>
            </div>
            <div className="p-2.5 rounded-full bg-[var(--surface2)] text-[var(--accent)]">
              <Lock className="w-5 h-5" />
            </div>
          </div>

          {/* Interactive Provider Badges */}
          <div className="grid grid-cols-3 gap-3">
            {[
              { id: 'okta', name: 'Okta Verify' },
              { id: 'google', name: 'Google Workspace' },
              { id: 'azure', name: 'Azure Active Directory' },
            ].map(prov => (
              <button
                key={prov.id}
                onClick={() => setSsoActive(prov.id)}
                className={`p-3 rounded-[var(--radius)] border text-left transition-all ${
                  ssoActive === prov.id
                    ? 'bg-[var(--accent)] text-white border-[var(--accent)] shadow-md'
                    : 'bg-[var(--surface2)] border-[var(--border)] text-[var(--text)] hover:border-[var(--accent)]'
                }`}
              >
                <div className="text-[10px] font-mono opacity-80 uppercase">Provider</div>
                <div className="font-bold text-xs pt-0.5 truncate">{prov.name}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Optional Modular Upgrade Tiles toggled live by user */}
        {modularBento.upgrades.includes('cmd-k') && (
          <div className={`${modularBento.columns === 4 ? 'md:col-span-4' : ''} card p-6 flex flex-col justify-between space-y-4 bg-[var(--surface)] border border-[var(--border)]`}>
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono font-bold text-[var(--accent)]">UPGRADE · ⌘K</span>
              <Terminal className="w-4 h-4 text-[var(--accent)]" />
            </div>
            <div>
              <h3 className="text-lg font-black font-heading text-[var(--text)]">Command Launcher</h3>
              <p className="text-xs text-[var(--muted)] pt-1">Keyboard-first workspace actions &amp; quick filter.</p>
            </div>
            <div className="px-3 py-2 rounded-[var(--radius)] bg-[var(--surface2)] border border-[var(--border)] font-mono text-[11px] flex justify-between">
              <span>Jump to module...</span>
              <span className="text-[var(--accent)] font-bold">⌘K</span>
            </div>
          </div>
        )}

        {modularBento.upgrades.includes('live-stream') && (
          <div className={`${modularBento.columns === 4 ? 'md:col-span-4' : ''} card p-6 flex flex-col justify-between space-y-4 bg-[var(--surface)] border border-[var(--border)]`}>
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono font-bold text-[var(--accent)]">UPGRADE · BUFFER</span>
              <Activity className="w-4 h-4 text-[var(--accent)]" />
            </div>
            <div>
              <h3 className="text-lg font-black font-heading text-[var(--text)]">Streaming Buffer</h3>
              <p className="text-xs text-[var(--muted)] pt-1">Live skeleton + typing indicator states ready for async streams.</p>
            </div>
            <div className="space-y-1.5">
              <div className="h-2 rounded-full bg-[var(--surface2)] overflow-hidden">
                <div className="h-full w-2/3 bg-[var(--accent)] rounded-full animate-pulse" />
              </div>
            </div>
          </div>
        )}

        {modularBento.upgrades.includes('deploy-health') && (
          <div className={`${modularBento.columns === 4 ? 'md:col-span-4' : ''} card p-6 flex flex-col justify-between space-y-4 bg-[var(--surface)] border border-[var(--border)]`}>
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono font-bold text-[var(--success)]">UPGRADE · EDGE</span>
              <Server className="w-4 h-4 text-[var(--success)]" />
            </div>
            <div>
              <h3 className="text-lg font-black font-heading text-[var(--text)]">Multi-Region Status</h3>
              <p className="text-xs text-[var(--muted)] pt-1">Composable health telemetry widget added to Bento board.</p>
            </div>
            <div className="text-xs font-mono font-bold text-[var(--success)]">● 100% Healthy · 18ms p95</div>
          </div>
        )}
      </div>
    </div>
  );
};
