import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  ArrowLeft,
  ArrowRight,
  ChevronRight,
  Download,
  Expand,
  ExternalLink,
  FileText,
  Images,
} from 'lucide-react';
import { getProjectBySlug } from '@/data/projects';
import { useLanguage } from '@/hooks/useLanguage';
import { usePageMeta } from '@/hooks/usePageMeta';
import { tLoc } from '@/lib/localize';
import { PageWrapper, Reveal, StaggerContainer, StaggerItem } from '@/components/ui/MotionPrimitives';
import { Badge } from '@/components/ui/Badge';
import { GalleryLightbox } from '@/components/gallery/GalleryLightbox';
import { PdfPreviewModal } from '@/components/ui/PdfPreviewModal';
import { TechnologyBadge } from '@/components/projects/TechnologyBadge';
import type { LocalizedText, ProjectAsset } from '@/types/portfolio';

const OVERVIEW_PARAGRAPHS: LocalizedText[] = [
  {
    id: 'Scholar Indo merupakan program pembelajaran bahasa asing dan keterampilan gratis bagi masyarakat. Website ini dikembangkan untuk mendigitalisasi pengelolaan kelas, pendaftaran peserta, dan kegiatan administrasi Scholar Indo.',
    en: "Scholar Indo is a community-based initiative offering free foreign language and skill classes for the public. This website was built to digitalize class management, participant registration, and Scholar Indo's administrative workflows.",
  },
  {
    id: 'Pengembangan aplikasi mencakup frontend, backend, dan basis data SQLite. Saat ini, versi yang tersedia secara online masih berupa demonstrasi frontend yang di-deploy melalui Cloudflare Workers, dengan simulasi fitur pengguna dan dashboard administrator.',
    en: 'Application development covers the frontend, backend, and SQLite database. Currently, the live online version is a frontend demonstration deployed on Cloudflare Workers, featuring simulated user and administrator dashboard workflows.',
  },
];

const BACKGROUND_TEXT: LocalizedText = {
  id: 'Pengelolaan kelas dan pendaftaran peserta Scholar Indo sebelumnya masih dilakukan secara manual. Informasi mengenai jadwal, kuota, dan pengajar kelas juga belum tersedia dalam satu platform terpusat. Kondisi ini menyebabkan calon peserta sering mengajukan pertanyaan terkait prosedur pendaftaran serta menambah pekerjaan administratif bagi pengelola.',
  en: "Scholar Indo's class management and participant registration were previously handled manually. Details regarding class schedules, available quotas, and volunteer instructors were also not centralized on a single platform. As a result, prospective participants frequently asked recurring questions about registration procedures, creating additional administrative overhead for coordinators.",
};

const SOLUTION_TEXT: LocalizedText = {
  id: 'Saya mengembangkan aplikasi web yang mengintegrasikan katalog kelas, pendaftaran peserta, dan pengelolaan administrasi dalam satu platform. Aplikasi ini dirancang dengan antarmuka yang mudah digunakan oleh calon peserta serta dashboard administrator untuk membantu pengelolaan kelas, data peserta, dan pengajar.',
  en: 'I developed a web application that integrates the class catalog, participant registration, and administrative management into a single platform. It is designed with an intuitive public interface for prospective participants alongside an administrator dashboard to streamline class, applicant, and instructor management.',
};

const CONTRIBUTIONS: LocalizedText[] = [
  {
    id: 'Menganalisis kebutuhan sistem melalui observasi dan wawancara dengan pengelola Scholar Indo.',
    en: 'Analyzed system requirements through field observation and interviews with Scholar Indo coordinators.',
  },
  {
    id: 'Merancang antarmuka pengguna dan struktur navigasi.',
    en: 'Designed the user interface and navigation structure.',
  },
  {
    id: 'Mengembangkan frontend, backend, dan basis data aplikasi.',
    en: "Developed the application's frontend, backend, and database layers.",
  },
  {
    id: 'Melakukan pengujian fungsional dan evaluasi usability.',
    en: 'Conducted functional testing and usability evaluation.',
  },
  {
    id: 'Melakukan deployment versi demonstrasi frontend.',
    en: 'Deployed the frontend demonstration version.',
  },
];

const USER_FEATURES: LocalizedText[] = [
  {
    id: 'Katalog kelas dengan pencarian dan filter.',
    en: 'Class catalog with search and filters.',
  },
  {
    id: 'Informasi kelas, jadwal, kuota, dan profil pengajar.',
    en: 'Class details covering schedule, quota, and instructor profile.',
  },
  {
    id: 'Pendaftaran peserta dengan validasi formulir.',
    en: 'Participant registration with form validation.',
  },
  {
    id: 'Simulasi pembayaran deposit melalui QRIS.',
    en: 'Simulated deposit payment flow via QRIS.',
  },
  {
    id: 'Penyampaian ulasan dan umpan balik peserta.',
    en: 'Participant review and feedback submission.',
  },
];

const ADMIN_FEATURES: LocalizedText[] = [
  {
    id: 'Dashboard ringkasan data kelas dan peserta.',
    en: 'Summary dashboard for class and participant data.',
  },
  {
    id: 'Pengelolaan kelas, jadwal, dan kuota.',
    en: 'Class, schedule, and quota management.',
  },
  {
    id: 'Pengelolaan pengajar atau volunteer.',
    en: 'Instructor and volunteer management.',
  },
  {
    id: 'Verifikasi dan persetujuan pendaftaran peserta.',
    en: 'Participant registration verification and approval.',
  },
  {
    id: 'Moderasi ulasan peserta.',
    en: 'Participant review moderation.',
  },
  {
    id: 'Ekspor data peserta ke Microsoft Excel.',
    en: 'Participant data export to Microsoft Excel.',
  },
];

const GALLERY_ITEMS: ProjectAsset[] = [
  {
    id: 'si-home',
    src: '/projects/scholar-indo/beranda.png',
    alt: {
      id: 'Halaman beranda aplikasi web Scholar Indo',
      en: 'Scholar Indo web application homepage',
    },
    caption: {
      id: 'Beranda',
      en: 'Homepage',
    },
    variant: 'desktop',
  },
  {
    id: 'si-catalog',
    src: '/projects/scholar-indo/katalog-kelas.png',
    alt: {
      id: 'Halaman katalog kelas Scholar Indo',
      en: 'Scholar Indo class catalog page',
    },
    caption: {
      id: 'Katalog Kelas',
      en: 'Class Catalog',
    },
    variant: 'desktop',
  },
  {
    id: 'si-detail',
    src: '/projects/scholar-indo/deskripsi-kelas.png',
    alt: {
      id: 'Halaman detail kelas Scholar Indo',
      en: 'Scholar Indo class detail page',
    },
    caption: {
      id: 'Detail Kelas',
      en: 'Class Detail',
    },
    variant: 'desktop',
  },
  {
    id: 'si-registration',
    src: '/projects/scholar-indo/pendaftaran.png',
    alt: {
      id: 'Formulir pendaftaran peserta dalam mode demo Scholar Indo',
      en: 'Scholar Indo registration form in demo mode',
    },
    caption: {
      id: 'Formulir Pendaftaran (Mode Demo)',
      en: 'Registration Form (Demo Mode)',
    },
    variant: 'desktop',
  },
  {
    id: 'si-admin',
    src: '/projects/scholar-indo/dashboard-admin.png',
    alt: {
      id: 'Dashboard Admin Scholar Indo dalam mode demo',
      en: 'Scholar Indo Admin Dashboard in demo mode',
    },
    caption: {
      id: 'Dashboard Admin (Mode Demo)',
      en: 'Admin Dashboard (Demo Mode)',
    },
    variant: 'desktop',
  },
];

export function ScholarIndoDetail() {
  const { t } = useTranslation();
  const { language } = useLanguage();
  const project = getProjectBySlug('scholar-indo')!;
  const nextProject = getProjectBySlug(project.nextProjectSlug);

  const [galleryIndex, setGalleryIndex] = useState<number | null>(null);
  const [pdfModalOpen, setPdfModalOpen] = useState(false);

  const isId = language === 'id';

  usePageMeta({
    title: tLoc(project.name, language),
    description: tLoc(project.shortDescription, language),
    path: project.route,
    type: 'article',
  });

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth' });
  };

  return (
    <PageWrapper>
      <article className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-12">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="mb-5 flex flex-wrap items-center gap-1.5 font-mono text-xs text-[var(--text-secondary)]"
        >
          <Link to="/" className="hover:text-[var(--accent-primary)]">
            {t('projects.detail.breadcrumbHome')}
          </Link>
          <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          <Link to="/projects" className="hover:text-[var(--accent-primary)]">
            {t('projects.detail.breadcrumbProjects')}
          </Link>
          <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          <span className="font-medium text-[var(--text-primary)]">
            {tLoc(project.name, language)}
          </span>
        </nav>

        {/* 1. Header Proyek */}
        <Reveal immediate delay={0}>
          <header className="pb-7">
            <h1 className="text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl">
              {tLoc(project.name, language)}
            </h1>

            <p className="mt-3 max-w-3xl text-base leading-relaxed text-[var(--text-secondary)]">
              {tLoc(project.shortDescription, language)}
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-2.5">
              {project.liveDemoUrl && (
                <a
                  href={project.liveDemoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-interactive inline-flex items-center gap-2 rounded-lg bg-[var(--accent-primary)] px-4 py-2 text-sm font-semibold text-white hover:opacity-90"
                >
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  <span>{t('common.liveDemo')}</span>
                </a>
              )}

              <button
                type="button"
                onClick={() => scrollToSection('scholar-indo-documentation')}
                className="btn-interactive inline-flex items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-2 text-sm font-medium text-[var(--text-primary)] hover:border-[var(--accent-primary)] cursor-pointer"
              >
                <Images className="h-4 w-4" aria-hidden="true" />
                <span>{isId ? 'Lihat Dokumentasi' : 'View Documentation'}</span>
              </button>

              {project.document && (
                <button
                  type="button"
                  onClick={() => scrollToSection('scholar-indo-manuscript')}
                  className="btn-interactive inline-flex items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-2 text-sm font-medium text-[var(--text-primary)] hover:border-[var(--accent-primary)] cursor-pointer"
                >
                  <FileText className="h-4 w-4" aria-hidden="true" />
                  <span>{isId ? 'Baca Naskah' : 'Read Manuscript'}</span>
                </button>
              )}

              <Link
                to="/projects"
                className="btn-interactive inline-flex items-center gap-1.5 rounded-lg px-2.5 py-2 font-mono text-xs text-[var(--text-secondary)] hover:text-[var(--accent-primary)]"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t('common.backToProjects')}</span>
              </Link>
            </div>
          </header>
        </Reveal>

        {/* 2. Informasi Proyek */}
        <Reveal immediate delay={0.09}>
          <section aria-label={t('projects.detail.metadata')}>
          <dl className="grid grid-cols-2 gap-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 md:grid-cols-4">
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
          </dl>
          </section>
        </Reveal>

        <div className="mt-10 space-y-10">
          {/* 3. Ringkasan Proyek */}
          <Reveal>
            <section>
              <h2 className="text-xl font-bold text-[var(--text-primary)] sm:text-2xl">
                {t('projects.detail.overview')}
              </h2>
              <div className="mt-3 space-y-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                {OVERVIEW_PARAGRAPHS.map((paragraph, idx) => (
                  <p key={idx}>{tLoc(paragraph, language)}</p>
                ))}
              </div>
            </section>
          </Reveal>

          {/* 4. Latar Belakang & Solusi yang Dikembangkan */}
          <Reveal>
            <section className="grid items-start gap-8 border-t border-[var(--border-subtle)] pt-8 md:grid-cols-2">
              <div>
                <h2 className="text-xl font-bold text-[var(--text-primary)]">
                  {isId ? 'Latar Belakang' : 'Background'}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                  {tLoc(BACKGROUND_TEXT, language)}
                </p>
              </div>

              <div>
                <h2 className="text-xl font-bold text-[var(--text-primary)]">
                  {isId ? 'Solusi yang Dikembangkan' : 'Developed Solution'}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                  {tLoc(SOLUTION_TEXT, language)}
                </p>
              </div>
            </section>
          </Reveal>

          {/* 5. Kontribusi */}
          <Reveal>
            <section className="border-t border-[var(--border-subtle)] pt-8">
              <h2 className="text-xl font-bold text-[var(--text-primary)] sm:text-2xl">
                {isId ? 'Kontribusi' : 'Contributions'}
              </h2>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                {CONTRIBUTIONS.map((item, idx) => (
                  <li key={idx}>{tLoc(item, language)}</li>
                ))}
              </ul>
            </section>
          </Reveal>

          {/* 6. Fitur Utama */}
          <Reveal>
            <section className="border-t border-[var(--border-subtle)] pt-8">
              <h2 className="text-xl font-bold text-[var(--text-primary)] sm:text-2xl">
                {isId ? 'Fitur Utama' : 'Key Features'}
              </h2>

              <div className="mt-4 grid gap-6 md:grid-cols-2">
                <div>
                  <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
                    {isId ? 'Fitur Pengguna' : 'User Features'}
                  </h3>
                  <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                    {USER_FEATURES.map((feat, idx) => (
                      <li key={idx}>{tLoc(feat, language)}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
                    {isId ? 'Fitur Administrator' : 'Administrator Features'}
                  </h3>
                  <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                    {ADMIN_FEATURES.map((feat, idx) => (
                      <li key={idx}>{tLoc(feat, language)}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>
          </Reveal>

          {/* 7. Dokumentasi Proyek (Screenshot Gallery) */}
          <Reveal>
            <section id="scholar-indo-documentation" className="border-t border-[var(--border-subtle)] pt-8">
              <h2 className="text-xl font-bold text-[var(--text-primary)] sm:text-2xl">
                {isId ? 'Dokumentasi Proyek' : 'Project Documentation'}
              </h2>

              <StaggerContainer staggerStep={0.08} className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {GALLERY_ITEMS.map((item, idx) => (
                  <StaggerItem key={item.id}>
                    <figure
                      className="hover-lift group flex h-full flex-col overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]"
                    >
                      <button
                        type="button"
                        onClick={() => setGalleryIndex(idx)}
                        aria-label={tLoc(item.caption, language)}
                        className="relative flex aspect-video w-full items-center justify-center overflow-hidden bg-[var(--bg-elevated)] p-2 cursor-zoom-in focus:outline-none"
                      >
                        <img
                          src={item.src}
                          alt={tLoc(item.alt, language)}
                          loading="lazy"
                          className="h-full w-auto max-w-full rounded object-contain transition-transform duration-200 group-hover:scale-[1.02]"
                        />
                        <span
                          aria-hidden="true"
                          className="absolute right-2.5 top-2.5 inline-flex h-7 w-7 items-center justify-center rounded-md border border-[var(--border-subtle)] bg-[var(--bg-primary)]/90 text-[var(--text-secondary)] opacity-0 shadow-sm transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
                        >
                          <Expand className="h-3.5 w-3.5" />
                        </span>
                      </button>

                      <figcaption className="border-t border-[var(--border-subtle)] px-3 py-2 text-xs font-medium text-[var(--text-primary)]">
                        {tLoc(item.caption, language)}
                      </figcaption>
                    </figure>
                  </StaggerItem>
                ))}
              </StaggerContainer>

              <GalleryLightbox
                items={GALLERY_ITEMS}
                activeIndex={galleryIndex}
                onClose={() => setGalleryIndex(null)}
                onChangeIndex={setGalleryIndex}
              />
            </section>
          </Reveal>

          {/* 8. Pengujian & Evaluasi */}
          <Reveal>
            <section className="border-t border-[var(--border-subtle)] pt-8">
              <h2 className="text-xl font-bold text-[var(--text-primary)] sm:text-2xl">
                {t('projects.detail.testing')}
              </h2>

              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5">
                  <p className="font-mono text-xs font-medium text-[var(--text-secondary)]">
                    Black Box Testing
                  </p>
                  <p className="mt-1.5 font-mono text-2xl font-bold text-[var(--accent-primary)]">
                    25/25
                  </p>
                  <p className="mt-1 text-sm font-medium text-[var(--text-primary)]">
                    {isId ? 'Skenario pengujian berhasil' : 'Test scenarios passed'}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {isId
                      ? '12 skenario antarmuka pengguna dan 13 skenario antarmuka administrator (mode demo).'
                      : '12 user interface scenarios and 13 administrator interface scenarios (demo mode).'}
                  </p>
                </div>

                <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5">
                  <p className="font-mono text-xs font-medium text-[var(--text-secondary)]">
                    System Usability Scale (SUS)
                  </p>
                  <p className="mt-1.5 font-mono text-2xl font-bold text-[var(--accent-primary)]">
                    {isId ? '75,75' : '75.75'}
                  </p>
                  <p className="mt-1 text-sm font-medium text-[var(--text-primary)]">
                    Acceptable
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {isId ? '10 responden.' : '10 respondents.'}
                  </p>
                </div>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                {isId
                  ? 'Pengujian fungsional dilakukan pada versi demonstrasi frontend menggunakan teknik Equivalence Partitioning, belum mencakup pengujian backend dan penyimpanan data pada server produksi. Hasil pengujian secara lengkap tersedia dalam naskah ilmiah.'
                  : 'Functional testing was performed on the frontend demonstration version using the Equivalence Partitioning technique and does not yet cover backend services or production server data persistence. Complete testing results are available in the research manuscript.'}
              </p>
            </section>
          </Reveal>

          {/* 9. Technology Stack */}
          <Reveal>
            <section className="border-t border-[var(--border-subtle)] pt-8">
              <h2 className="text-xl font-bold text-[var(--text-primary)] sm:text-2xl">
                {t('projects.detail.techStack')}
              </h2>

              <StaggerContainer staggerStep={0.08} className="mt-4 grid items-start gap-3.5 md:grid-cols-2">
                {project.techStackGroups.map((group) => (
                  <StaggerItem
                    key={group.label.en}
                    className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4"
                  >
                    <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
                      {tLoc(group.label, language)}
                    </h3>
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {group.items.map((item) => (
                        <TechnologyBadge key={item} name={item} size="sm" />
                      ))}
                    </div>
                  </StaggerItem>
                ))}
              </StaggerContainer>

              <p className="mt-3 text-xs leading-relaxed text-[var(--text-secondary)]">
                {isId
                  ? 'Catatan cakupan: Express.js dan SQLite digunakan pada prototipe backend lokal, sedangkan Hono dan Cloudflare D1 merupakan target pengembangan backend edge. Versi demonstrasi yang di-deploy secara online melalui Cloudflare Workers saat ini hanya mencakup antarmuka frontend.'
                  : 'Scope note: Express.js and SQLite are used in the local backend prototype, while Hono and Cloudflare D1 are planned edge backend targets. The online demonstration deployed via Cloudflare Workers currently serves the frontend only.'}
              </p>
            </section>
          </Reveal>

          {/* 10. Naskah Ilmiah */}
          {project.document && (
            <Reveal>
              <section id="scholar-indo-manuscript" className="border-t border-[var(--border-subtle)] pt-8">
                <h2 className="text-xl font-bold text-[var(--text-primary)] sm:text-2xl">
                  {isId ? 'Naskah Ilmiah' : 'Research Manuscript'}
                </h2>

                <div className="mt-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5">
                  <Badge variant="accent">
                    {isId ? 'Belum Dipublikasikan' : 'Unpublished'}
                  </Badge>

                  <h3 className="mt-3 text-base font-bold leading-snug text-[var(--text-primary)] sm:text-lg">
                    {project.document.title}
                  </h3>

                  <p className="mt-1.5 font-mono text-xs text-[var(--text-secondary)]">
                    {project.document.authors}
                  </p>

                  <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {isId
                      ? 'Membahas perancangan antarmuka, pengujian fungsional, dan evaluasi usability pada website Scholar Indo.'
                      : 'Covers user interface design, functional testing, and usability evaluation for the Scholar Indo website.'}
                  </p>

                  {project.document.pdfPath && (
                    <div className="mt-4 flex flex-wrap gap-2.5">
                      <button
                        type="button"
                        onClick={() => setPdfModalOpen(true)}
                        className="btn-interactive inline-flex items-center gap-2 rounded-lg bg-[var(--accent-primary)] px-4 py-2 text-sm font-semibold text-white hover:opacity-90 cursor-pointer"
                      >
                        <FileText className="h-4 w-4" aria-hidden="true" />
                        <span>{isId ? 'Baca Naskah' : 'Read Manuscript'}</span>
                      </button>

                      <a
                        href={project.document.pdfPath}
                        download
                        className="btn-interactive inline-flex items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-4 py-2 text-sm font-medium text-[var(--text-primary)] hover:border-[var(--accent-primary)]"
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

          {/* 11. Navigasi Proyek Berikutnya */}
          {nextProject && (
            <Reveal>
              <section className="border-t border-[var(--border-subtle)] pt-8">
                <Link
                  to={nextProject.route}
                  className="hover-lift group flex items-center justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5"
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
            </Reveal>
          )}
        </div>

        {project.document?.pdfPath && (
          <PdfPreviewModal
            isOpen={pdfModalOpen}
            onClose={() => setPdfModalOpen(false)}
            title={project.document.title}
            subtitle={isId ? 'Belum Dipublikasikan' : 'Unpublished'}
            filePath={project.document.pdfPath}
          />
        )}
      </article>
    </PageWrapper>
  );
}
