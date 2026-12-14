import { useTranslation } from 'react-i18next';
import { motion, useReducedMotion } from 'motion/react';
import { Award, Briefcase, HeartHandshake, Users } from 'lucide-react';
import { experienceData } from '@/data/experience';
import type { ExperienceGroup } from '@/types/portfolio';
import { useLanguage } from '@/hooks/useLanguage';
import { usePageMeta } from '@/hooks/usePageMeta';
import { tLoc } from '@/lib/localize';
import { EASE_OUT, PageWrapper, Reveal, VIEWPORT_ONCE } from '@/components/ui/MotionPrimitives';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Badge } from '@/components/ui/Badge';
import { ExperienceMediaGallery } from '@/components/gallery/ExperienceMediaGallery';

const GROUPS: {
  id: ExperienceGroup;
  titleKey: string;
  Icon: typeof Briefcase;
}[] = [
  { id: 'academic', titleKey: 'experience.groups.academic', Icon: Award },
  { id: 'volunteer', titleKey: 'experience.groups.volunteer', Icon: HeartHandshake },
  { id: 'organization', titleKey: 'experience.groups.organization', Icon: Users },
];

export default function ExperiencePage() {
  const { t } = useTranslation();
  const { language } = useLanguage();
  const prefersReduced = useReducedMotion();

  usePageMeta({
    title: t('experience.title'),
    description: t('experience.subtitle'),
    path: '/experience',
  });

  return (
    <PageWrapper>
      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-12">
        <Reveal immediate>
          <SectionHeading
            as="h1"
            label={t('experience.label')}
            title={t('experience.title')}
            subtitle={t('experience.subtitle')}
          />
        </Reveal>

        <div className="mt-9 space-y-11">
          {GROUPS.map(({ id, titleKey, Icon }) => {
            const items = experienceData.filter((item) => item.group === id);
            return (
              <section key={id}>
                <Reveal>
                  <div className="flex items-center gap-2.5 border-b border-[var(--border-subtle)] pb-2.5">
                    <Icon className="h-5 w-5 text-[var(--accent-primary)]" aria-hidden="true" />
                    <h2 className="text-xl font-bold text-[var(--text-primary)] sm:text-2xl">
                      {t(titleKey)}
                    </h2>
                  </div>
                </Reveal>

                <div className="relative mt-5 pl-4 sm:pl-7">
                  {/* Animated Vertical Timeline Line */}
                  {prefersReduced ? (
                    <span
                      aria-hidden="true"
                      className="absolute bottom-0 left-0 top-0 w-0.5 bg-[var(--border-subtle)]"
                    />
                  ) : (
                    <motion.span
                      aria-hidden="true"
                      initial={{ scaleY: 0 }}
                      whileInView={{ scaleY: 1 }}
                      viewport={VIEWPORT_ONCE}
                      transition={{ duration: 0.55, ease: EASE_OUT }}
                      style={{ transformOrigin: 'top' }}
                      className="absolute bottom-0 left-0 top-0 w-0.5 bg-[var(--border-subtle)]"
                    />
                  )}

                  <ol className="space-y-6">
                    {items.map((exp) => {
                      const hasMedia = Boolean(exp.media && exp.media.length > 0);
                      const isSingleMedia = exp.media?.length === 1;

                      return (
                        <motion.li
                          key={exp.id}
                          initial={prefersReduced ? false : { opacity: 0, y: 18 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={VIEWPORT_ONCE}
                          transition={{ duration: 0.45, ease: EASE_OUT }}
                          className="relative"
                        >
                          <motion.span
                            aria-hidden="true"
                            initial={prefersReduced ? false : { opacity: 0, scale: 0.6 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={VIEWPORT_ONCE}
                            transition={{ duration: 0.35, ease: EASE_OUT }}
                            className="absolute -left-[1.43rem] top-1.5 h-3.5 w-3.5 rounded-full border-2 border-[var(--accent-primary)] bg-[var(--bg-primary)] sm:-left-[2.18rem]"
                          />

                          <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 sm:p-5 transition-colors hover:border-[var(--accent-primary)]/50">
                            <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
                              <div className="min-w-0">
                                <h3 className="text-base font-bold leading-snug text-[var(--text-primary)] sm:text-lg">
                                  {tLoc(exp.title, language)}
                                </h3>
                                <p className="mt-0.5 text-sm font-semibold text-[var(--accent-primary)]">
                                  {exp.organization}
                                  {exp.activity ? ` – ${exp.activity}` : ''}
                                </p>
                              </div>
                              <div className="shrink-0">
                                <Badge variant="outline">{tLoc(exp.period, language)}</Badge>
                              </div>
                            </div>

                            {isSingleMedia && exp.media ? (
                              <div className="mt-3.5 grid gap-5 md:grid-cols-[minmax(0,1fr)_250px] md:items-start lg:grid-cols-[minmax(0,1fr)_270px]">
                                <ul className="list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-[var(--text-secondary)]">
                                  {exp.responsibilities.map((resp, i) => (
                                    <li key={i}>{tLoc(resp, language)}</li>
                                  ))}
                                </ul>

                                <ExperienceMediaGallery items={exp.media} compactInline />
                              </div>
                            ) : (
                              <>
                                <ul className="mt-3.5 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-[var(--text-secondary)]">
                                  {exp.responsibilities.map((resp, i) => (
                                    <li key={i}>{tLoc(resp, language)}</li>
                                  ))}
                                </ul>

                                {hasMedia && exp.media && (
                                  <ExperienceMediaGallery items={exp.media} />
                                )}
                              </>
                            )}
                          </div>
                        </motion.li>
                      );
                    })}
                  </ol>
                </div>
              </section>
            );
          })}
        </div>
      </div>
    </PageWrapper>
  );
}
