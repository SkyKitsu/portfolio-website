import { useCallback, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ChevronLeft, ChevronRight, RotateCcw, X, ZoomIn, ZoomOut } from 'lucide-react';
import type { ProjectAsset } from '@/types/portfolio';
import { useLanguage } from '@/hooks/useLanguage';
import { tLoc } from '@/lib/localize';

interface GalleryLightboxProps {
  items: ProjectAsset[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
}

export function GalleryLightbox({
  items,
  activeIndex,
  onClose,
  onChangeIndex,
}: GalleryLightboxProps) {
  const { t } = useTranslation();
  const { language } = useLanguage();
  const prefersReduced = useReducedMotion();
  const [zoom, setZoom] = useState(1);

  const isOpen = activeIndex !== null && items[activeIndex] !== undefined;
  const activeItem = activeIndex !== null ? items[activeIndex] : null;

  useEffect(() => {
    setZoom(1);
  }, [activeIndex]);

  const handlePrev = useCallback(() => {
    if (activeIndex === null) return;
    onChangeIndex((activeIndex - 1 + items.length) % items.length);
  }, [activeIndex, items.length, onChangeIndex]);

  const handleNext = useCallback(() => {
    if (activeIndex === null) return;
    onChangeIndex((activeIndex + 1) % items.length);
  }, [activeIndex, items.length, onChangeIndex]);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowLeft' && items.length > 1) {
        handlePrev();
      } else if (e.key === 'ArrowRight' && items.length > 1) {
        handleNext();
      } else if (e.key === '+' || e.key === '=') {
        setZoom((z) => Math.min(2.5, Number((z + 0.25).toFixed(2))));
      } else if (e.key === '-') {
        setZoom((z) => Math.max(1, Number((z - 0.25).toFixed(2))));
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, items.length, onClose, handlePrev, handleNext]);

  return (
    <AnimatePresence>
      {isOpen && activeItem && activeIndex !== null && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={tLoc(activeItem.caption, language)}
          initial={prefersReduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex flex-col bg-black/88 backdrop-blur-sm text-white"
          onClick={onClose}
        >
          {/* Top Bar */}
          <div
            className="flex items-center justify-between gap-4 border-b border-white/10 px-4 py-3 sm:px-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="font-mono text-xs sm:text-sm text-white/80">
              {activeIndex + 1} / {items.length}
            </div>

            <div className="flex items-center gap-1.5 sm:gap-2">
              <button
                type="button"
                onClick={() => setZoom((z) => Math.max(1, Number((z - 0.25).toFixed(2))))}
                aria-label={t('common.zoomOut')}
                disabled={zoom <= 1}
                className="btn-interactive inline-flex h-11 w-11 sm:h-9 sm:w-9 items-center justify-center rounded-md border border-white/15 bg-white/10 text-white hover:bg-white/20 disabled:opacity-40 cursor-pointer"
              >
                <ZoomOut className="h-4 w-4" aria-hidden="true" />
              </button>
              <span className="min-w-[3rem] text-center font-mono text-xs text-white/80">
                {Math.round(zoom * 100)}%
              </span>
              <button
                type="button"
                onClick={() => setZoom((z) => Math.min(2.5, Number((z + 0.25).toFixed(2))))}
                aria-label={t('common.zoomIn')}
                disabled={zoom >= 2.5}
                className="btn-interactive inline-flex h-11 w-11 sm:h-9 sm:w-9 items-center justify-center rounded-md border border-white/15 bg-white/10 text-white hover:bg-white/20 disabled:opacity-40 cursor-pointer"
              >
                <ZoomIn className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => setZoom(1)}
                aria-label={t('common.resetZoom')}
                className="btn-interactive inline-flex h-11 w-11 sm:h-9 sm:w-9 items-center justify-center rounded-md border border-white/15 bg-white/10 text-white hover:bg-white/20 cursor-pointer"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={onClose}
                aria-label={t('common.close')}
                className="btn-interactive ml-1 inline-flex h-11 w-11 sm:h-9 sm:w-9 items-center justify-center rounded-md border border-white/20 bg-white/15 text-white hover:bg-white/25 cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Image Viewport */}
          <div
            className="relative flex flex-1 items-center justify-center overflow-auto p-4 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            {items.length > 1 && (
              <button
                type="button"
                onClick={handlePrev}
                aria-label={t('common.previous')}
                className="btn-interactive fixed left-2 sm:left-6 top-1/2 z-10 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-black/60 text-white hover:bg-black/80 cursor-pointer"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
            )}

            <motion.div
              key={activeItem.id}
              initial={prefersReduced ? false : { opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="flex items-center justify-center"
            >
              <img
                src={activeItem.src}
                alt={tLoc(activeItem.alt, language)}
                style={{ transform: `scale(${zoom})`, transformOrigin: 'center center' }}
                className="max-h-[74dvh] max-w-full rounded-lg bg-white/5 object-contain transition-transform duration-150"
              />
            </motion.div>

            {items.length > 1 && (
              <button
                type="button"
                onClick={handleNext}
                aria-label={t('common.next')}
                className="btn-interactive fixed right-2 sm:right-6 top-1/2 z-10 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-black/60 text-white hover:bg-black/80 cursor-pointer"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            )}
          </div>

          {/* Caption Bar */}
          <div
            className="border-t border-white/10 bg-black/60 px-4 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] text-center sm:px-6"
            onClick={(e) => e.stopPropagation()}
          >
            <p className="mx-auto max-w-3xl text-xs sm:text-sm text-white/90">
              {tLoc(activeItem.caption, language)}
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
