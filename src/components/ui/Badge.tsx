import type { ReactNode } from 'react';

interface BadgeProps {
  children: ReactNode;
  variant?: 'default' | 'accent' | 'outline' | 'muted';
  className?: string;
}

export function Badge({ children, variant = 'default', className = '' }: BadgeProps) {
  const variantClasses = {
    default:
      'bg-[var(--bg-surface)] text-[var(--text-primary)] border border-[var(--border-subtle)]',
    accent:
      'bg-[var(--accent-soft)] text-[var(--accent-primary)] border border-[var(--accent-primary)]/25',
    outline:
      'bg-transparent text-[var(--text-secondary)] border border-[var(--border-subtle)]',
    muted:
      'bg-[var(--bg-elevated)] text-[var(--text-secondary)] border border-[var(--border-subtle)]',
  }[variant];

  return (
    <span
      className={`inline-flex items-center gap-1 rounded-md px-2.5 py-0.5 font-mono text-xs font-medium leading-5 ${variantClasses} ${className}`}
    >
      {children}
    </span>
  );
}
