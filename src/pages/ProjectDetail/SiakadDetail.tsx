import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  ArrowLeft,
  ArrowRight,
  ChevronRight,
  Expand,
  Images,
} from 'lucide-react';
import { getProjectBySlug } from '@/data/projects';
import { useLanguage } from '@/hooks/useLanguage';
import { usePageMeta } from '@/hooks/usePageMeta';
import { tLoc } from '@/lib/localize';
import { PageWrapper, Reveal, StaggerContainer, StaggerItem } from '@/components/ui/MotionPrimitives';
import { GalleryLightbox } from '@/components/gallery/GalleryLightbox';
import { TechnologyBadge } from '@/components/projects/TechnologyBadge';
import type { LocalizedText } from '@/types/portfolio';

const OVERVIEW_TEXT: LocalizedText = {
  id: 'SIAKAD merupakan aplikasi web yang dikembangkan untuk mempermudah pengelolaan informasi akademik dalam satu platform. Aplikasi ini menyediakan fitur pengelolaan data mahasiswa, dosen, dan mata kuliah, pengisian Kartu Rencana Studi (KRS), penginputan nilai, serta akses Kartu Hasil Studi (KHS). Setiap pengguna memiliki hak akses sesuai perannya sebagai administrator, dosen, atau mahasiswa.',
  en: 'SIAKAD is a web application built to simplify academic information management within a single platform. It supports managing student, lecturer, and course records, Course Plan Card (KRS) registration, grade entry, and access to Study Result Cards (KHS), with tailored access permissions for administrators, lecturers, and students.',
};

const BACKGROUND_TEXT: LocalizedText = {
  id: 'Pengelolaan data akademik secara manual dapat menyulitkan pencarian informasi, meningkatkan risiko kesalahan pencatatan, serta memperlambat proses administrasi. Oleh karena itu, diperlukan sistem yang dapat mengelola informasi akademik secara terpusat sesuai kebutuhan masing-masing pengguna.',
  en: 'Managing academic records manually can make information retrieval difficult, increase the risk of data entry errors, and slow down administrative processes. Therefore, a centralized system is needed to manage academic information according to each user’s role.',
};

const OBJECTIVES_TEXT: LocalizedText = {
  id: 'Mengembangkan sistem informasi akademik berbasis web yang memudahkan pengelolaan data akademik, pengisian KRS, dan penginputan nilai dengan hak akses yang disesuaikan untuk administrator, dosen, dan mahasiswa.',
  en: 'Develop a web-based academic information system that simplifies academic data management, course enrollment (KRS), and grade entry with access permissions tailored for administrators, lecturers, and students.',
};

const CONTRIBUTION_TEXT: LocalizedText = {
  id: 'Berkontribusi dalam pengembangan aplikasi web SIAKAD bersama tim.',
  en: 'Contributed to the collaborative team development of the SIAKAD web application.',
};

interface FeatureCategory {
  title: LocalizedText;
  items: LocalizedText[];
}

const FEATURE_CATEGORIES: FeatureCategory[] = [
  {
    title: { id: 'Administrator', en: 'Administrator' },
    items: [
      {
        id: 'Dashboard akademik dan riwayat aktivitas sistem.',
        en: 'Academic dashboard and system activity history.',
      },
      {
        id: 'Pengelolaan data mahasiswa dan dosen.',
        en: 'Student and lecturer record management.',
      },
      {
        id: 'Pengelolaan mata kuliah, kelas, dan program studi.',
        en: 'Course, class, and study program management.',
      },
    ],
  },
  {
    title: { id: 'Dosen', en: 'Lecturer' },
    items: [
      {
        id: 'Dashboard dosen.',
        en: 'Lecturer dashboard.',
      },
      {
        id: 'Informasi kelas dan daftar mahasiswa.',
        en: 'Class overview and student rosters.',
      },
      {
        id: 'Penginputan nilai mahasiswa.',
        en: 'Student grade entry.',
      },
    ],
  },
  {
    title: { id: 'Mahasiswa', en: 'Student' },
    items: [
      {
        id: 'Dashboard mahasiswa.',
        en: 'Student dashboard.',
      },
      {
        id: 'Pengisian Kartu Rencana Studi (KRS).',
        en: 'Course Plan Card (KRS) registration.',
      },
      {
        id: 'Akses Kartu Hasil Studi (KHS).',
        en: 'Study Result Card (KHS) access.',
      },
      {
        id: 'Informasi profil mahasiswa.',
        en: 'Student profile information.',
      },
    ],
  },
  {
    title: { id: 'Fitur Sistem', en: 'System Features' },
    items: [
      {
        id: 'Autentikasi pengguna.',
        en: 'User authentication.',
      },
      {
        id: 'Pengaturan hak akses berdasarkan peran (RBAC).',
        en: 'Role-based access control (RBAC).',
      },
      {
        id: 'Validasi input.',
        en: 'Input validation.',
      },
      {
        id: 'Pengelolaan sesi pengguna.',
        en: 'User session management.',
      },
    ],
  },
];

const TESTING_TEXT: LocalizedText = {
  id: 'Pengujian dilakukan untuk memastikan fitur utama aplikasi, seperti login, pengelolaan data akademik, validasi input, dan hak akses pengguna, dapat berjalan sesuai fungsinya.',
  en: 'Testing was conducted to verify that core application features—including login, academic record management, input validation, and role-based access control—operate as intended.',
};

const TECH_STACK_GROUPS: { label: LocalizedText; items: string[] }[] = [
  {
    label: { id: 'Backend', en: 'Backend' },
    items: ['PHP', 'Laravel'],
  },
  {
    label: { id: 'Frontend', en: 'Frontend' },
    items: ['Blade Template', 'HTML', 'CSS'],
  },
  {
    label: { id: 'Basis Data', en: 'Database' },
    items: ['MySQL'],
  },
  {
    label: { id: 'Alat Pengembangan', en: 'Development Tools' },
    items: ['Composer', 'phpMyAdmin', 'XAMPP', 'Visual Studio Code'],
  },
];

export function SiakadDetail() {
  const { t } = useTranslation();
  const { language } = useLanguage();
  const project = getProjectBySlug('siakad')!;
  const nextProject = getProjectBySlug(project.nextProjectSlug);

  const [galleryIndex, setGalleryIndex] = useState<number | null>(null);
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
              <button
                type="button"
                onClick={() => scrollToSection('siakad-documentation')}
                className="btn-interactive inline-flex items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-2 text-sm font-medium text-[var(--text-primary)] hover:border-[var(--accent-primary)] cursor-pointer"
              >
                <Images className="h-4 w-4" aria-hidden="true" />
                <span>{isId ? 'Lihat Dokumentasi' : 'View Documentation'}</span>
              </button>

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
                {isId ? 'Ringkasan Proyek' : 'Project Overview'}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                {tLoc(OVERVIEW_TEXT, language)}
              </p>
            </section>
          </Reveal>

          {/* 4. Latar Belakang dan Tujuan Proyek */}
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
                  {isId ? 'Tujuan Proyek' : 'Project Objectives'}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                  {tLoc(OBJECTIVES_TEXT, language)}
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
              <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                {tLoc(CONTRIBUTION_TEXT, language)}
              </p>
            </section>
          </Reveal>

          {/* 6. Fitur Utama */}
          <Reveal>
            <section className="border-t border-[var(--border-subtle)] pt-8">
              <h2 className="text-xl font-bold text-[var(--text-primary)] sm:text-2xl">
                {isId ? 'Fitur Utama' : 'Key Features'}
              </h2>

              <div className="mt-4 grid gap-4 md:grid-cols-2">
                {FEATURE_CATEGORIES.map((category) => (
                  <div
                    key={category.title.en}
                    className="h-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5"
                  >
                    <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
                      {tLoc(category.title, language)}
                    </h3>
                    <ul className="mt-3 list-disc space-y-1.5 pl-4 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {category.items.map((item, idx) => (
                        <li key={idx}>{tLoc(item, language)}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>
          </Reveal>

          {/* 7. Dokumentasi Proyek */}
          <Reveal>
            <section id="siakad-documentation" className="border-t border-[var(--border-subtle)] pt-8">
              <h2 className="text-xl font-bold text-[var(--text-primary)] sm:text-2xl">
                {isId ? 'Dokumentasi Proyek' : 'Project Documentation'}
              </h2>

              <StaggerContainer staggerStep={0.08} className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {project.gallery.map((item, idx) => (
                  <StaggerItem key={item.id}>
                    <figure
                      className="hover-lift group flex h-full flex-col overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]"
                    >
                      <button
                        type="button"
                        onClick={() => setGalleryIndex(idx)}
                        aria-label={tLoc(item.caption, language)}
                        className="relative flex aspect-video w-full items-center justify-center overflow-hidden bg-[var(--bg-elevated)] p-1.5 cursor-zoom-in focus:outline-none"
                      >
                        <img
                          src={item.src}
                          alt={tLoc(item.alt, language)}
                          loading="lazy"
                          className="h-full w-full rounded object-contain transition-transform duration-200 group-hover:scale-[1.02]"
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
                items={project.gallery}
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
                {isId ? 'Pengujian & Evaluasi' : 'Testing & Evaluation'}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                {tLoc(TESTING_TEXT, language)}
              </p>
            </section>
          </Reveal>

          {/* 9. Technology Stack */}
          <Reveal>
            <section className="border-t border-[var(--border-subtle)] pt-8">
              <h2 className="text-xl font-bold text-[var(--text-primary)] sm:text-2xl">
                Technology Stack
              </h2>

              <StaggerContainer staggerStep={0.08} className="mt-4 grid items-start gap-3.5 md:grid-cols-2">
                {TECH_STACK_GROUPS.map((group) => (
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
            </section>
          </Reveal>

          {/* 10. Navigasi Proyek Berikutnya */}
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
      </article>
    </PageWrapper>
  );
}
