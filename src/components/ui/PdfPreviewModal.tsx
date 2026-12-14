import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Download, ExternalLink, FileText, X } from 'lucide-react';

interface PdfPreviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  filePath: string;
  fileType?: 'pdf' | 'image';
}

export function PdfPreviewModal({
  isOpen,
  onClose,
  title,
  subtitle,
  filePath,
  fileType = 'pdf',
}: PdfPreviewModalProps) {
  const { t } = useTranslation();
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={title}
          initial={prefersReduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:p-6 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="flex h-[88dvh] w-full max-w-5xl flex-col overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-3 sm:px-6">
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <FileText className="h-4 w-4 shrink-0 text-[var(--accent-primary)]" aria-hidden="true" />
                  <h3 className="truncate text-sm sm:text-base font-semibold text-[var(--text-primary)]">
                    {title}
                  </h3>
                </div>
                {subtitle && (
                  <p className="mt-0.5 truncate font-mono text-xs text-[var(--text-secondary)]">
                    {subtitle}
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <a
                  href={filePath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-interactive inline-flex min-h-[44px] sm:min-h-0 items-center gap-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3 py-2 sm:py-1.5 text-xs font-medium text-[var(--text-primary)] hover:border-[var(--accent-primary)]"
                >
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{t('common.openPdf')}</span>
                </a>
                <a
                  href={filePath}
                  download
                  className="btn-interactive inline-flex min-h-[44px] sm:min-h-0 items-center gap-1.5 rounded-md bg-[var(--accent-primary)] px-3 py-2 sm:py-1.5 text-xs font-semibold text-white hover:opacity-90"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{t('common.downloadPdf')}</span>
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label={t('common.close')}
                  className="btn-interactive inline-flex h-11 w-11 sm:h-8 sm:w-8 items-center justify-center rounded-md border border-[var(--border-subtle)] bg-[var(--bg-primary)] text-[var(--text-primary)] hover:border-[var(--accent-primary)] cursor-pointer"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-auto bg-[var(--bg-surface)] p-2 sm:p-4">
              {fileType === 'image' ? (
                <div className="flex h-full items-center justify-center">
                  <img
                    src={filePath}
                    alt={title}
                    className="max-h-full max-w-full rounded-lg object-contain shadow-sm"
                  />
                </div>
              ) : (
                <iframe
                  src={filePath}
                  title={title}
                  loading="lazy"
                  className="h-full w-full rounded-lg border border-[var(--border-subtle)] bg-white"
                />
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
