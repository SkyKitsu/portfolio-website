import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { projectsData } from '@/data/projects';
import type { ProjectCategory } from '@/types/portfolio';
import { usePageMeta } from '@/hooks/usePageMeta';
import { EASE_OUT, PageWrapper, Reveal } from '@/components/ui/MotionPrimitives';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ProjectCard } from '@/components/projects/ProjectCard';

type FilterValue = 'all' | ProjectCategory;

const FILTER_OPTIONS: { value: FilterValue; labelKey: string }[] = [
  { value: 'all', labelKey: 'projects.filters.all' },
  { value: 'web', labelKey: 'projects.filters.web' },
  { value: 'mobile', labelKey: 'projects.filters.mobile' },
  { value: 'iot', labelKey: 'projects.filters.iot' },
  { value: 'uiux', labelKey: 'projects.filters.uiux' },
];

export default function ProjectsPage() {
  const { t } = useTranslation();
  const prefersReduced = useReducedMotion();
  const [activeFilter, setActiveFilter] = useState<FilterValue>('all');

  usePageMeta({
    title: t('projects.title'),
    description: t('projects.subtitle'),
    path: '/projects',
  });

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'all') return projectsData;
    return projectsData.filter((project) => project.categories.includes(activeFilter));
  }, [activeFilter]);

  return (
    <PageWrapper>
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
        <Reveal immediate>
          <SectionHeading
            as="h1"
            label={t('projects.label')}
            title={t('projects.title')}
          />
        </Reveal>

        {/* Category Filters */}
        <Reveal immediate delay={0.08}>
          <div
            role="group"
            aria-label="Project category filter"
            className="mt-6 flex flex-wrap gap-2"
          >
            {FILTER_OPTIONS.map((opt) => {
              const isSelected = activeFilter === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setActiveFilter(opt.value)}
                  className={`btn-interactive min-h-[44px] sm:min-h-0 rounded-lg border px-3.5 py-2 font-mono text-xs font-medium cursor-pointer ${
                    isSelected
                      ? 'border-[var(--accent-primary)] bg-[var(--accent-soft)] text-[var(--accent-primary)]'
                      : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--accent-primary)]/60 hover:text-[var(--text-primary)]'
                  }`}
                >
                  {t(opt.labelKey)}
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Compact Project Cards Grid */}
        <motion.div layout={!prefersReduced} className="mt-6 grid gap-5 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => (
              <motion.div
                key={project.slug}
                layout={!prefersReduced}
                initial={prefersReduced ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.4, delay: prefersReduced ? 0 : Math.min(idx, 5) * 0.08, ease: EASE_OUT }}
                className="h-full"
              >
                <ProjectCard project={project} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </PageWrapper>
  );
}
