import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ArrowLeft, FolderGit2 } from 'lucide-react';
import { usePageMeta } from '@/hooks/usePageMeta';
import { PageWrapper } from '@/components/ui/MotionPrimitives';

export default function NotFoundPage() {
  const { t } = useTranslation();

  usePageMeta({
    title: `404 — ${t('notFound.title')}`,
    description: t('notFound.description'),
    path: '/404',
  });

  return (
    <PageWrapper>
      <div className="mx-auto flex min-h-[60vh] max-w-2xl flex-col items-center justify-center px-4 py-20 text-center sm:px-6">
        <p className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1 font-mono text-sm font-semibold text-[var(--accent-primary)]">
          status: {t('notFound.code')}
        </p>
        <h1 className="mt-5 text-3xl sm:text-4xl font-extrabold tracking-tight text-[var(--text-primary)]">
          {t('notFound.title')}
        </h1>
        <p className="mt-3 text-base text-[var(--text-secondary)]">
          {t('notFound.description')}
        </p>

        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-lg bg-[var(--accent-primary)] px-4 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>{t('notFound.backHome')}</span>
          </Link>
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-2.5 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)]"
          >
            <FolderGit2 className="h-4 w-4" aria-hidden="true" />
            <span>{t('notFound.browseProjects')}</span>
          </Link>
        </div>
      </div>
    </PageWrapper>
  );
}
