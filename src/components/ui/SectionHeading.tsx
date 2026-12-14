import type { ReactNode } from 'react';

interface SectionHeadingProps {
  label: string;
  title: string;
  subtitle?: string;
  as?: 'h1' | 'h2';
  action?: ReactNode;
  className?: string;
}

export function SectionHeading({
  label,
  title,
  subtitle,
  as = 'h2',
  action,
  className = '',
}: SectionHeadingProps) {
  const HeadingTag = as;

  return (
    <div className={`flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between ${className}`}>
      <div className="max-w-3xl">
        <p className="font-mono text-xs sm:text-sm font-medium tracking-wide text-[var(--accent-primary)] mb-1.5">
          {label}
        </p>
        <HeadingTag
          className={
            as === 'h1'
              ? 'text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)]'
              : 'text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-primary)]'
          }
        >
          {title}
        </HeadingTag>
        {subtitle && (
          <p className="mt-2 text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]">
            {subtitle}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
