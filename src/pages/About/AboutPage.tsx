import { useTranslation } from 'react-i18next';
import {
  Code2,
  Cpu,
  Globe,
  GraduationCap,
  Languages as LanguagesIcon,
  MapPin,
  Smartphone,
  Sparkles,
  Target,
  Wrench,
} from 'lucide-react';
import { profileData } from '@/data/profile';
import { technicalSkills, toolGroups } from '@/data/skills';
import { useLanguage } from '@/hooks/useLanguage';
import { usePageMeta } from '@/hooks/usePageMeta';
import { tLoc } from '@/lib/localize';
import { PageWrapper, Reveal, StaggerContainer, StaggerItem } from '@/components/ui/MotionPrimitives';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Badge } from '@/components/ui/Badge';
import { SkillBadge } from '@/components/skills/SkillBadge';
import { ToolTile } from '@/components/skills/ToolTile';

const INTEREST_ICONS = [Code2, Globe, Smartphone, Cpu];

export default function AboutPage() {
  const { t } = useTranslation();
  const { language } = useLanguage();

  usePageMeta({
    title: t('about.title'),
    description: tLoc(profileData.aboutBio[0], language),
    path: '/about',
    type: 'profile',
  });

  const intermediateSkills = technicalSkills.filter((s) => s.level === 'intermediate');
  const basicSkills = technicalSkills.filter((s) => s.level === 'basic');
  const universityName =
    language === 'en'
      ? 'Sultan Maulana Hasanuddin State Islamic University Banten'
      : profileData.university;
  const formattedGpa = language === 'id' ? profileData.gpa.replace(/\./g, ',') : profileData.gpa;

  return (
    <PageWrapper>
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
        {/* 1. Header Tentang Saya (tanpa subjudul deskriptif) */}
        <Reveal immediate>
          <SectionHeading
            as="h1"
            label={t('about.label')}
            title={t('about.title')}
          />
        </Reveal>

        {/* 2. Foto & Deskripsi Pribadi */}
        <section className="mt-8 grid items-start gap-7 md:grid-cols-12">
          <Reveal delay={0.08} className="md:col-span-4 lg:col-span-3">
            <div className="mx-auto max-w-[240px] md:max-w-none overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-2">
              <img
                src={profileData.photoPath}
                alt={profileData.name}
                decoding="async"
                fetchPriority="high"
                className="aspect-[4/5] w-full rounded-xl object-cover object-top"
              />
            </div>

            <div className="mx-auto mt-3.5 max-w-[240px] md:max-w-none rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 text-sm">
              <p className="font-bold text-[var(--text-primary)]">{profileData.name}</p>
              <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
                {tLoc(profileData.title, language)}
              </p>
              <p className="mt-2.5 inline-flex items-center gap-1.5 font-mono text-xs text-[var(--text-secondary)]">
                <MapPin className="h-3.5 w-3.5 shrink-0 text-[var(--accent-primary)]" aria-hidden="true" />
                <span>{tLoc(profileData.location, language)}</span>
              </p>
            </div>
          </Reveal>

          <div className="md:col-span-8 lg:col-span-9 space-y-5">
            <Reveal delay={0.14}>
              <div className="max-w-3xl space-y-3.5 text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]">
                {profileData.aboutBio.map((paragraph, idx) => (
                  <p key={idx}>{tLoc(paragraph, language)}</p>
                ))}
              </div>
            </Reveal>

            {/* 3. Pendidikan, Tujuan Karier & Bidang Ketertarikan */}
            <Reveal delay={0.2}>
              <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 sm:p-5">
                <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
                  <GraduationCap className="h-4 w-4" aria-hidden="true" />
                  <h2>{t('about.educationTitle')}</h2>
                </div>
                <p className="mt-2.5 text-sm sm:text-base font-bold text-[var(--text-primary)]">
                  {universityName}
                </p>
                <p className="mt-0.5 text-sm text-[var(--text-secondary)]">
                  {tLoc(profileData.program, language)}
                </p>
                <div className="mt-3 flex flex-wrap gap-2 font-mono text-xs">
                  <Badge>{tLoc(profileData.educationPeriod, language)}</Badge>
                  <Badge variant="accent">
                    {t('about.gpaLabel')}: {formattedGpa}
                  </Badge>
                </div>
              </div>

              <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 sm:p-5">
                <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
                  <Target className="h-4 w-4" aria-hidden="true" />
                  <h2>{t('about.careerGoalTitle')}</h2>
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {tLoc(profileData.careerGoal, language)}
                </p>
              </div>
              </div>
            </Reveal>

            <Reveal delay={0.24}>
              <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 sm:p-5">
              <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                <h2>{t('about.interestsTitle')}</h2>
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {profileData.interests.map((interest, idx) => {
                  const Icon = INTEREST_ICONS[idx] ?? Code2;
                  return (
                    <span
                      key={interest.en}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3 py-1.5 font-mono text-xs font-medium text-[var(--text-primary)]"
                    >
                      <Icon className="h-3.5 w-3.5 text-[var(--accent-primary)]" aria-hidden="true" />
                      <span>{tLoc(interest, language)}</span>
                    </span>
                  );
                })}
              </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* 4. Kemampuan Teknis (Satu kontainer ringkas: Intermediate + divider + Basic) */}
        <Reveal className="mt-11">
          <section className="border-t border-[var(--border-subtle)] pt-9">
            <h2 className="text-xl sm:text-2xl font-bold text-[var(--text-primary)]">
              {t('about.techSkillsTitle')}
            </h2>
            <p className="mt-1.5 text-sm text-[var(--text-secondary)]">
              {t('about.techSkillsNote')}
            </p>

            <div className="mt-5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 sm:p-6">
              <div>
                <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
                  {t('about.intermediateLabel')}
                </h3>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {intermediateSkills.map((skill) => (
                    <li key={skill.id}>
                      <SkillBadge
                        skillId={skill.id}
                        label={tLoc(skill.name, language)}
                        level={skill.level}
                      />
                    </li>
                  ))}
                </ul>
              </div>

              <div className="my-5 border-t border-[var(--border-subtle)]" />

              <div>
                <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                  {t('about.basicLabel')}
                </h3>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {basicSkills.map((skill) => (
                    <li key={skill.id}>
                      <SkillBadge
                        skillId={skill.id}
                        label={tLoc(skill.name, language)}
                        level={skill.level}
                      />
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>
        </Reveal>

        {/* 5. Soft Skills & Kemampuan Bahasa */}
        <Reveal className="mt-10">
          <section className="grid items-start gap-4 md:grid-cols-2">
            <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5">
              <h2 className="text-lg font-bold text-[var(--text-primary)]">
                {t('about.softSkillsTitle')}
              </h2>
              <ul className="mt-3.5 flex flex-wrap gap-2">
                {profileData.softSkills.map((soft) => (
                  <li key={soft.en}>
                    <Badge variant="outline">{tLoc(soft, language)}</Badge>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5">
              <div className="flex items-center gap-2">
                <LanguagesIcon className="h-4 w-4 text-[var(--accent-primary)]" aria-hidden="true" />
                <h2 className="text-lg font-bold text-[var(--text-primary)]">
                  {t('about.languagesTitle')}
                </h2>
              </div>
              <dl className="mt-3 divide-y divide-[var(--border-subtle)]">
                {profileData.languages.map((langItem) => (
                  <div key={langItem.name.en} className="flex items-center justify-between gap-4 py-2 text-sm">
                    <dt className="font-medium text-[var(--text-primary)]">
                      {tLoc(langItem.name, language)}
                    </dt>
                    <dd className="font-mono text-xs text-[var(--text-secondary)]">
                      {tLoc(langItem.level, language)}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </section>
        </Reveal>

        {/* 6. Teknologi & Tools */}
        <Reveal className="mt-11">
          <section className="border-t border-[var(--border-subtle)] pt-9">
            <div className="flex items-center gap-2">
              <Wrench className="h-5 w-5 text-[var(--accent-primary)]" aria-hidden="true" />
              <h2 className="text-xl sm:text-2xl font-bold text-[var(--text-primary)]">
                {t('about.toolsTitle')}
              </h2>
            </div>
            <p className="mt-1.5 text-sm text-[var(--text-secondary)]">
              {t('about.toolsNote')}
            </p>

            <StaggerContainer staggerStep={0.07} className="mt-5 columns-1 gap-3.5 md:columns-2 lg:columns-3">
              {toolGroups.map((group) => (
                <StaggerItem
                  key={group.id}
                  className="mb-3.5 break-inside-avoid rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 sm:p-[18px]"
                >
                  <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
                    {tLoc(group.title, language)}
                  </h3>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <ToolTile key={item} name={item} />
                    ))}
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </section>
        </Reveal>
      </div>
    </PageWrapper>
  );
}
