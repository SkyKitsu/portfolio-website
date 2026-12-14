import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  ArrowLeft,
  ArrowRight,
  ChevronRight,
  Code2,
  Cpu,
  Download,
  Expand,
  ExternalLink,
  FileText,
  Images,
  Info,
  Smartphone,
} from 'lucide-react';
import { getProjectBySlug } from '@/data/projects';
import { useLanguage } from '@/hooks/useLanguage';
import { usePageMeta } from '@/hooks/usePageMeta';
import { tLoc } from '@/lib/localize';
import { PageWrapper, Reveal } from '@/components/ui/MotionPrimitives';
import { Badge } from '@/components/ui/Badge';
import { ProjectGallery } from '@/components/gallery/ProjectGallery';
import { GalleryLightbox } from '@/components/gallery/GalleryLightbox';
import { PdfPreviewModal } from '@/components/ui/PdfPreviewModal';
import { TechnologyBadge } from '@/components/projects/TechnologyBadge';
import { HardwareBadge } from '@/components/projects/HardwareBadge';
import NotFoundPage from '@/pages/NotFound/NotFoundPage';
import { ScholarIndoDetail } from './ScholarIndoDetail';
import { FalakQiblaDetail } from './FalakQiblaDetail';
import { SmartParkingDetail } from './SmartParkingDetail';
import { SiakadDetail } from './SiakadDetail';
import { LabBookFsainsDetail } from './LabBookFsainsDetail';

export default function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const project = getProjectBySlug(slug);

  if (!project) {
    return <NotFoundPage />;
  }

  if (project.slug === 'scholar-indo') {
    return <ScholarIndoDetail key={project.slug} />;
  }

  if (project.slug === 'falak-qibla') {
    return <FalakQiblaDetail key={project.slug} />;
  }

  if (project.slug === 'smart-parking') {
    return <SmartParkingDetail key={project.slug} />;
  }

  if (project.slug === 'siakad') {
    return <SiakadDetail key={project.slug} />;
  }

  if (project.slug === 'labbook-fsains') {
    return <LabBookFsainsDetail key={project.slug} />;
  }

  return <ProjectCaseStudy key={project.slug} slug={project.slug} />;
}

function ProjectCaseStudy({ slug }: { slug: string }) {
  const { t } = useTranslation();
  const { language } = useLanguage();
  const project = getProjectBySlug(slug)!;
  const nextProject = getProjectBySlug(project.nextProjectSlug);

  const [pdfModalOpen, setPdfModalOpen] = useState(false);
  const [wiringLightboxIndex, setWiringLightboxIndex] = useState<number | null>(null);

  usePageMeta({
    title: tLoc(project.name, language),
    description: tLoc(project.shortDescription, language),
    path: project.route,
    type: 'article',
  });

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <PageWrapper>
      <article className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-1.5 font-mono text-xs text-[var(--text-secondary)]">
          <Link to="/" className="hover:text-[var(--accent-primary)]">
            {t('projects.detail.breadcrumbHome')}
          </Link>
          <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          <Link to="/projects" className="hover:text-[var(--accent-primary)]">
            {t('projects.detail.breadcrumbProjects')}
          </Link>
          <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          <span className="text-[var(--text-primary)] font-medium">
            {tLoc(project.name, language)}
          </span>
        </nav>

        {/* 1. Project Header */}
        <header className="border-b border-[var(--border-subtle)] pb-8">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="accent">{tLoc(project.projectType, language)}</Badge>
            <Badge>{tLoc(project.status, language)}</Badge>
            {project.platform && <Badge variant="outline">{project.platform}</Badge>}
          </div>

          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl">
            {tLoc(project.name, language)}
          </h1>

          {project.subtitle && (
            <p className="mt-1 font-mono text-sm sm:text-base font-medium text-[var(--accent-primary)]">
              {tLoc(project.subtitle, language)}
            </p>
          )}

          <p className="mt-3 max-w-3xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
            {tLoc(project.shortDescription, language)}
          </p>

          {/* Action Buttons */}
          <div className="mt-6 flex flex-wrap items-center gap-2.5">
            {project.liveDemoUrl && (
              <a
                href={project.liveDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-[var(--accent-primary)] px-4 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
              >
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
                <span>{t('common.liveDemo')}</span>
              </a>
            )}

            {project.apkInfo?.downloadUrl && (
              <a
                href={project.apkInfo.downloadUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-[var(--accent-primary)] px-4 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>{t('common.downloadApk')}</span>
              </a>
            )}

            <button
              type="button"
              onClick={() => scrollToSection('project-gallery')}
              className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-2.5 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)] cursor-pointer"
            >
              <Images className="h-4 w-4" aria-hidden="true" />
              <span>
                {project.slug === 'smart-parking'
                  ? t('common.viewPrototypeGallery')
                  : t('common.viewGallery')}
              </span>
            </button>

            {project.wiringDiagram && (
              <button
                type="button"
                onClick={() => scrollToSection('wiring-diagram')}
                className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-2.5 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)] cursor-pointer"
              >
                <Cpu className="h-4 w-4" aria-hidden="true" />
                <span>{t('common.viewWiringDiagram')}</span>
              </button>
            )}

            {project.document && (
              <button
                type="button"
                onClick={() => scrollToSection('project-documentation')}
                className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-2.5 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)] cursor-pointer"
              >
                <FileText className="h-4 w-4" aria-hidden="true" />
                <span>{t('common.readPaper')}</span>
              </button>
            )}

            {project.sourceCodeUrl && (
              <a
                href={project.sourceCodeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-2.5 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)]"
              >
                <Code2 className="h-4 w-4" aria-hidden="true" />
                <span>{t('common.sourceCode')}</span>
              </a>
            )}

            <Link
              to="/projects"
              className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2.5 font-mono text-xs text-[var(--text-secondary)] hover:text-[var(--accent-primary)]"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t('common.backToProjects')}</span>
            </Link>
          </div>
        </header>

        {/* 2. Metadata Strip */}
        <section aria-label={t('projects.detail.metadata')} className="mt-8">
          <dl className="grid grid-cols-2 gap-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 sm:grid-cols-4">
            <div>
              <dt className="font-mono text-xs text-[var(--text-secondary)]">
                {t('projects.meta.period')}
              </dt>
              <dd className="mt-1 text-sm font-semibold text-[var(--text-primary)]">
                {tLoc(project.period, language)}
              </dd>
            </div>
            <div>
              <dt className="font-mono text-xs text-[var(--text-secondary)]">
                {t('projects.meta.role')}
              </dt>
              <dd className="mt-1 text-sm font-semibold text-[var(--text-primary)]">
                {tLoc(project.role, language)}
              </dd>
            </div>
            <div>
              <dt className="font-mono text-xs text-[var(--text-secondary)]">
                {t('projects.meta.type')}
              </dt>
              <dd className="mt-1 text-sm font-semibold text-[var(--text-primary)]">
                {tLoc(project.projectType, language)}
              </dd>
            </div>
            <div>
              <dt className="font-mono text-xs text-[var(--text-secondary)]">
                {t('projects.meta.status')}
              </dt>
              <dd className="mt-1 text-sm font-semibold text-[var(--accent-primary)]">
                {tLoc(project.status, language)}
              </dd>
            </div>
            {project.course && (
              <div>
                <dt className="font-mono text-xs text-[var(--text-secondary)]">
                  {t('projects.meta.course')}
                </dt>
                <dd className="mt-1 text-sm font-semibold text-[var(--text-primary)]">
                  {tLoc(project.course, language)}
                </dd>
              </div>
            )}
            {project.institution && (
              <div className="sm:col-span-2">
                <dt className="font-mono text-xs text-[var(--text-secondary)]">
                  {t('projects.meta.institution')}
                </dt>
                <dd className="mt-1 text-sm font-semibold text-[var(--text-primary)]">
                  {project.institution}
                </dd>
              </div>
            )}
            {project.deploymentInfo && (
              <div>
                <dt className="font-mono text-xs text-[var(--text-secondary)]">
                  {t('projects.meta.deployment')}
                </dt>
                <dd className="mt-1 text-sm font-semibold text-[var(--text-primary)]">
                  {tLoc(project.deploymentInfo, language)}
                </dd>
              </div>
            )}
            {project.developmentMethodology && (
              <div>
                <dt className="font-mono text-xs text-[var(--text-secondary)]">
                  {t('projects.meta.methodology')}
                </dt>
                <dd className="mt-1 text-sm font-semibold text-[var(--text-primary)]">
                  {project.developmentMethodology}
                </dd>
              </div>
            )}
          </dl>
        </section>

        {/* Editorial Case Study Sections */}
        <div className="mt-12 space-y-12">
          {/* 3. Project Overview */}
          <Reveal>
            <section>
              <h2 className="text-xl sm:text-2xl font-bold text-[var(--text-primary)]">
                {t('projects.detail.overview')}
              </h2>
              <div className="mt-3 space-y-3 text-base leading-relaxed text-[var(--text-secondary)]">
                {project.overview.map((p, idx) => (
                  <p key={idx}>{tLoc(p, language)}</p>
                ))}
              </div>
            </section>
          </Reveal>

          {/* 4. Background, Problem Statement, Objectives, Solution */}
          <Reveal>
            <section className="grid gap-8 border-t border-[var(--border-subtle)] pt-10 md:grid-cols-2">
              <div>
                <h2 className="text-xl font-bold text-[var(--text-primary)]">
                  {t('projects.detail.problem')}
                </h2>
                <ul className="mt-4 list-disc space-y-2.5 pl-5 text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]">
                  {project.problemStatement.map((item, idx) => (
                    <li key={idx}>{tLoc(item, language)}</li>
                  ))}
                </ul>
              </div>

              <div className="space-y-6">
                <div>
                  <h2 className="text-xl font-bold text-[var(--text-primary)]">
                    {t('projects.detail.objectives')}
                  </h2>
                  <ul className="mt-3 list-disc space-y-2 pl-5 text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]">
                    {project.objectives.map((item, idx) => (
                      <li key={idx}>{tLoc(item, language)}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h2 className="text-xl font-bold text-[var(--text-primary)]">
                    {t('projects.detail.solution')}
                  </h2>
                  <div className="mt-3 space-y-2 text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]">
                    {project.solution.map((item, idx) => (
                      <p key={idx}>{tLoc(item, language)}</p>
                    ))}
                  </div>
                </div>
              </div>
            </section>
          </Reveal>

          {/* 5. Roles & Personal Contribution */}
          <Reveal>
            <section className="border-t border-[var(--border-subtle)] pt-10">
              <h2 className="text-xl sm:text-2xl font-bold text-[var(--text-primary)]">
                {t('projects.detail.roles')}
              </h2>
              <ul className="mt-4 list-disc space-y-2 pl-5 text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]">
                {project.personalContribution.map((item, idx) => (
                  <li key={idx}>{tLoc(item, language)}</li>
                ))}
              </ul>

              {(project.personalContributionNote || project.teamContributionNote) && (
                <div className="mt-4 flex items-start gap-2.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 text-xs sm:text-sm text-[var(--text-secondary)]">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-primary)]" aria-hidden="true" />
                  <p>
                    {tLoc(
                      (project.personalContributionNote ?? project.teamContributionNote)!,
                      language
                    )}
                  </p>
                </div>
              )}
            </section>
          </Reveal>

          {/* 6. Main Features */}
          <Reveal>
            <section className="border-t border-[var(--border-subtle)] pt-10">
              <h2 className="text-xl sm:text-2xl font-bold text-[var(--text-primary)]">
                {t('projects.detail.features')}
              </h2>

              <div className={`mt-5 grid gap-6 ${project.adminFeatures ? 'md:grid-cols-2' : ''}`}>
                <div>
                  {project.userFeaturesTitle && (
                    <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
                      {tLoc(project.userFeaturesTitle, language)}
                    </h3>
                  )}
                  <ul className="mt-3 list-disc space-y-2 pl-5 text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]">
                    {project.userFeatures.map((feat, idx) => (
                      <li key={idx}>{tLoc(feat, language)}</li>
                    ))}
                  </ul>
                </div>

                {project.adminFeatures && (
                  <div>
                    {project.adminFeaturesTitle && (
                      <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
                        {tLoc(project.adminFeaturesTitle, language)}
                      </h3>
                    )}
                    <ul className="mt-3 list-disc space-y-2 pl-5 text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]">
                      {project.adminFeatures.map((feat, idx) => (
                        <li key={idx}>{tLoc(feat, language)}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </section>
          </Reveal>

          {/* Optional: Scientific Methods (Falak Qibla) */}
          {project.scientificMethods && (
            <Reveal>
              <section className="border-t border-[var(--border-subtle)] pt-10">
                <h2 className="text-xl sm:text-2xl font-bold text-[var(--text-primary)]">
                  {t('projects.detail.scientificMethods')}
                </h2>
                <dl className="mt-5 grid gap-4 sm:grid-cols-2">
                  {project.scientificMethods.map((method) => (
                    <div
                      key={method.name}
                      className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4"
                    >
                      <dt className="font-mono text-sm font-semibold text-[var(--accent-primary)]">
                        {method.name}
                      </dt>
                      <dd className="mt-1.5 text-sm text-[var(--text-secondary)]">
                        {tLoc(method.description, language)}
                      </dd>
                    </div>
                  ))}
                </dl>
                {project.scientificDisclaimer && (
                  <p className="mt-4 text-xs sm:text-sm italic text-[var(--text-secondary)]">
                    {tLoc(project.scientificDisclaimer, language)}
                  </p>
                )}
              </section>
            </Reveal>
          )}

          {/* Optional: Hardware Components (Smart Parking) */}
          {project.hardwareComponents && (
            <Reveal>
              <section className="border-t border-[var(--border-subtle)] pt-10">
                <h2 className="text-xl sm:text-2xl font-bold text-[var(--text-primary)]">
                  {t('projects.detail.hardwareComponents')}
                </h2>
                <div className="mt-4 flex flex-wrap gap-2.5">
                  {project.hardwareComponents.map((part) => (
                    <HardwareBadge key={part} name={part} />
                  ))}
                </div>
              </section>
            </Reveal>
          )}

          {/* 7. Technology Stack */}
          <Reveal>
            <section className="border-t border-[var(--border-subtle)] pt-10">
              <h2 className="text-xl sm:text-2xl font-bold text-[var(--text-primary)]">
                {t('projects.detail.techStack')}
              </h2>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                {project.techStackGroups.map((group) => (
                  <div
                    key={group.label.en}
                    className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4"
                  >
                    <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
                      {tLoc(group.label, language)}
                    </h3>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {group.items.map((item) => (
                        <TechnologyBadge key={item} name={item} />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </Reveal>

          {/* 8. System Workflow (Smart Parking) */}
          {project.workflowSteps && (
            <Reveal>
              <section className="border-t border-[var(--border-subtle)] pt-10">
                <h2 className="text-xl sm:text-2xl font-bold text-[var(--text-primary)]">
                  {t('projects.detail.workflow')}
                </h2>
                <div className="mt-5 grid gap-6 md:grid-cols-2">
                  {project.workflowSteps.map((flow) => (
                    <div
                      key={flow.title.en}
                      className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5"
                    >
                      <h3 className="font-mono text-sm font-semibold text-[var(--accent-primary)]">
                        {tLoc(flow.title, language)}
                      </h3>
                      <ol className="mt-3 space-y-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                        {flow.steps.map((step, i) => (
                          <li key={i}>{tLoc(step, language)}</li>
                        ))}
                      </ol>
                    </div>
                  ))}
                </div>
              </section>
            </Reveal>
          )}

          {/* Optional: Dedicated Zoomable Wiring Diagram (Smart Parking) */}
          {project.wiringDiagram && (
            <Reveal>
              <section id="wiring-diagram" className="border-t border-[var(--border-subtle)] pt-10">
                <h2 className="text-xl sm:text-2xl font-bold text-[var(--text-primary)]">
                  {tLoc(project.wiringDiagram.title, language)}
                </h2>
                <p className="mt-2 text-sm sm:text-base text-[var(--text-secondary)]">
                  {tLoc(project.wiringDiagram.description, language)}
                </p>

                <figure className="mt-5 overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
                  <button
                    type="button"
                    onClick={() => setWiringLightboxIndex(0)}
                    aria-label={tLoc(project.wiringDiagram.caption, language)}
                    className="group relative block w-full bg-white p-3 cursor-zoom-in focus:outline-none"
                  >
                    <img
                      src={project.wiringDiagram.src}
                      alt={tLoc(project.wiringDiagram.alt, language)}
                      loading="lazy"
                      className="mx-auto max-h-[480px] w-full object-contain"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute right-4 top-4 inline-flex items-center gap-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-primary)]/90 px-2.5 py-1 font-mono text-xs text-[var(--text-primary)] shadow-sm"
                    >
                      <Expand className="h-3.5 w-3.5" />
                      {t('common.zoomIn')}
                    </span>
                  </button>
                  <figcaption className="border-t border-[var(--border-subtle)] px-4 py-2.5 font-mono text-xs text-[var(--text-secondary)]">
                    {tLoc(project.wiringDiagram.caption, language)}
                  </figcaption>
                </figure>

                <GalleryLightbox
                  items={[project.wiringDiagram]}
                  activeIndex={wiringLightboxIndex}
                  onClose={() => setWiringLightboxIndex(null)}
                  onChangeIndex={setWiringLightboxIndex}
                />
              </section>
            </Reveal>
          )}

          {/* 9. Project Gallery */}
          <Reveal>
            <section id="project-gallery" className="border-t border-[var(--border-subtle)] pt-10">
              <h2 className="text-xl sm:text-2xl font-bold text-[var(--text-primary)]">
                {t('projects.detail.gallery')}
              </h2>
              <div className="mt-5">
                <ProjectGallery items={project.gallery} />
              </div>
            </section>
          </Reveal>

          {/* Optional: Project Video Documentation / Prototype Demo */}
          {project.videoDemo && (
            <Reveal>
              <section id="project-video" className="border-t border-[var(--border-subtle)] pt-10">
                <h2 className="text-xl sm:text-2xl font-bold text-[var(--text-primary)]">
                  {tLoc(project.videoDemo.title, language)}
                </h2>
                <p className="mt-2 text-sm sm:text-base text-[var(--text-secondary)]">
                  {tLoc(project.videoDemo.description, language)}
                </p>

                {project.videoDemo.kind === 'youtube' && project.videoDemo.embedUrl && (
                  <div className="mt-4">
                    <div className="aspect-video w-full overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-black shadow-[var(--shadow-sm)]">
                      <iframe
                        src={project.videoDemo.embedUrl}
                        title={tLoc(project.videoDemo.title, language)}
                        loading="lazy"
                        referrerPolicy="strict-origin-when-cross-origin"
                        allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        allowFullScreen
                        className="h-full w-full border-0"
                      />
                    </div>

                    {project.videoDemo.externalUrl && (
                      <div className="mt-3">
                        <a
                          href={project.videoDemo.externalUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-2 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)]"
                        >
                          <ExternalLink className="h-4 w-4" aria-hidden="true" />
                          <span>
                            {tLoc(
                              project.videoDemo.externalLabel ?? {
                                en: 'Watch on YouTube',
                                id: 'Tonton di YouTube',
                              },
                              language
                            )}
                          </span>
                        </a>
                      </div>
                    )}
                  </div>
                )}

                {project.videoDemo.kind === 'local' && project.videoDemo.src && (
                  <div className="mt-4 overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-black shadow-[var(--shadow-sm)]">
                    <video
                      controls
                      preload="metadata"
                      playsInline
                      className="block max-h-[540px] w-full object-contain"
                    >
                      <source src={project.videoDemo.src} type="video/mp4" />
                    </video>
                  </div>
                )}
              </section>
            </Reveal>
          )}

          {/* 10. Testing & Evaluation */}
          <Reveal>
            <section className="border-t border-[var(--border-subtle)] pt-10">
              <h2 className="text-xl sm:text-2xl font-bold text-[var(--text-primary)]">
                {t('projects.detail.testing')}
              </h2>

              {project.testingMetrics && (
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  {project.testingMetrics.map((metric) => (
                    <div
                      key={metric.label.en}
                      className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4"
                    >
                      <p className="font-mono text-xs text-[var(--text-secondary)]">
                        {tLoc(metric.label, language)}
                      </p>
                      <p className="mt-1 font-mono text-2xl font-bold text-[var(--accent-primary)]">
                        {metric.value}
                      </p>
                      {metric.note && (
                        <p className="mt-1 text-xs text-[var(--text-secondary)]">
                          {tLoc(metric.note, language)}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              )}

              <ul className="mt-4 list-disc space-y-2 pl-5 text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]">
                {project.testingSummary.map((item, idx) => (
                  <li key={idx}>{tLoc(item, language)}</li>
                ))}
              </ul>
            </section>
          </Reveal>

          {/* 11. Results, Status & Lessons Learned */}
          <Reveal>
            <section className="border-t border-[var(--border-subtle)] pt-10">
              <h2 className="text-xl sm:text-2xl font-bold text-[var(--text-primary)]">
                {t('projects.detail.results')}
              </h2>
              <div className="mt-3 space-y-2.5 text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]">
                {project.resultsStatus.map((item, idx) => (
                  <p key={idx}>{tLoc(item, language)}</p>
                ))}
              </div>

              {project.lessonsLearned && (
                <div className="mt-8">
                  <h3 className="text-lg font-bold text-[var(--text-primary)]">
                    {t('projects.detail.lessons')}
                  </h3>
                  <ul className="mt-3 list-disc space-y-2 pl-5 text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]">
                    {project.lessonsLearned.map((lesson, idx) => (
                      <li key={idx}>{tLoc(lesson, language)}</li>
                    ))}
                  </ul>
                </div>
              )}
            </section>
          </Reveal>

          {/* Optional: APK Distribution Info (Falak Qibla) */}
          {project.apkInfo && (
            <Reveal>
              <section className="border-t border-[var(--border-subtle)] pt-10">
                <div className="flex items-center gap-2">
                  <Smartphone className="h-5 w-5 text-[var(--accent-primary)]" aria-hidden="true" />
                  <h2 className="text-xl sm:text-2xl font-bold text-[var(--text-primary)]">
                    {t('projects.detail.apkSection')}
                  </h2>
                </div>

                <div className="mt-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5">
                  <dl className="grid grid-cols-2 gap-4 sm:grid-cols-5">
                    <div>
                      <dt className="font-mono text-xs text-[var(--text-secondary)]">
                        {t('projects.detail.apkPlatform')}
                      </dt>
                      <dd className="mt-1 text-sm font-semibold text-[var(--text-primary)]">
                        {project.apkInfo.platform}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-mono text-xs text-[var(--text-secondary)]">
                        {t('projects.detail.apkFormat')}
                      </dt>
                      <dd className="mt-1 text-sm font-semibold text-[var(--text-primary)]">
                        {project.apkInfo.format}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-mono text-xs text-[var(--text-secondary)]">
                        {t('projects.detail.apkStatus')}
                      </dt>
                      <dd className="mt-1 text-sm font-semibold text-[var(--accent-primary)]">
                        {tLoc(project.apkInfo.status, language)}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-mono text-xs text-[var(--text-secondary)]">
                        {t('projects.detail.apkDistribution')}
                      </dt>
                      <dd className="mt-1 text-sm font-semibold text-[var(--text-primary)]">
                        {tLoc(project.apkInfo.distribution, language)}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-mono text-xs text-[var(--text-secondary)]">
                        {t('projects.detail.apkSize')}
                      </dt>
                      <dd className="mt-1 font-mono text-sm font-semibold text-[var(--text-primary)]">
                        {project.apkInfo.fileSize}
                      </dd>
                    </div>
                  </dl>

                  <p className="mt-4 text-xs sm:text-sm leading-relaxed text-[var(--text-secondary)]">
                    {tLoc(project.apkInfo.disclaimer, language)}
                  </p>

                  {project.apkInfo.downloadUrl && (
                    <div className="mt-4">
                      <a
                        href={project.apkInfo.downloadUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-lg bg-[var(--accent-primary)] px-4 py-2 text-sm font-semibold text-white transition-opacity hover:opacity-90"
                      >
                        <Download className="h-4 w-4" aria-hidden="true" />
                        <span>{t('common.downloadApk')}</span>
                      </a>
                    </div>
                  )}
                </div>
              </section>
            </Reveal>
          )}

          {/* 12. Project Documentation (Unpublished Manuscript) */}
          {project.document && (
            <Reveal>
              <section id="project-documentation" className="border-t border-[var(--border-subtle)] pt-10">
                <h2 className="text-xl sm:text-2xl font-bold text-[var(--text-primary)]">
                  {t('projects.detail.documentation')}
                </h2>

                <div className="mt-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 sm:p-6">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant="accent">{tLoc(project.document.statusLabel, language)}</Badge>
                  </div>

                  <h3 className="mt-3 text-base sm:text-lg font-bold text-[var(--text-primary)]">
                    {project.document.title}
                  </h3>

                  <p className="mt-1.5 font-mono text-xs text-[var(--text-secondary)]">
                    {t('projects.detail.authors')}: {project.document.authors}
                  </p>

                  <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {tLoc(project.document.description, language)}
                  </p>

                  <p className="mt-3 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3.5 py-2.5 text-xs text-[var(--text-secondary)]">
                    {tLoc(project.document.note, language)}
                  </p>

                  {project.document.pdfPath && (
                    <div className="mt-5 flex flex-wrap gap-2.5">
                      <button
                        type="button"
                        onClick={() => setPdfModalOpen(true)}
                        className="inline-flex items-center gap-2 rounded-lg bg-[var(--accent-primary)] px-4 py-2 text-sm font-semibold text-white transition-opacity hover:opacity-90 cursor-pointer"
                      >
                        <FileText className="h-4 w-4" aria-hidden="true" />
                        <span>{t('common.readPaper')}</span>
                      </button>
                      <a
                        href={project.document.pdfPath}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-4 py-2 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)]"
                      >
                        <ExternalLink className="h-4 w-4" aria-hidden="true" />
                        <span>{t('common.openPdf')}</span>
                      </a>
                      <a
                        href={project.document.pdfPath}
                        download
                        className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-4 py-2 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)]"
                      >
                        <Download className="h-4 w-4" aria-hidden="true" />
                        <span>{t('common.downloadPdf')}</span>
                      </a>
                    </div>
                  )}
                </div>
              </section>
            </Reveal>
          )}

          {/* 13. Next Project Navigation */}
          {nextProject && (
            <section className="border-t border-[var(--border-subtle)] pt-10">
              <Link
                to={nextProject.route}
                className="group flex items-center justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 transition-colors hover:border-[var(--accent-primary)]"
              >
                <div>
                  <p className="font-mono text-xs text-[var(--text-secondary)]">
                    {t('projects.detail.nextProject')}
                  </p>
                  <p className="mt-1 text-lg font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-primary)]">
                    {tLoc(nextProject.name, language)}
                  </p>
                </div>
                <ArrowRight
                  className="h-5 w-5 text-[var(--text-secondary)] transition-transform group-hover:translate-x-1 group-hover:text-[var(--accent-primary)]"
                  aria-hidden="true"
                />
              </Link>
            </section>
          )}
        </div>

        {project.document?.pdfPath && (
          <PdfPreviewModal
            isOpen={pdfModalOpen}
            onClose={() => setPdfModalOpen(false)}
            title={project.document.title}
            subtitle={tLoc(project.document.statusLabel, language)}
            filePath={project.document.pdfPath}
          />
        )}
      </article>
    </PageWrapper>
  );
}
