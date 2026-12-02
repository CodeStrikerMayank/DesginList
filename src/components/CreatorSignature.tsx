import React from 'react';

interface CreatorSignatureProps {
  variant?: 'footer' | 'watermark';
}

const GITHUB_URL = 'https://github.com/CodeStrikerMayank/DesginList';

export const CreatorSignature: React.FC<CreatorSignatureProps> = ({ variant = 'footer' }) => {
  if (variant === 'watermark') {
    return (
      <a
        href={GITHUB_URL}
        target="_blank"
        rel="noopener noreferrer"
        title="StyleLab: Built & designed by Mayank"
        className="fixed bottom-3.5 right-4 z-30 inline-flex items-center gap-2 min-h-[44px] px-3 py-1.5 rounded-full bg-[var(--color-surface)]/95 hover:bg-[var(--color-surface-muted)] border border-[var(--color-border-strong)] text-xs text-[var(--color-ink-secondary)] hover:text-[var(--color-ink)] transition-colors shadow-sm select-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--color-accent)]"
      >
        <span className="w-5 h-5 rounded-full bg-[var(--color-ink)] text-[var(--color-canvas)] text-[10px] font-bold flex items-center justify-center">
          M
        </span>
        <span className="tracking-tight">
          by <strong className="font-semibold text-[var(--color-ink)]">Mayank</strong>
        </span>
      </a>
    );
  }

  return (
    <div className="inline-flex flex-wrap items-center justify-center sm:justify-start gap-2.5">
      <a
        href={GITHUB_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="group inline-flex items-center gap-2 min-h-[36px] px-3 py-1 rounded-[10px] bg-[var(--color-surface)] hover:bg-[var(--color-surface-muted)] border border-[var(--color-border)] hover:border-[var(--color-border-strong)] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--color-accent)]"
        title="View Mayank's DesignList / StyleLab repository"
      >
        <span className="w-4 h-4 rounded-full bg-[var(--color-ink)] text-[var(--color-canvas)] text-[9px] font-bold flex items-center justify-center">
          M
        </span>
        <span className="text-xs text-[var(--color-ink-secondary)] group-hover:text-[var(--color-ink)] transition-colors">
          Crafted by <strong className="font-semibold text-[var(--color-ink)]">Mayank</strong>
        </span>
        <span className="text-[var(--color-border-strong)] hidden sm:inline">·</span>
        <span className="text-xs text-[var(--color-ink-muted)] group-hover:text-[var(--color-ink-secondary)] transition-colors hidden sm:inline">
          Design Systems &amp; Living Theme Engine
        </span>
      </a>
    </div>
  );
};
