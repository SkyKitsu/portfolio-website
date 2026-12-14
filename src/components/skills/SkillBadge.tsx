import type { SkillLevel } from '@/types/portfolio';
import { FALLBACK_VISUAL, SKILL_VISUALS } from './techVisuals';
import { TechLogo } from './TechLogo';

interface SkillBadgeProps {
  skillId: string;
  label: string;
  level: SkillLevel;
}

export function SkillBadge({ skillId, label, level }: SkillBadgeProps) {
  const visual = SKILL_VISUALS[skillId] ?? FALLBACK_VISUAL;
  const isIntermediate = level === 'intermediate';

  return (
    <span
      className={`group inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 font-mono text-xs font-medium transition-colors duration-200 ${
        isIntermediate
          ? 'border-[var(--accent-primary)]/35 bg-[var(--accent-soft)] text-[var(--accent-primary)] hover:border-[var(--accent-primary)]/70'
          : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--accent-primary)]/70 hover:bg-[var(--accent-soft)]/50'
      }`}
    >
      <TechLogo
        visual={visual}
        sizeClassName="h-[18px] w-[18px]"
        iconColorClassName={isIntermediate ? 'text-[var(--accent-primary)]' : 'text-[var(--text-secondary)] group-hover:text-[var(--accent-primary)] transition-colors'}
      />
      <span>{label}</span>
    </span>
  );
}
