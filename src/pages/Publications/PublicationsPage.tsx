import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  BookOpen,
  Check,
  Copy,
  Download,
  ExternalLink,
  FileCheck,
  FileText,
} from 'lucide-react';
import { publicationsData } from '@/data/publications';
import { useLanguage } from '@/hooks/useLanguage';
import { usePageMeta } from '@/hooks/usePageMeta';
import { tLoc } from '@/lib/localize';
import { PageWrapper, Reveal } from '@/components/ui/MotionPrimitives';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Badge } from '@/components/ui/Badge';
import { PdfPreviewModal } from '@/components/ui/PdfPreviewModal';

export default function PublicationsPage() {
  const { t } = useTranslation();
  const { language } = useLanguage();

  const [previewDoc, setPreviewDoc] = useState<{
    title: string;
    subtitle: string;
    path: string;
  } | null>(null);
  const [citationMode, setCitationMode] = useState<'apa' | 'bibtex'>('apa');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  usePageMeta({
    title: t('publications.title'),
    description: t('publications.subtitle'),
    path: '/publications',
  });

  const handleCopyCitation = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId(null), 2000);
    } catch {
      // Fallback ignored if clipboard permission denied
    }
  };

  return (
    <PageWrapper>
      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
        <Reveal immediate>
          <SectionHeading
            as="h1"
            label={t('publications.label')}
            title={t('publications.title')}
            subtitle={t('publications.subtitle')}
          />
        </Reveal>

        <div className="mt-10 space-y-10">
          {publicationsData.map((pub) => {
            const activeCitation = citationMode === 'apa' ? pub.citationApa : pub.citationBibtex;

            return (
              <Reveal key={pub.id}>
                <article className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-8">
                  {/* Metadata Badges */}
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant="accent">{pub.journal}</Badge>
                    <Badge>
                      Vol. {pub.volume}, No. {pub.number}
                    </Badge>
                    <Badge variant="outline">
                      {t('publications.pages')}: {pub.pages}
                    </Badge>
                    <Badge variant="outline">{tLoc(pub.accreditation, language)}</Badge>
                    <Badge variant="muted">{tLoc(pub.publishedDate, language)}</Badge>
                  </div>

                  <h2 className="mt-4 text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-primary)]">
                    {pub.title}
                  </h2>

                  <p className="mt-2 font-mono text-xs sm:text-sm text-[var(--accent-primary)]">
                    {t('publications.authorPosition')}: {tLoc(pub.authorPosition, language)}
                  </p>

                  {/* Authors */}
                  <div className="mt-4">
                    <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                      {t('publications.authors')}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-[var(--text-primary)]">
                      {pub.authors.map((author, i) => (
                        <span key={author}>
                          <span
                            className={
                              author === 'Muhammad Fikry'
                                ? 'font-bold text-[var(--accent-primary)] underline decoration-[var(--accent-primary)]/40 underline-offset-4'
                                : ''
                            }
                          >
                            {author}
                          </span>
                          {i < pub.authors.length - 1 ? ', ' : ''}
                        </span>
                      ))}
                    </p>
                  </div>

                  {/* Abstract (Single Column Full Width) */}
                  <Reveal>
                    <div className="mt-6 border-t border-[var(--border-subtle)] pt-6">
                      <h3 className="flex items-center gap-2 text-base font-bold text-[var(--text-primary)]">
                        <BookOpen className="h-4 w-4 text-[var(--accent-primary)]" aria-hidden="true" />
                        <span>{t('publications.abstract')}</span>
                      </h3>
                      <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[var(--text-secondary)]">
                        {tLoc(pub.abstract, language)}
                      </p>
                    </div>
                  </Reveal>

                  {/* Contribution (Single Column Below Abstract) */}
                  <Reveal>
                    <div className="mt-6 border-t border-[var(--border-subtle)] pt-6">
                      <h3 className="text-base font-bold text-[var(--text-primary)]">
                        {t('publications.contribution')}
                      </h3>
                      <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-[var(--text-secondary)]">
                        {pub.contribution.map((item, idx) => (
                          <li key={idx}>{tLoc(item, language)}</li>
                        ))}
                      </ul>
                    </div>
                  </Reveal>

                  {/* Publication Documents (Article PDF & LoA) */}
                  <Reveal>
                    <div className="mt-6 border-t border-[var(--border-subtle)] pt-6">
                      <h3 className="text-base font-bold text-[var(--text-primary)]">
                        {t('publications.documentsTitle')}
                      </h3>

                      <div className="mt-4 grid gap-4 md:grid-cols-2">
                        {/* Article PDF */}
                        <div className="flex flex-col justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-4">
                          <div>
                            <div className="flex items-center gap-2">
                              <FileText className="h-4 w-4 text-[var(--accent-primary)]" aria-hidden="true" />
                              <h4 className="text-sm font-bold text-[var(--text-primary)]">
                                {t('publications.articleLabel')}
                              </h4>
                            </div>
                            <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                              {t('publications.articleDesc')}
                            </p>
                          </div>

                          <div className="mt-4 flex flex-wrap gap-2">
                            <button
                              type="button"
                              onClick={() =>
                                setPreviewDoc({
                                  title: pub.title,
                                  subtitle: `${pub.journal} Vol. ${pub.volume} No. ${pub.number}`,
                                  path: pub.articlePdfPath,
                                })
                              }
                              className="btn-interactive inline-flex min-h-[44px] sm:min-h-0 items-center gap-1.5 rounded-md bg-[var(--accent-primary)] px-3.5 py-2 sm:px-3 sm:py-1.5 text-xs font-semibold text-white hover:opacity-90 cursor-pointer"
                            >
                              <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>{t('publications.readArticle')}</span>
                            </button>
                            <a
                              href={pub.articlePdfPath}
                              download
                              className="btn-interactive inline-flex min-h-[44px] sm:min-h-0 items-center gap-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-2 sm:px-3 sm:py-1.5 text-xs font-medium text-[var(--text-primary)] hover:border-[var(--accent-primary)]"
                            >
                              <Download className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>{t('common.downloadPdf')}</span>
                            </a>
                          </div>
                        </div>

                        {/* Letter of Acceptance */}
                        <div className="flex flex-col justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-4">
                          <div>
                            <div className="flex items-center gap-2">
                              <FileCheck className="h-4 w-4 text-[var(--accent-primary)]" aria-hidden="true" />
                              <h4 className="text-sm font-bold text-[var(--text-primary)]">
                                {t('publications.loaLabel')}
                              </h4>
                            </div>
                            <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                              {t('publications.loaDesc')}
                            </p>
                          </div>

                          <div className="mt-4 flex flex-wrap gap-2">
                            <button
                              type="button"
                              onClick={() =>
                                setPreviewDoc({
                                  title: `Letter of Acceptance — ${pub.title}`,
                                  subtitle: `${pub.journal} (${tLoc(pub.publishedDate, language)})`,
                                  path: pub.loaPdfPath,
                                })
                              }
                              className="btn-interactive inline-flex min-h-[44px] sm:min-h-0 items-center gap-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-2 sm:px-3 sm:py-1.5 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent-primary)] cursor-pointer"
                            >
                              <FileCheck className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>{t('publications.viewLoa')}</span>
                            </button>
                            <a
                              href={pub.loaPdfPath}
                              download
                              className="btn-interactive inline-flex min-h-[44px] sm:min-h-0 items-center gap-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-2 sm:px-3 sm:py-1.5 text-xs font-medium text-[var(--text-primary)] hover:border-[var(--accent-primary)]"
                            >
                              <Download className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>{t('common.downloadPdf')}</span>
                            </a>
                          </div>
                        </div>
                      </div>
                    </div>
                  </Reveal>

                  {/* Citation & Official Link */}
                  <Reveal>
                    <div className="mt-6 border-t border-[var(--border-subtle)] pt-6">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-xs font-semibold text-[var(--text-secondary)]">
                            {t('publications.citationLabel')}:
                          </span>
                          <div className="inline-flex rounded-md border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-0.5">
                            {(['apa', 'bibtex'] as const).map((mode) => (
                              <button
                                key={mode}
                                type="button"
                                onClick={() => setCitationMode(mode)}
                                className={`btn-interactive rounded px-2.5 py-1 font-mono text-xs font-medium uppercase cursor-pointer ${
                                  citationMode === mode
                                    ? 'bg-[var(--accent-soft)] text-[var(--accent-primary)]'
                                    : 'text-[var(--text-secondary)]'
                                }`}
                              >
                                {mode}
                              </button>
                            ))}
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-2">
                          {pub.officialUrl && (
                            <a
                              href={pub.officialUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="btn-interactive inline-flex items-center gap-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3 py-1.5 text-xs font-medium text-[var(--text-primary)] hover:border-[var(--accent-primary)]"
                            >
                              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>{t('publications.viewPublication')}</span>
                            </a>
                          )}

                          <button
                            type="button"
                            onClick={() => void handleCopyCitation(pub.id, activeCitation)}
                            className="btn-interactive inline-flex min-h-[44px] sm:min-h-0 items-center gap-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3.5 py-2 sm:px-3 sm:py-1.5 text-xs font-medium text-[var(--text-primary)] hover:border-[var(--accent-primary)] cursor-pointer"
                          >
                            {copiedId === pub.id ? (
                              <>
                                <Check className="h-3.5 w-3.5 text-[var(--accent-primary)]" aria-hidden="true" />
                                <span className="text-[var(--accent-primary)]">{t('publications.citationCopied')}</span>
                              </>
                            ) : (
                              <>
                                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                                <span>{t('publications.copyCitation')}</span>
                              </>
                            )}
                          </button>
                        </div>
                      </div>

                      <pre className="mt-3 overflow-x-auto rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-3.5 font-mono text-xs leading-relaxed text-[var(--text-secondary)] whitespace-pre-wrap">
                        {activeCitation}
                      </pre>
                    </div>
                  </Reveal>
                </article>
              </Reveal>
            );
          })}
        </div>

        {previewDoc && (
          <PdfPreviewModal
            isOpen={Boolean(previewDoc)}
            onClose={() => setPreviewDoc(null)}
            title={previewDoc.title}
            subtitle={previewDoc.subtitle}
            filePath={previewDoc.path}
          />
        )}
      </div>
    </PageWrapper>
  );
}
