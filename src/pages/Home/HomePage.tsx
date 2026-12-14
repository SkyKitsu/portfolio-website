import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  ArrowRight,
  BookOpen,
  Download,
  FileCheck2,
  FolderGit2,
  Github,
  GraduationCap,
  Instagram,
  Linkedin,
  Mail,
  MessageCircle,
} from 'lucide-react';
import { profileData } from '@/data/profile';
import { projectsData } from '@/data/projects';
import { certificatesData } from '@/data/certifications';
import { publicationsData } from '@/data/publications';
import { siteConfig } from '@/data/siteConfig';
import { useLanguage } from '@/hooks/useLanguage';
import { usePageMeta } from '@/hooks/usePageMeta';
import { tLoc } from '@/lib/localize';
import { PageWrapper, Reveal, StaggerContainer, StaggerItem } from '@/components/ui/MotionPrimitives';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { InteractiveTerminal } from '@/components/terminal/InteractiveTerminal';
import { InteractiveDotGrid } from '@/components/ui/InteractiveDotGrid';
import { FeaturedProjectShowcase } from '@/components/projects/FeaturedProjectShowcase';

export default function HomePage() {
  const { t } = useTranslation();
  const { language } = useLanguage();

  usePageMeta({
    title: `${profileData.name} — ${tLoc(profileData.title, language)}`,
    description: tLoc(profileData.heroBio, language),
    path: '/',
    type: 'profile',
  });

  return (
    <PageWrapper>
      {/* 1. Hero Section */}
      <section className="relative overflow-hidden border-b border-[var(--border-subtle)]">
        <InteractiveDotGrid />
        <div className="relative z-10 mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            {/* Hero Left */}
            <div className="lg:col-span-7">
              <Reveal immediate delay={0}>
                <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1 font-mono text-xs font-medium text-[var(--accent-primary)]">
                  <span>{t('home.heroLabel')}</span>
                </div>
              </Reveal>

              <Reveal immediate delay={0.08}>
                <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-5xl">
                  {t('home.heroGreeting')}{' '}
                  <span className="text-[var(--accent-primary)]">{profileData.name}.</span>
                </h1>

                <p className="mt-3 font-mono text-sm sm:text-base font-medium text-[var(--text-secondary)]">
                  {tLoc(profileData.title, language)}
                </p>
              </Reveal>

              <Reveal immediate delay={0.16}>
                <p className="mt-4 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
                  {tLoc(profileData.heroBio, language)}
                </p>
              </Reveal>

              {/* CTAs */}
              <Reveal immediate delay={0.24}>
                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <Link
                    to="/projects"
                    className="btn-interactive inline-flex items-center gap-2 rounded-lg bg-[var(--accent-primary)] px-5 py-2.5 text-sm font-semibold text-white hover:opacity-90"
                  >
                    <span>{t('home.exploreProjects')}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>

                  {siteConfig.cvPdfPath && (
                    <a
                      href={siteConfig.cvPdfPath}
                      download
                      className="btn-interactive inline-flex items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-5 py-2.5 text-sm font-semibold text-[var(--text-primary)] hover:border-[var(--accent-primary)]"
                    >
                      <Download className="h-4 w-4" aria-hidden="true" />
                      <span>{t('common.downloadCv')}</span>
                    </a>
                  )}

                  <div className="flex flex-wrap items-center gap-2 pl-1">
                    {siteConfig.whatsappUrl && (
                      <a
                        href={siteConfig.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        title={t('contact.chatWhatsapp')}
                        aria-label={t('contact.chatWhatsapp')}
                        className="btn-interactive inline-flex h-11 w-11 sm:h-10 sm:w-10 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--accent-primary)] hover:text-[var(--text-primary)]"
                      >
                        <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      </a>
                    )}
                    {siteConfig.githubUrl && (
                      <a
                        href={siteConfig.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        title="GitHub"
                        aria-label="GitHub"
                        className="btn-interactive inline-flex h-11 w-11 sm:h-10 sm:w-10 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--accent-primary)] hover:text-[var(--text-primary)]"
                      >
                        <Github className="h-4 w-4" aria-hidden="true" />
                      </a>
                    )}
                    {siteConfig.instagramUrl && (
                      <a
                        href={siteConfig.instagramUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        title="Instagram"
                        aria-label="Instagram"
                        className="btn-interactive inline-flex h-11 w-11 sm:h-10 sm:w-10 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--accent-primary)] hover:text-[var(--text-primary)]"
                      >
                        <Instagram className="h-4 w-4" aria-hidden="true" />
                      </a>
                    )}
                    {siteConfig.linkedinUrl && (
                      <a
                        href={siteConfig.linkedinUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        title="LinkedIn"
                        aria-label="LinkedIn"
                        className="btn-interactive inline-flex h-11 w-11 sm:h-10 sm:w-10 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--accent-primary)] hover:text-[var(--text-primary)]"
                      >
                        <Linkedin className="h-4 w-4" aria-hidden="true" />
                      </a>
                    )}
                    {siteConfig.email && (
                      <a
                        href={`mailto:${siteConfig.email}`}
                        title="Email"
                        aria-label="Email"
                        className="btn-interactive inline-flex h-11 w-11 sm:h-10 sm:w-10 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--accent-primary)] hover:text-[var(--text-primary)]"
                      >
                        <Mail className="h-4 w-4" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </Reveal>

              {/* Actual Verified Portfolio Counts */}
              <StaggerContainer immediate staggerStep={0.08} className="mt-9 grid grid-cols-2 gap-3 sm:grid-cols-4">
                <StaggerItem>
                  <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)]/90 px-3.5 py-2.5 transition-colors hover:border-[var(--accent-primary)]/60">
                    <div className="font-mono text-[11px] text-[var(--text-secondary)]">
                      {t('home.stats.projects')}
                    </div>
                    <div className="mt-1 flex items-center gap-1.5 font-mono text-lg font-bold text-[var(--text-primary)]">
                      <FolderGit2 className="h-4 w-4 text-[var(--accent-primary)]" aria-hidden="true" />
                      {projectsData.length}
                    </div>
                  </div>
                </StaggerItem>
                <StaggerItem>
                  <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)]/90 px-3.5 py-2.5 transition-colors hover:border-[var(--accent-primary)]/60">
                    <div className="font-mono text-[11px] text-[var(--text-secondary)]">
                      {t('home.stats.certificates')}
                    </div>
                    <div className="mt-1 flex items-center gap-1.5 font-mono text-lg font-bold text-[var(--text-primary)]">
                      <FileCheck2 className="h-4 w-4 text-[var(--accent-primary)]" aria-hidden="true" />
                      {certificatesData.length}
                    </div>
                  </div>
                </StaggerItem>
                <StaggerItem>
                  <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)]/90 px-3.5 py-2.5 transition-colors hover:border-[var(--accent-primary)]/60">
                    <div className="font-mono text-[11px] text-[var(--text-secondary)]">
                      {t('home.stats.publication')}
                    </div>
                    <div className="mt-1 flex items-center gap-1.5 font-mono text-lg font-bold text-[var(--text-primary)]">
                      <BookOpen className="h-4 w-4 text-[var(--accent-primary)]" aria-hidden="true" />
                      {publicationsData.length}
                    </div>
                  </div>
                </StaggerItem>
                <StaggerItem>
                  <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)]/90 px-3.5 py-2.5 transition-colors hover:border-[var(--accent-primary)]/60">
                    <div className="font-mono text-[11px] text-[var(--text-secondary)]">
                      {t('home.stats.gpa')}
                    </div>
                    <div className="mt-1 flex items-center gap-1.5 font-mono text-lg font-bold text-[var(--text-primary)]">
                      <GraduationCap className="h-4 w-4 text-[var(--accent-primary)]" aria-hidden="true" />
                      {profileData.gpa}
                    </div>
                  </div>
                </StaggerItem>
              </StaggerContainer>
            </div>

            {/* Hero Right: Interactive Terminal */}
            <Reveal immediate delay={0.14} className="lg:col-span-5">
              <InteractiveTerminal />
              <p className="mt-2 font-mono text-[11px] text-[var(--text-secondary)] text-center sm:text-left">
                {t('home.terminalHint')}
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 2. About Me Preview */}
      <section className="border-b border-[var(--border-subtle)] bg-[var(--bg-surface)]">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <Reveal>
            <div className="grid items-center gap-8 md:grid-cols-12">
              <div className="md:col-span-4 lg:col-span-3">
                <div className="mx-auto w-44 sm:w-52 overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-1.5 shadow-[var(--shadow-sm)]">
                  <img
                    src={profileData.photoPath}
                    alt={profileData.name}
                    className="aspect-[4/5] w-full rounded-xl object-cover object-top"
                  />
                </div>
              </div>

              <div className="md:col-span-8 lg:col-span-9">
                <SectionHeading
                  label={t('home.sections.aboutLabel')}
                  title={t('home.sections.aboutTitle')}
                />
                <p className="mt-4 text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]">
                  {t('home.sections.aboutBio1')}
                </p>

                <div className="mt-6">
                  <Link
                    to="/about"
                    className="inline-flex items-center gap-1.5 font-mono text-xs sm:text-sm font-semibold text-[var(--accent-primary)] hover:underline"
                  >
                    <span>{t('home.sections.readFullProfile')}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 3. Featured Projects */}
      <section className="border-b border-[var(--border-subtle)]">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <Reveal>
            <SectionHeading
              label={t('home.sections.projectsLabel')}
              title={t('home.sections.projectsTitle')}
              subtitle={t('home.sections.projectsSubtitle')}
            />
          </Reveal>

          <FeaturedProjectShowcase />
        </div>
      </section>

      {/* 4. Contact CTA */}
      <section>
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16">
          <Reveal>
            <div className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-7 sm:flex-row sm:items-center sm:p-10">
              <div className="max-w-xl">
                <p className="font-mono text-xs font-medium text-[var(--accent-primary)]">
                  {t('home.sections.contactLabel')}
                </p>
                <h2 className="mt-2 text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl">
                  {t('home.sections.contactTitle')}
                </h2>
                <p className="mt-2 text-sm sm:text-base text-[var(--text-secondary)]">
                  {t('home.sections.contactSubtitle')}
                </p>
              </div>
              <a
                href={siteConfig.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-interactive inline-flex shrink-0 items-center justify-center rounded-lg bg-[var(--accent-primary)] px-5 py-3 text-center text-sm font-semibold text-white hover:opacity-90"
              >
                <span>{t('home.sections.getInTouch')}</span>
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </PageWrapper>
  );
}
