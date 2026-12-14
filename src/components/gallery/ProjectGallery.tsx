import { useState } from 'react';
import { Expand } from 'lucide-react';
import type { ProjectAsset } from '@/types/portfolio';
import { useLanguage } from '@/hooks/useLanguage';
import { tLoc } from '@/lib/localize';
import { StaggerContainer, StaggerItem } from '@/components/ui/MotionPrimitives';
import { GalleryLightbox } from './GalleryLightbox';

interface ProjectGalleryProps {
  items: ProjectAsset[];
}

export function ProjectGallery({ items }: ProjectGalleryProps) {
  const { language } = useLanguage();
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <>
      <StaggerContainer staggerStep={0.08} className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => {
          const isMobile = item.variant === 'mobile';
          const isPortrait = item.variant === 'portrait';
          const isDiagram = item.variant === 'diagram';

          return (
            <StaggerItem key={item.id}>
              <figure
                className="hover-lift group flex h-full flex-col overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]"
              >
                <button
                  type="button"
                  onClick={() => setActiveIndex(items.indexOf(item))}
                  className="relative flex flex-1 items-center justify-center overflow-hidden bg-[var(--bg-elevated)] p-3 cursor-zoom-in focus:outline-none"
                  aria-label={tLoc(item.caption, language)}
                >
                  {isMobile ? (
                    /* Non-overlapping slim Android frame that preserves entire screenshot */
                    <div className="mx-auto w-44 sm:w-48 overflow-hidden rounded-[1.25rem] border-[3px] border-[var(--border-subtle)] bg-black p-1 shadow-sm">
                      <img
                        src={item.src}
                        alt={tLoc(item.alt, language)}
                        loading="lazy"
                        className="aspect-[9/19] w-full rounded-[0.95rem] object-contain bg-white"
                      />
                    </div>
                  ) : (
                    <img
                      src={item.src}
                      alt={tLoc(item.alt, language)}
                      loading="lazy"
                      className={`w-full rounded-md transition-transform duration-200 group-hover:scale-[1.02] ${
                        isDiagram
                          ? 'h-56 object-contain bg-white p-1'
                          : isPortrait
                            ? 'h-64 object-contain'
                            : 'h-56 object-contain bg-[var(--bg-primary)]'
                      }`}
                    />
                  )}

                  <span
                    aria-hidden="true"
                    className="absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-md border border-[var(--border-subtle)] bg-[var(--bg-primary)]/90 text-[var(--text-secondary)] opacity-0 shadow-sm transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
                  >
                    <Expand className="h-4 w-4" />
                  </span>
                </button>

                <figcaption className="border-t border-[var(--border-subtle)] px-3.5 py-2.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                  {tLoc(item.caption, language)}
                </figcaption>
              </figure>
            </StaggerItem>
          );
        })}
      </StaggerContainer>

      <GalleryLightbox
        items={items}
        activeIndex={activeIndex}
        onClose={() => setActiveIndex(null)}
        onChangeIndex={setActiveIndex}
      />
    </>
  );
}
