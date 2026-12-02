import React from 'react';
import { clsx } from 'clsx';

export const Panel: React.FC<{
  children: React.ReactNode;
  className?: string;
  muted?: boolean;
}> = ({ children, className, muted = false }) => (
  <div
    className={clsx(
      'rounded-[14px] border border-[var(--color-border)]',
      muted ? 'bg-[var(--color-surface-muted)]' : 'bg-[var(--color-surface)]',
      className
    )}
  >
    {children}
  </div>
);

export const StudioBadge: React.FC<{
  children: React.ReactNode;
  tone?: 'neutral' | 'accent' | 'success' | 'warning';
  className?: string;
}> = ({ children, tone = 'neutral', className }) => {
  const toneClasses = {
    neutral:
      'bg-[var(--color-surface-muted)] text-[var(--color-ink-secondary)] border-[var(--color-border)]',
    accent:
      'bg-[var(--color-accent-soft)] text-[var(--color-accent-ink)] border-[var(--color-accent)]/25',
    success:
      'bg-[var(--color-success)]/10 text-[var(--color-success)] border-[var(--color-success)]/25',
    warning:
      'bg-[var(--color-warning)]/10 text-[var(--color-warning)] border-[var(--color-warning)]/25',
  }[tone];

  return (
    <span
      className={clsx(
        'inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md border text-[11px] font-medium',
        toneClasses,
        className
      )}
    >
      {children}
    </span>
  );
};

export const EmptyState: React.FC<{
  title: string;
  description: string;
  action?: React.ReactNode;
  secondaryAction?: React.ReactNode;
}> = ({ title, description, action, secondaryAction }) => (
  <div className="rounded-[16px] border border-[var(--color-border)] bg-[var(--color-surface)] p-8 sm:p-12 text-center max-w-lg mx-auto space-y-4">
    <div className="space-y-2">
      <h3 className="text-lg font-semibold text-[var(--color-ink)]">{title}</h3>
      <p className="text-sm text-[var(--color-ink-secondary)] leading-relaxed">{description}</p>
    </div>
    {(action || secondaryAction) && (
      <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
        {action}
        {secondaryAction}
      </div>
    )}
  </div>
);
