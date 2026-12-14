import { FALLBACK_VISUAL, TOOL_VISUALS } from './techVisuals';
import { TechLogo } from './TechLogo';

interface ToolTileProps {
  name: string;
}

/**
 * Compact horizontal badge for Technologies & Tools Used on the About page:
 * displays an official colored logo (20px) on the left and 13px tool name on the right.
 */
export function ToolTile({ name }: ToolTileProps) {
  const visual = TOOL_VISUALS[name] ?? FALLBACK_VISUAL;

  return (
    <span
      title={name}
      className="group inline-flex items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-2.5 py-1.5 font-mono text-[13px] font-medium text-[var(--text-primary)] transition-colors duration-200 hover:border-[var(--accent-primary)]/70 hover:bg-[var(--accent-soft)]/60"
    >
      <TechLogo
        visual={visual}
        sizeClassName="h-5 w-5"
        iconColorClassName="text-[var(--accent-primary)]"
      />
      <span className="leading-snug">{name}</span>
    </span>
  );
}
