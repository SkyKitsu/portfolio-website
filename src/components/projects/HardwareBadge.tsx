import { useState } from 'react';
import {
  FALLBACK_HARDWARE_ICON,
  HARDWARE_COMPONENT_VISUALS,
} from '@/components/skills/techVisuals';

interface HardwareBadgeProps {
  name: string;
}

/**
 * Hardware component badge showing a clean local component photograph thumbnail
 * (or representative Lucide icon fallback) to the left of the component name.
 */
export function HardwareBadge({ name }: HardwareBadgeProps) {
  const [imgError, setImgError] = useState(false);
  const visual = HARDWARE_COMPONENT_VISUALS[name];
  const FallbackIcon = visual?.kind === 'lucide' ? visual.icon : FALLBACK_HARDWARE_ICON;
  const showImage = visual?.kind === 'image' && !imgError;

  return (
    <span className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-1.5 font-mono text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)]/60">
      {showImage ? (
        <span
          aria-hidden="true"
          className="inline-flex h-6 w-6 shrink-0 items-center justify-center overflow-hidden rounded border border-[var(--border-subtle)]/60 bg-white p-0.5"
        >
          <img
            src={visual.src}
            alt=""
            onError={() => setImgError(true)}
            className="h-full w-full object-contain"
          />
        </span>
      ) : (
        <span
          aria-hidden="true"
          className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded border border-[var(--border-subtle)] bg-[var(--bg-primary)] text-[var(--accent-primary)]"
        >
          <FallbackIcon className="h-3.5 w-3.5" />
        </span>
      )}
      <span>{name}</span>
    </span>
  );
}
