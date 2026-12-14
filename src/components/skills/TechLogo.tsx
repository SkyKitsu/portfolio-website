import type { VisualBrand } from './techVisuals';

interface TechLogoProps {
  visual: VisualBrand;
  sizeClassName?: string;
  iconColorClassName?: string;
}

/**
 * Renders either a local multi-color SVG logo (with automatic Light/Dark variant switching)
 * or a clean Lucide icon without altering official brand colors.
 */
export function TechLogo({
  visual,
  sizeClassName = 'h-5 w-5',
  iconColorClassName = 'text-[var(--accent-primary)]',
}: TechLogoProps) {
  if (visual.kind === 'svg') {
    if (visual.darkSrc) {
      return (
        <span className={`inline-flex shrink-0 items-center justify-center ${sizeClassName}`} aria-hidden="true">
          <img
            src={visual.src}
            alt=""
            className="block h-full w-full object-contain dark:hidden"
          />
          <img
            src={visual.darkSrc}
            alt=""
            className="hidden h-full w-full object-contain dark:block"
          />
        </span>
      );
    }

    return (
      <span className={`inline-flex shrink-0 items-center justify-center ${sizeClassName}`} aria-hidden="true">
        <img
          src={visual.src}
          alt=""
          className="h-full w-full object-contain"
        />
      </span>
    );
  }

  const IconComponent = visual.icon;
  return (
    <span className={`inline-flex shrink-0 items-center justify-center ${sizeClassName}`} aria-hidden="true">
      <IconComponent className={`h-full w-full ${iconColorClassName}`} />
    </span>
  );
}
