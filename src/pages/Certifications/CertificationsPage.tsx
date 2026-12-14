import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Award, BookOpen, Eye } from 'lucide-react';
import { certificatesData, trainingsData } from '@/data/certifications';
import type { CertificateItem } from '@/types/portfolio';
import { useLanguage } from '@/hooks/useLanguage';
import { usePageMeta } from '@/hooks/usePageMeta';
import { tLoc } from '@/lib/localize';
import { EASE_OUT, PageWrapper, Reveal } from '@/components/ui/MotionPrimitives';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { PdfPreviewModal } from '@/components/ui/PdfPreviewModal';

type CertificateFilter = 'all' | CertificateItem['category'];

const CERTIFICATE_FILTERS: { value: CertificateFilter; labelKey: string }[] = [
  { value: 'all', labelKey: 'certifications.filters.all' },
  { value: 'technical', labelKey: 'certifications.filters.technical' },
  { value: 'academic', labelKey: 'certifications.filters.academic' },
  { value: 'volunteer', labelKey: 'certifications.filters.volunteer' },
];

export default function CertificationsPage() {
  const { t } = useTranslation();
  const { language } = useLanguage();
  const prefersReduced = useReducedMotion();
  const [activeFilter, setActiveFilter] = useState<CertificateFilter>('all');
  const [selectedCert, setSelectedCert] = useState<CertificateItem | null>(null);

  usePageMeta({
    title: t('certifications.title'),
    description: t('certifications.subtitle'),
    path: '/certifications',
  });

  const filteredCertificates = useMemo(() => {
    if (activeFilter === 'all') return certificatesData;
    return certificatesData.filter((cert) => cert.category === activeFilter);
  }, [activeFilter]);

  return (
    <PageWrapper>
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
        <Reveal immediate>
          <SectionHeading
            as="h1"
            label={t('certifications.label')}
            title={t('certifications.title')}
            subtitle={t('certifications.subtitle')}
          />
        </Reveal>

        {/* Section 1: Trainings */}
        <section className="mt-12">
          <Reveal>
            <div className="flex items-center gap-2.5 border-b border-[var(--border-subtle)] pb-3">
              <BookOpen className="h-5 w-5 text-[var(--accent-primary)]" aria-hidden="true" />
              <h2 className="text-xl sm:text-2xl font-bold text-[var(--text-primary)]">
                {t('certifications.trainingsTitle')}
              </h2>
            </div>
          </Reveal>

          <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {trainingsData.map((training, idx) => (
              <Reveal key={training.id} delay={idx * 0.08} className="h-full">
                <article className="hover-lift flex h-full flex-col rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 sm:p-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                    <span className="font-mono text-xs font-semibold leading-snug text-[var(--accent-primary)]">
                      {training.provider}
                    </span>
                    <span className="shrink-0 font-mono text-xs text-[var(--text-secondary)]">
                      {tLoc(training.period, language)}
                    </span>
                  </div>

                  <h3 className="mt-3 text-base sm:text-lg font-bold leading-snug text-[var(--text-primary)]">
                    {training.title}
                  </h3>
                  <p className="mt-1 font-mono text-xs text-[var(--text-secondary)]">
                    {tLoc(training.type, language)}
                  </p>

                  <ul className="mt-4 flex-1 list-disc space-y-2 pl-4 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {training.bullets.map((bullet, i) => (
                      <li key={i}>{tLoc(bullet, language)}</li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Section 2: Certificates Gallery */}
        <section className="mt-14">
          <Reveal>
            <div className="flex items-center gap-2.5 border-b border-[var(--border-subtle)] pb-3">
              <Award className="h-5 w-5 text-[var(--accent-primary)]" aria-hidden="true" />
              <h2 className="text-xl sm:text-2xl font-bold text-[var(--text-primary)]">
                {t('certifications.certificatesTitle')}
              </h2>
            </div>
          </Reveal>

          {/* Category Filter Bar */}
          <div
            role="group"
            aria-label={t('certifications.certificatesTitle')}
            className="mt-6 flex flex-wrap gap-2"
          >
            {CERTIFICATE_FILTERS.map((filter) => {
              const isSelected = activeFilter === filter.value;
              return (
                <button
                  key={filter.value}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setActiveFilter(filter.value)}
                  className={`btn-interactive min-h-[44px] sm:min-h-0 rounded-lg border px-3.5 py-2 font-mono text-xs font-medium cursor-pointer ${
                    isSelected
                      ? 'border-[var(--accent-primary)] bg-[var(--accent-soft)] text-[var(--accent-primary)]'
                      : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--accent-primary)]/60 hover:text-[var(--text-primary)]'
                  }`}
                >
                  {t(filter.labelKey)}
                </button>
              );
            })}
          </div>

          <motion.div
            layout={!prefersReduced}
            className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            <AnimatePresence mode="popLayout">
              {filteredCertificates.map((cert, idx) => (
                <motion.article
                  key={cert.id}
                  layout={!prefersReduced}
                  initial={prefersReduced ? false : { opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReduced ? { opacity: 0 } : { opacity: 0 }}
                  transition={{ duration: 0.35, delay: prefersReduced ? 0 : Math.min(idx, 5) * 0.06, ease: EASE_OUT }}
                  className="hover-lift group flex h-full flex-col overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]"
                >
                  {/* Element 1: Authentic Certificate Thumbnail */}
                  <div className="relative flex h-52 sm:h-56 w-full items-center justify-center overflow-hidden bg-[var(--bg-elevated)] p-3">
                    {cert.thumbnailPath && cert.filePath ? (
                      <button
                        type="button"
                        onClick={() => setSelectedCert(cert)}
                        aria-label={`${t('certifications.viewCertificate')}: ${cert.title}`}
                        className="h-full w-full cursor-pointer overflow-hidden rounded-md focus:outline-none"
                      >
                        <img
                          src={cert.thumbnailPath}
                          alt={cert.title}
                          loading="lazy"
                          decoding="async"
                          className="h-full w-full object-contain transition-transform duration-200 group-hover:scale-[1.02]"
                        />
                      </button>
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center gap-2 rounded-lg border border-dashed border-[var(--border-subtle)] bg-[var(--bg-primary)]/60 p-4 text-center">
                        <Award className="h-8 w-8 text-[var(--text-secondary)]" aria-hidden="true" />
                        <span className="font-mono text-xs text-[var(--text-secondary)]">
                          {t('certifications.noFileYet')}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Element 2 & 3: Certificate Title + Full-Width View Button */}
                  <div className="flex flex-1 flex-col justify-between gap-4 p-5">
                    <h3 className="text-base font-bold leading-snug text-[var(--text-primary)]">
                      {cert.title}
                    </h3>

                    {cert.filePath ? (
                      <button
                        type="button"
                        onClick={() => setSelectedCert(cert)}
                        className="btn-interactive inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[var(--accent-primary)] px-4 py-2.5 text-sm font-semibold text-white hover:opacity-90 cursor-pointer"
                      >
                        <Eye className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span>{t('certifications.viewCertificate')}</span>
                      </button>
                    ) : (
                      <button
                        type="button"
                        disabled
                        className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-4 py-2.5 text-sm font-semibold text-[var(--text-secondary)] opacity-60 cursor-not-allowed"
                      >
                        <Eye className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span>{t('certifications.viewCertificate')}</span>
                      </button>
                    )}
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>
        </section>

        {selectedCert && selectedCert.filePath && (
          <PdfPreviewModal
            isOpen={Boolean(selectedCert)}
            onClose={() => setSelectedCert(null)}
            title={selectedCert.title}
            subtitle={`${selectedCert.issuer} · ${tLoc(selectedCert.activityPeriod ?? selectedCert.issuedDate, language)}`}
            filePath={selectedCert.filePath}
            fileType={selectedCert.fileType}
          />
        )}
      </div>
    </PageWrapper>
  );
}
