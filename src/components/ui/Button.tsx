import React from 'react';
import { clsx } from 'clsx';

interface ButtonBaseProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  size?: 'sm' | 'md' | 'lg';
}

const SIZE_CLASSES = {
  sm: 'min-h-[38px] sm:min-h-[36px] px-3 py-1.5 text-xs',
  md: 'min-h-[44px] px-4 py-2 text-sm',
  lg: 'min-h-[44px] px-5 py-2.5 text-sm',
};

const FOCUS_RING =
  'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]';

export const PrimaryButton: React.FC<ButtonBaseProps> = ({
  size = 'md',
  className,
  children,
  type = 'button',
  ...props
}) => (
  <button
    type={type}
    className={clsx(
      'inline-flex items-center justify-center gap-2 rounded-[10px] font-semibold bg-[var(--color-accent)] hover:bg-[var(--color-accent-hover)] text-white transition-colors duration-150 disabled:opacity-50 disabled:pointer-events-none cursor-pointer',
      SIZE_CLASSES[size],
      FOCUS_RING,
      className
    )}
    {...props}
  >
    {children}
  </button>
);

export const SecondaryButton: React.FC<ButtonBaseProps> = ({
  size = 'md',
  className,
  children,
  type = 'button',
  ...props
}) => (
  <button
    type={type}
    className={clsx(
      'inline-flex items-center justify-center gap-2 rounded-[10px] font-medium bg-[var(--color-surface)] hover:bg-[var(--color-surface-muted)] text-[var(--color-ink)] border border-[var(--color-border-strong)] transition-colors duration-150 disabled:opacity-50 disabled:pointer-events-none cursor-pointer',
      SIZE_CLASSES[size],
      FOCUS_RING,
      className
    )}
    {...props}
  >
    {children}
  </button>
);

export const GhostButton: React.FC<ButtonBaseProps> = ({
  size = 'md',
  className,
  children,
  type = 'button',
  ...props
}) => (
  <button
    type={type}
    className={clsx(
      'inline-flex items-center justify-center gap-2 rounded-[10px] font-medium text-[var(--color-ink-secondary)] hover:text-[var(--color-ink)] hover:bg-[var(--color-surface-muted)] transition-colors duration-150 disabled:opacity-50 disabled:pointer-events-none cursor-pointer',
      SIZE_CLASSES[size],
      FOCUS_RING,
      className
    )}
    {...props}
  >
    {children}
  </button>
);

export const IconButton: React.FC<ButtonBaseProps & { 'aria-label': string }> = ({
  className,
  children,
  type = 'button',
  ...props
}) => (
  <button
    type={type}
    className={clsx(
      'inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-[10px] text-[var(--color-ink-secondary)] hover:text-[var(--color-ink)] hover:bg-[var(--color-surface-muted)] border border-transparent hover:border-[var(--color-border)] transition-colors duration-150 disabled:opacity-40 disabled:pointer-events-none cursor-pointer',
      FOCUS_RING,
      className
    )}
    {...props}
  >
    {children}
  </button>
);
