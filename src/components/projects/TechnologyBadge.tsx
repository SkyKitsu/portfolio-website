import { FALLBACK_VISUAL, TOOL_VISUALS } from '@/components/skills/techVisuals';
import { TechLogo } from '@/components/skills/TechLogo';

interface TechnologyBadgeProps {
  name: string;
  size?: 'sm' | 'md';
}

/**
 * Reusable technology badge rendering an official colored SVG logo (or representative Lucide icon)
 * on the left of the technology name, consistent in both Light Mode and Dark Mode.
 */
export function TechnologyBadge({ name, size = 'md' }: TechnologyBadgeProps) {
  const visual = TOOL_VISUALS[name] ?? FALLBACK_VISUAL;
  const isCompact = size === 'sm';

  return (
    <span
      className={`inline-flex items-center rounded-md border border-[var(--border-subtle)] bg-[var(--bg-primary)] font-mono font-medium text-[var(--text-primary)] transition-colors duration-200 hover:border-[var(--accent-primary)]/70 hover:bg-[var(--accent-soft)]/50 ${
        isCompact ? 'gap-1.5 px-2 py-0.5 text-[11px]' : 'gap-2 px-2.5 py-1 text-xs'
      }`}
    >
      <TechLogo
        visual={visual}
        sizeClassName={isCompact ? 'h-4 w-4' : 'h-[18px] w-[18px]'}
        iconColorClassName="text-[var(--accent-primary)]"
      />
      <span>{name}</span>
    </span>
  );
}
