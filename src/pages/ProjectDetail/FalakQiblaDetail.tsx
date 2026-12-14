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
import { siteConfig } from '@/data/siteConfig';
import { useLanguage } from '@/hooks/useLanguage';
import { usePageMeta } from '@/hooks/usePageMeta';
import { tLoc } from '@/lib/localize';
import { PageWrapper, Reveal, StaggerContainer, StaggerItem } from '@/components/ui/MotionPrimitives';
import { Badge } from '@/components/ui/Badge';
import { GalleryLightbox } from '@/components/gallery/GalleryLightbox';
import { PdfPreviewModal } from '@/components/ui/PdfPreviewModal';
import { TechnologyBadge } from '@/components/projects/TechnologyBadge';
import type { LocalizedText, ProjectAsset } from '@/types/portfolio';

const OVERVIEW_TEXT: LocalizedText = {
  id: 'Falak Qibla merupakan aplikasi Android yang dikembangkan bersama tim sebagai media pembelajaran ilmu falak dan penentuan arah kiblat. Aplikasi ini memungkinkan pengguna mengetahui arah kiblat berdasarkan lokasi, mempelajari proses perhitungannya, serta mengamati posisi benda langit melalui visualisasi dan simulasi interaktif.',
  en: 'Falak Qibla is an Android application developed collaboratively as an educational medium for Islamic astronomy (Ilmu Falak) and Qibla direction determination. It allows users to determine the Qibla direction based on location, study step-by-step calculations, and observe celestial body positions through interactive visualization and simulation.',
};

const BACKGROUND_TEXT: LocalizedText = {
  id: 'Aplikasi penunjuk arah kiblat umumnya hanya menampilkan hasil perhitungan tanpa menjelaskan bagaimana arah tersebut ditentukan. Hal ini membuat pengguna sulit memahami proses perhitungan arah kiblat serta hubungan antara lokasi pengamat, waktu pengamatan, dan posisi benda langit dalam ilmu falak.',
  en: 'Qibla direction apps typically display only the final result without explaining how that direction is calculated. This makes it difficult for users to understand the Qibla calculation process and the relationship between observer location, observation time, and celestial body positions in Islamic astronomy.',
};

const OBJECTIVES_TEXT: LocalizedText = {
  id: 'Mengembangkan aplikasi Android yang membantu pengguna mempelajari ilmu falak dan memahami proses perhitungan arah kiblat melalui penjelasan bertahap, visualisasi posisi benda langit, serta simulasi interaktif.',
  en: 'Develop an Android application that helps users learn Islamic astronomy and understand Qibla calculation through step-by-step explanations, celestial position visualization, and interactive simulation.',
};

const CONTRIBUTIONS: LocalizedText[] = [
  {
    id: 'Berkontribusi dalam integrasi fitur aplikasi menggunakan Flutter dan arsitektur BLoC.',
    en: 'Contributed to integrating application features using Flutter and BLoC state management architecture.',
  },
  {
    id: 'Mengintegrasikan fitur pemilihan lokasi, peta interaktif, kompas kiblat, rincian perhitungan, dan visualisasi Skyplot 2D.',
    en: 'Integrated location selection, interactive map, Qibla compass, calculation breakdowns, and 2D Skyplot visualization features.',
  },
  {
    id: 'Berpartisipasi dalam pengujian fungsional aplikasi dan optimalisasi responsivitas antarmuka pada perangkat Android.',
    en: 'Participated in functional application testing and UI responsiveness optimization across Android devices.',
  },
];

const LOCATION_FEATURES: LocalizedText[] = [
  {
    id: 'Deteksi lokasi melalui GPS.',
    en: 'Location detection via GPS.',
  },
  {
    id: 'Pencarian dan pemilihan lokasi melalui peta interaktif.',
    en: 'Location search and selection via interactive map.',
  },
  {
    id: 'Input koordinat manual dan pilihan kota yang tersedia.',
    en: 'Manual coordinate entry and preset city options.',
  },
  {
    id: 'Pemilihan tanggal dan waktu pengamatan.',
    en: 'Observation date and time selection.',
  },
  {
    id: 'Perhitungan arah kiblat dan jarak menuju Ka’bah.',
    en: 'Qibla direction and distance-to-Kaaba calculation.',
  },
  {
    id: 'Kompas kiblat interaktif.',
    en: 'Interactive Qibla compass.',
  },
];

const LEARNING_FEATURES: LocalizedText[] = [
  {
    id: 'Rincian langkah perhitungan arah kiblat.',
    en: 'Step-by-step Qibla direction calculation breakdown.',
  },
  {
    id: 'Kajian posisi Matahari, Bulan, Venus, dan Jupiter.',
    en: 'Celestial position studies for the Sun, Moon, Venus, and Jupiter.',
  },
  {
    id: 'Visualisasi posisi benda langit melalui Skyplot 2D.',
    en: 'Celestial body position visualization via 2D Skyplot.',
  },
  {
    id: 'Simulasi interaktif melalui mode Drag & Input.',
    en: 'Interactive exploration via Drag & Input simulation mode.',
  },
  {
    id: 'Glosarium dan referensi ilmiah.',
    en: 'Glossary and scientific references.',
  },
  {
    id: 'Dukungan Light Mode dan Dark Mode.',
    en: 'Light Mode and Dark Mode support.',
  },
];

const SCIENTIFIC_METHODS: { name: string; description: LocalizedText }[] = [
  {
    name: 'Spherical Trigonometry',
    description: {
      id: 'Digunakan dalam perhitungan azimut arah kiblat berdasarkan koordinat lokasi pengamat dan Ka’bah.',
      en: 'Used to compute Qibla azimuth from observer and Kaaba coordinates.',
    },
  },
  {
    name: 'Vincenty Geodesic Calculation',
    description: {
      id: 'Digunakan untuk menghitung jarak geodetik dari lokasi pengamat menuju Ka’bah.',
      en: 'Used to calculate the geodesic surface distance from the observer location to the Kaaba.',
    },
  },
  {
    name: 'VSOP87',
    description: {
      id: 'Digunakan dalam perhitungan astronomi untuk kajian posisi benda langit.',
      en: 'Used in astronomical calculations for celestial body position studies.',
    },
  },
  {
    name: 'ELP2000',
    description: {
      id: 'Digunakan dalam perhitungan posisi Bulan.',
      en: 'Used for calculating lunar ephemeris positions.',
    },
  },
];

const GALLERY_ITEMS: ProjectAsset[] = [
  {
    id: 'fq-home',
    src: '/projects/falak-qibla/beranda-aplikasi.jpeg',
    alt: {
      id: 'Tampilan beranda aplikasi Falak Qibla',
      en: 'Falak Qibla application home screen',
    },
    caption: {
      id: 'Beranda Aplikasi',
      en: 'App Home Screen',
    },
    variant: 'mobile',
  },
  {
    id: 'fq-location',
    src: '/projects/falak-qibla/input-lokasi-waktu.jpeg',
    alt: {
      id: 'Tampilan pemilihan lokasi dan waktu pengamatan Falak Qibla',
      en: 'Falak Qibla location and observation time screen',
    },
    caption: {
      id: 'Pemilihan Lokasi & Waktu',
      en: 'Location & Time Selection',
    },
    variant: 'mobile',
  },
  {
    id: 'fq-compass',
    src: '/projects/falak-qibla/kompas-arah-kiblat.jpeg',
    alt: {
      id: 'Tampilan kompas arah kiblat Falak Qibla',
      en: 'Falak Qibla Qibla compass screen',
    },
    caption: {
      id: 'Kompas Kiblat',
      en: 'Qibla Compass',
    },
    variant: 'mobile',
  },
  {
    id: 'fq-skyplot-sun',
    src: '/projects/falak-qibla/skyplot-matahari.png',
    alt: {
      id: 'Visualisasi Skyplot 2D posisi Matahari',
      en: '2D Skyplot visualization for Sun position',
    },
    caption: {
      id: 'Skyplot 2D (Matahari)',
      en: '2D Skyplot (Sun)',
    },
    variant: 'desktop',
  },
  {
    id: 'fq-drag-sim',
    src: '/projects/falak-qibla/simulasi-drag-input.png',
    alt: {
      id: 'Simulasi interaktif Drag & Input pada Skyplot 2D',
      en: 'Drag & Input interactive simulation mode',
    },
    caption: {
      id: 'Simulasi Drag & Input',
      en: 'Drag & Input Simulation',
    },
    variant: 'desktop',
  },
  {
    id: 'fq-moon-jyp',
    src: '/projects/falak-qibla/skyplot-bulan-jayapura.png',
    alt: {
      id: 'Visualisasi Skyplot 2D posisi Bulan di Jayapura',
      en: '2D Skyplot Moon position in Jayapura',
    },
    caption: {
      id: 'Skyplot 2D (Bulan – Jayapura)',
      en: '2D Skyplot (Moon – Jayapura)',
    },
    variant: 'desktop',
  },
  {
    id: 'fq-moon-srg',
    src: '/projects/falak-qibla/skyplot-bulan-serang.png',
    alt: {
      id: 'Visualisasi perbandingan koordinat Jayapura dan Serang pada Skyplot 2D',
      en: '2D Skyplot location comparison between Jayapura and Serang',
    },
    caption: {
      id: 'Skyplot 2D (Bulan – Serang)',
      en: '2D Skyplot (Moon – Serang)',
    },
    variant: 'desktop',
  },
  {
    id: 'fq-flow-calc',
    src: '/projects/falak-qibla/flowchart-perhitungan.png',
    alt: {
      id: 'Diagram alur sistem perhitungan arah kiblat dan benda langit',
      en: 'System calculation pipeline flowchart',
    },
    caption: {
      id: 'Diagram Alur Perhitungan',
      en: 'Calculation Flowchart',
    },
    variant: 'diagram',
  },
  {
    id: 'fq-flow-explore',
    src: '/projects/falak-qibla/flowchart-eksplorasi.png',
    alt: {
      id: 'Diagram alur mode eksplorasi pembelajaran Falak Qibla',
      en: 'Interactive exploration learning flowchart',
    },
    caption: {
      id: 'Diagram Alur Eksplorasi',
      en: 'Exploration Flowchart',
    },
    variant: 'diagram',
  },
  {
    id: 'fq-team-photo',
    src: '/projects/falak-qibla/falak-qibla-team.jpeg',
    alt: {
      id: 'Foto anggota tim pengembang Falak Qibla',
      en: 'Falak Qibla development team photo',
    },
    caption: {
      id: 'Tim Pengembang Falak Qibla',
      en: 'Falak Qibla Development Team',
    },
    variant: 'photo',
  },
];

const TESTING_POINTS: LocalizedText[] = [
  {
    id: 'Pengujian fungsional pada fitur utama, termasuk pemilihan lokasi, perhitungan arah kiblat, dan visualisasi posisi benda langit berdasarkan tanggal dan waktu pengamatan.',
    en: 'Functional testing across core features, including location selection, Qibla direction calculation, and celestial position visualization based on observation date and time.',
  },
  {
    id: 'Pemeriksaan fungsi aplikasi dan responsivitas antarmuka pada perangkat Android.',
    en: 'Application workflow checks and UI responsiveness verification on Android devices.',
  },
];

export function FalakQiblaDetail() {
  const { t } = useTranslation();
  const { language } = useLanguage();
  const project = getProjectBySlug('falak-qibla')!;
  const nextProject = getProjectBySlug(project.nextProjectSlug);

  const [galleryIndex, setGalleryIndex] = useState<number | null>(null);
  const [pdfModalOpen, setPdfModalOpen] = useState(false);

  const isId = language === 'id';
  const apkUrl = siteConfig.falakQiblaApkUrl.trim();
  const paperPdfPath = project.document?.pdfPath?.trim() ?? '';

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
              {apkUrl && (
                <a
                  href={apkUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-interactive inline-flex items-center gap-2 rounded-lg bg-[var(--accent-primary)] px-4 py-2 text-sm font-semibold text-white hover:opacity-90"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>{t('common.downloadApk')}</span>
                </a>
              )}

              <button
                type="button"
                onClick={() => scrollToSection('falak-qibla-documentation')}
                className="btn-interactive inline-flex items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-2 text-sm font-medium text-[var(--text-primary)] hover:border-[var(--accent-primary)] cursor-pointer"
              >
                <Images className="h-4 w-4" aria-hidden="true" />
                <span>{isId ? 'Lihat Dokumentasi' : 'View Documentation'}</span>
              </button>

              {paperPdfPath && (
                <button
                  type="button"
                  onClick={() => scrollToSection('falak-qibla-manuscript')}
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

            {apkUrl && (
              <p className="mt-2.5 text-xs text-[var(--text-secondary)]">
                {isId
                  ? 'APK merupakan prototipe Android yang memerlukan instalasi manual pada perangkat.'
                  : 'The APK is an Android prototype requiring manual installation on the device.'}
              </p>
            )}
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
              <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                {tLoc(OVERVIEW_TEXT, language)}
              </p>
            </section>
          </Reveal>

          {/* 4. Latar Belakang & Tujuan Proyek */}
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

              <div className="mt-4 grid gap-6 md:grid-cols-2">
                <div>
                  <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
                    {isId ? 'Lokasi & Perhitungan' : 'Location & Calculation'}
                  </h3>
                  <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                    {LOCATION_FEATURES.map((feat, idx) => (
                      <li key={idx}>{tLoc(feat, language)}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
                    {isId ? 'Pembelajaran & Visualisasi' : 'Learning & Visualization'}
                  </h3>
                  <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                    {LEARNING_FEATURES.map((feat, idx) => (
                      <li key={idx}>{tLoc(feat, language)}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>
          </Reveal>

          {/* 7. Metode Ilmiah */}
          <Reveal>
            <section className="border-t border-[var(--border-subtle)] pt-8">
              <h2 className="text-xl font-bold text-[var(--text-primary)] sm:text-2xl">
                {t('projects.detail.scientificMethods')}
              </h2>

              <dl className="mt-4 grid gap-3.5 sm:grid-cols-2">
                {SCIENTIFIC_METHODS.map((method) => (
                  <div
                    key={method.name}
                    className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4"
                  >
                    <dt className="font-mono text-sm font-semibold text-[var(--accent-primary)]">
                      {method.name}
                    </dt>
                    <dd className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {tLoc(method.description, language)}
                    </dd>
                  </div>
                ))}
              </dl>

              <p className="mt-3 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
                {isId
                  ? 'Falak Qibla dikembangkan sebagai prototipe media pembelajaran ilmu falak dan belum melalui validasi ilmiah independen.'
                  : 'Falak Qibla was developed as an Islamic astronomy learning prototype and has not undergone independent scientific validation.'}
              </p>
            </section>
          </Reveal>

          {/* 8. Dokumentasi Proyek (Galeri + Dokumentasi Video) */}
          <Reveal>
            <section id="falak-qibla-documentation" className="border-t border-[var(--border-subtle)] pt-8">
              <h2 className="text-xl font-bold text-[var(--text-primary)] sm:text-2xl">
                {isId ? 'Dokumentasi Proyek' : 'Project Documentation'}
              </h2>

              <StaggerContainer staggerStep={0.08} className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {GALLERY_ITEMS.map((item, idx) => {
                  const isMobile = item.variant === 'mobile';
                  const isDiagram = item.variant === 'diagram';

                  return (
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
                            className={`h-full w-auto max-w-full rounded object-contain transition-transform duration-200 group-hover:scale-[1.02] ${
                              isDiagram
                                ? 'bg-white p-1'
                                : isMobile
                                  ? 'border border-[var(--border-subtle)] bg-white shadow-sm'
                                  : ''
                            }`}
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
                  );
                })}
              </StaggerContainer>

              <GalleryLightbox
                items={GALLERY_ITEMS}
                activeIndex={galleryIndex}
                onClose={() => setGalleryIndex(null)}
                onChangeIndex={setGalleryIndex}
              />

              {/* Subbagian Dokumentasi Video */}
              {project.videoDemo?.embedUrl && (
                <div className="mt-8">
                  <h3 className="text-base font-bold text-[var(--text-primary)] sm:text-lg">
                    {isId ? 'Dokumentasi Video' : 'Video Documentation'}
                  </h3>

                  <div className="mt-3 aspect-video w-full overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-black shadow-[var(--shadow-sm)]">
                    <iframe
                      src={project.videoDemo.embedUrl}
                      title={isId ? 'Dokumentasi Video' : 'Video Documentation'}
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
                        <span>{isId ? 'Tonton di YouTube' : 'Watch on YouTube'}</span>
                      </a>
                    </div>
                  )}
                </div>
              )}
            </section>
          </Reveal>

          {/* 9. Pengujian & Evaluasi */}
          <Reveal>
            <section className="border-t border-[var(--border-subtle)] pt-8">
              <h2 className="text-xl font-bold text-[var(--text-primary)] sm:text-2xl">
                {t('projects.detail.testing')}
              </h2>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                {TESTING_POINTS.map((point, idx) => (
                  <li key={idx}>{tLoc(point, language)}</li>
                ))}
              </ul>
            </section>
          </Reveal>

          {/* 10. Technology Stack */}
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
            </section>
          </Reveal>

          {/* 11. Naskah Ilmiah */}
          {project.document && (
            <Reveal>
              <section id="falak-qibla-manuscript" className="border-t border-[var(--border-subtle)] pt-8">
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
                      ? 'Membahas perancangan aplikasi Falak Qibla sebagai media pembelajaran, perhitungan arah kiblat, dan visualisasi posisi benda langit.'
                      : 'Covers the design of the Falak Qibla application as a learning medium, Qibla direction computation, and celestial position visualization.'}
                  </p>

                  {paperPdfPath && (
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
                        href={paperPdfPath}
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

          {/* 12. Navigasi Proyek Berikutnya */}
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

        {paperPdfPath && project.document && (
          <PdfPreviewModal
            isOpen={pdfModalOpen}
            onClose={() => setPdfModalOpen(false)}
            title={project.document.title}
            subtitle={isId ? 'Belum Dipublikasikan' : 'Unpublished'}
            filePath={paperPdfPath}
          />
        )}
      </article>
    </PageWrapper>
  );
}
