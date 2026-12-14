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
  id: 'LabBook FSains merupakan aplikasi Android yang dirancang untuk mempermudah pemesanan laboratorium di Fakultas Sains UIN SMH Banten. Aplikasi ini memungkinkan pengguna melihat kategori laboratorium, memilih tanggal penggunaan, dan menentukan jadwal pemesanan melalui satu platform.',
  en: 'LabBook FSains is an Android application designed to simplify laboratory reservations at the Faculty of Science, UIN SMH Banten. It enables users to browse laboratory categories, select an intended date, and schedule bookings within a single platform.',
};

const BACKGROUND_TEXT: LocalizedText = {
  id: 'Pemesanan laboratorium secara manual menyulitkan pengguna untuk mengetahui ketersediaan jadwal dan dapat menyebabkan bentrokan jadwal penggunaan. Selain itu, belum adanya informasi yang terpusat membuat proses pemesanan dan koordinasi penggunaan laboratorium kurang efisien.',
  en: 'Manual laboratory booking makes it difficult to check schedule availability and often increases the risk of overlapping reservations. Without a centralized source of schedule information, booking coordination across laboratory users becomes slow and error-prone.',
};

const OBJECTIVES_TEXT: LocalizedText = {
  id: 'Mengembangkan aplikasi Android yang memudahkan pengguna untuk melihat ketersediaan jadwal laboratorium dan melakukan pemesanan secara digital, sehingga proses pemesanan menjadi lebih praktis dan terorganisir.',
  en: 'Develop an Android application that makes it straightforward for users to check laboratory schedule availability and reserve slots digitally, resulting in a more practical and organized booking workflow.',
};

const CONTRIBUTIONS: LocalizedText[] = [
  {
    id: 'Merancang antarmuka aplikasi menggunakan Figma dengan memperhatikan kemudahan penggunaan.',
    en: 'Designed the application user interface in Figma with a clear focus on usability.',
  },
  {
    id: 'Mendesain logo dan identitas visual LabBook FSains.',
    en: 'Designed the LabBook FSains application logo and visual identity.',
  },
  {
    id: 'Menentukan palet warna, latar belakang, dan tata letak antarmuka aplikasi.',
    en: 'Defined the color palette, screen backgrounds, and interface layout structure.',
  },
  {
    id: 'Berkolaborasi dengan tim pengembang dalam penerapan desain antarmuka.',
    en: 'Collaborated with the development team to ensure accurate UI implementation.',
  },
];

const KEY_FEATURES: LocalizedText[] = [
  {
    id: 'Halaman pembuka dengan logo dan identitas visual LabBook FSains.',
    en: 'Opening welcome screen featuring the LabBook FSains logo and visual identity.',
  },
  {
    id: 'Login menggunakan email dan kata sandi.',
    en: 'Login screen using email and password credentials.',
  },
  {
    id: 'Katalog laboratorium Informatika, Fisika, Kimia, Biologi, dan Matematika.',
    en: 'Laboratory catalog covering Informatics, Physics, Chemistry, Biology, and Mathematics.',
  },
  {
    id: 'Pemesanan laboratorium berdasarkan jenis laboratorium, tanggal, dan waktu penggunaan.',
    en: 'Laboratory reservation by lab category, date, and usage time slot.',
  },
];

interface DocumentationCardMeta {
  title: LocalizedText;
  subtitle: LocalizedText;
}

const DOC_CARD_LABELS: DocumentationCardMeta[] = [
  {
    title: { id: 'Welcome Screen', en: 'Welcome Screen' },
    subtitle: {
      id: 'Halaman pembuka dengan logo dan identitas visual aplikasi.',
      en: 'Opening screen featuring the app logo and visual identity.',
    },
  },
  {
    title: { id: 'Halaman Login', en: 'Login Screen' },
    subtitle: {
      id: 'Tampilan login menggunakan email dan kata sandi.',
      en: 'Authentication screen using email and password.',
    },
  },
  {
    title: { id: 'Katalog Laboratorium', en: 'Laboratory Catalog' },
    subtitle: {
      id: 'Daftar kategori laboratorium yang tersedia.',
      en: 'Directory of available laboratory categories.',
    },
  },
  {
    title: { id: 'Formulir Pemesanan', en: 'Booking Form' },
    subtitle: {
      id: 'Tampilan pemilihan laboratorium, tanggal, dan waktu penggunaan.',
      en: 'Reservation view for selecting lab category, date, and time.',
    },
  },
];

const DEVELOPMENT_RESULTS_TEXT: LocalizedText = {
  id: 'LabBook FSains berhasil dikembangkan sebagai aplikasi Android dengan fitur login, katalog laboratorium, dan pemesanan jadwal. Aplikasi dapat dijalankan sesuai alur yang telah dirancang.',
  en: 'LabBook FSains was built as a working Android application supporting login, a laboratory catalog, and schedule reservations, operating cleanly along the designed user flows.',
};

const TECH_STACK_GROUPS: { label: LocalizedText; items: string[] }[] = [
  {
    label: { id: 'Pengembangan Mobile', en: 'Mobile Development' },
    items: ['Dart', 'Flutter', 'Android'],
  },
  {
    label: { id: 'Backend & Basis Data', en: 'Backend & Database' },
    items: ['Supabase'],
  },
  {
    label: { id: 'Alat Desain', en: 'Design Tools' },
    items: ['Figma'],
  },
];

export function LabBookFsainsDetail() {
  const { t } = useTranslation();
  const { language } = useLanguage();
  const project = getProjectBySlug('labbook-fsains')!;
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

            {project.subtitle && (
              <p className="mt-1 font-mono text-sm font-medium text-[var(--accent-primary)] sm:text-base">
                {tLoc(project.subtitle, language)}
              </p>
            )}

            <p className="mt-3 max-w-3xl text-base leading-relaxed text-[var(--text-secondary)]">
              {tLoc(project.shortDescription, language)}
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => scrollToSection('labbook-documentation')}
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
              <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                {KEY_FEATURES.map((feat, idx) => (
                  <li key={idx}>{tLoc(feat, language)}</li>
                ))}
              </ul>
            </section>
          </Reveal>

          {/* 7. Dokumentasi Proyek */}
          <Reveal>
            <section id="labbook-documentation" className="border-t border-[var(--border-subtle)] pt-8">
              <h2 className="text-xl font-bold text-[var(--text-primary)] sm:text-2xl">
                {isId ? 'Dokumentasi Proyek' : 'Project Documentation'}
              </h2>

              <StaggerContainer staggerStep={0.08} className="mt-4 grid grid-cols-2 gap-4 lg:grid-cols-4">
                {project.gallery.map((item, idx) => {
                  const labelMeta = DOC_CARD_LABELS[idx];

                  return (
                    <StaggerItem key={item.id}>
                      <figure
                        className="hover-lift group flex h-full flex-col overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]"
                      >
                        <button
                          type="button"
                          onClick={() => setGalleryIndex(idx)}
                          aria-label={tLoc(labelMeta?.title ?? item.caption, language)}
                          className="relative flex aspect-[9/16] w-full items-center justify-center overflow-hidden bg-[var(--bg-elevated)] p-2 cursor-zoom-in focus:outline-none"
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

                        <figcaption className="flex-1 border-t border-[var(--border-subtle)] px-3 py-2.5">
                          <p className="text-xs font-semibold text-[var(--text-primary)]">
                            {tLoc(labelMeta?.title ?? item.caption, language)}
                          </p>
                          {labelMeta && (
                            <p className="mt-0.5 text-[11px] leading-snug text-[var(--text-secondary)]">
                              {tLoc(labelMeta.subtitle, language)}
                            </p>
                          )}
                        </figcaption>
                      </figure>
                    </StaggerItem>
                  );
                })}
              </StaggerContainer>

              <GalleryLightbox
                items={project.gallery}
                activeIndex={galleryIndex}
                onClose={() => setGalleryIndex(null)}
                onChangeIndex={setGalleryIndex}
              />
            </section>
          </Reveal>

          {/* 8. Hasil Pengembangan */}
          <Reveal>
            <section className="border-t border-[var(--border-subtle)] pt-8">
              <h2 className="text-xl font-bold text-[var(--text-primary)] sm:text-2xl">
                {isId ? 'Hasil Pengembangan' : 'Development Results'}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                {tLoc(DEVELOPMENT_RESULTS_TEXT, language)}
              </p>
            </section>
          </Reveal>

          {/* 9. Technology Stack */}
          <Reveal>
            <section className="border-t border-[var(--border-subtle)] pt-8">
              <h2 className="text-xl font-bold text-[var(--text-primary)] sm:text-2xl">
                Technology Stack
              </h2>

              <StaggerContainer staggerStep={0.08} className="mt-4 grid gap-3.5 md:grid-cols-3">
                {TECH_STACK_GROUPS.map((group) => (
                  <StaggerItem
                    key={group.label.en}
                    className="h-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4"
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
