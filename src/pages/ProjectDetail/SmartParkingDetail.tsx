import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  ArrowLeft,
  ArrowRight,
  ChevronRight,
  Cpu,
  Download,
  Expand,
  FileText,
  Images,
  Play,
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
import { HardwareBadge } from '@/components/projects/HardwareBadge';
import type { LocalizedText, ProjectAsset } from '@/types/portfolio';

const OVERVIEW_PARAGRAPHS: LocalizedText[] = [
  {
    id: 'Smart Parking merupakan prototipe sistem parkir otomatis berbasis Internet of Things yang dikembangkan bersama tim. Sistem ini menggunakan ESP32 untuk mengintegrasikan autentikasi RFID, pendeteksian kendaraan, pengendalian palang parkir, dan pemantauan ketersediaan slot parkir.',
    en: 'Smart Parking is an Internet of Things-based automated parking system prototype developed collaboratively as a team project. It uses an ESP32 microcontroller to integrate RFID authentication, vehicle detection, barrier gate control, and parking slot availability monitoring.',
  },
  {
    id: 'Informasi kapasitas parkir dan status palang ditampilkan melalui layar LCD dan dashboard web yang berjalan pada jaringan Wi-Fi lokal ESP32. Cara kerja sistem dan pengoperasian prototipe dapat dilihat melalui video demonstrasi pada bagian Dokumentasi Proyek.',
    en: 'Parking capacity and barrier gate status are displayed on an LCD screen and a web dashboard running on the ESP32 local Wi-Fi network. System operation and prototype behavior can be seen in the demonstration video in the Project Documentation section.',
  },
];

const BACKGROUND_TEXT: LocalizedText = {
  id: 'Pengelolaan area parkir secara manual dapat menyebabkan kesalahan pencatatan kendaraan serta menyulitkan pengguna dalam mengetahui ketersediaan tempat parkir. Oleh karena itu, diperlukan sistem yang dapat membantu mengatur akses kendaraan dan memantau kapasitas parkir secara otomatis.',
  en: 'Manual parking management can lead to vehicle logging inaccuracies and make it difficult for drivers to check available parking spaces. Therefore, a system is needed to automate vehicle access control and capacity monitoring.',
};

const OBJECTIVES_TEXT: LocalizedText = {
  id: 'Mengembangkan prototipe sistem parkir berbasis IoT yang dapat mengatur akses kendaraan menggunakan RFID, mendeteksi kendaraan melalui sensor inframerah, serta menampilkan informasi ketersediaan slot parkir melalui LCD dan dashboard web lokal.',
  en: 'Develop an IoT-based parking prototype that regulates vehicle access using RFID, detects vehicles via infrared sensors, and presents parking slot availability on an LCD display and a local web dashboard.',
};

const CONTRIBUTIONS: LocalizedText[] = [
  {
    id: 'Merancang alur kerja dan logika pengendalian sistem parkir otomatis bersama tim.',
    en: 'Designed the automated parking workflow and control logic collaboratively with the team.',
  },
  {
    id: 'Mengembangkan pemrograman ESP32 untuk integrasi pembacaan RFID, sensor inframerah, motor servo, tampilan LCD, dan dashboard web lokal.',
    en: 'Developed ESP32 firmware integrating RFID tag reading, infrared sensors, servo motor actuation, LCD display output, and the local web dashboard.',
  },
  {
    id: 'Merakit rangkaian elektronik dan mengintegrasikan modul RFID, sensor inframerah, motor servo, LCD, dan modul catu daya ke mikrokontroler ESP32.',
    en: 'Assembled the electronic circuit and integrated the RFID module, infrared sensors, servo motors, LCD display, and power supply module with the ESP32 microcontroller.',
  },
  {
    id: 'Melakukan pengujian komponen, simulasi alur kendaraan, dan verifikasi sistem bersama anggota tim.',
    en: 'Conducted component verification, vehicle flow simulation, and end-to-end system testing alongside teammates.',
  },
];

const KEY_FEATURES: LocalizedText[] = [
  {
    id: 'Autentikasi akses kendaraan menggunakan kartu dan gelang RFID.',
    en: 'Vehicle access authentication using RFID cards and wristbands.',
  },
  {
    id: 'Penolakan akses untuk kartu atau gelang yang tidak terdaftar.',
    en: 'Automatic access rejection for unregistered RFID cards or wristbands.',
  },
  {
    id: 'Deteksi kendaraan menggunakan sensor inframerah (IR).',
    en: 'Vehicle detection using infrared (IR) sensors.',
  },
  {
    id: 'Pengendalian palang masuk dan keluar secara otomatis menggunakan motor servo.',
    en: 'Automated entry and exit barrier control using servo motors.',
  },
  {
    id: 'Pemantauan ketersediaan slot parkir dan status palang melalui LCD.',
    en: 'Real-time parking slot availability and gate status monitoring on an LCD display.',
  },
  {
    id: 'Dashboard web lokal untuk memantau kondisi area parkir secara real-time.',
    en: 'Local web dashboard for real-time parking status monitoring.',
  },
];

const FLOWCHART_ASSET: ProjectAsset = {
  id: 'sp-system-flowchart-landscape',
  src: '/projects/smart-parking/smart-parking-flowchart.png',
  alt: {
    id: 'Diagram alur sistem Smart Parking mulai dari kendaraan datang, pemeriksaan ketersediaan slot, kontrol servo, pembaruan LCD dan web, hingga kendaraan keluar',
    en: 'Smart Parking system workflow diagram showing vehicle arrival, slot availability check, servo gate control, LCD/web updates, and vehicle exit loop',
  },
  caption: {
    id: 'Diagram Alur Sistem Smart Parking',
    en: 'Smart Parking System Workflow Diagram',
  },
  variant: 'diagram',
};

const WORKFLOW_CARDS: { title: LocalizedText; description: LocalizedText }[] = [
  {
    title: { id: 'Alur Kendaraan Masuk', en: 'Vehicle Entry Flow' },
    description: {
      id: 'Saat kendaraan tiba di gerbang masuk, pengguna menempelkan kartu atau gelang RFID untuk diverifikasi oleh ESP32. Jika ID valid dan slot parkir masih tersedia, motor servo membuka palang masuk dan sensor inframerah memastikan kendaraan telah melintas sebelum kapasitas parkir diperbarui pada LCD serta dashboard web lokal.',
      en: 'When a vehicle arrives at the entry gate, the driver taps an RFID card or wristband verified by the ESP32. If the tag is authorized and slots are available, the servo opens the entry barrier and the infrared sensor confirms vehicle passage before updating capacity on the LCD and local web dashboard.',
    },
  },
  {
    title: { id: 'Alur Kendaraan Keluar', en: 'Vehicle Exit Flow' },
    description: {
      id: 'Saat kendaraan menuju gerbang keluar, sensor inframerah mendeteksi keberadaan kendaraan untuk memicu motor servo membuka palang keluar secara otomatis. Setelah kendaraan meninggalkan area parkir, jumlah slot yang tersedia bertambah dan informasi terbaru langsung ditampilkan pada LCD maupun dashboard web lokal.',
      en: 'As a vehicle approaches the exit gate, the infrared sensor detects it and triggers the servo motor to open the exit barrier automatically. Once the vehicle leaves, available slot capacity increments and updates immediately on both the LCD display and local web dashboard.',
    },
  },
];

const VISUAL_GALLERY_ITEMS: ProjectAsset[] = [
  {
    id: 'sp-proto',
    src: '/projects/smart-parking/prototype-showcase.jpg',
    alt: {
      id: 'Foto prototipe Smart Parking berbasis ESP32 dengan jalur miniatur, LCD, RFID, dan dashboard web lokal',
      en: 'ESP32-based Smart Parking hardware prototype with miniature track, LCD, RFID tags, and local web dashboard',
    },
    caption: {
      id: 'Prototipe & Dashboard Web Lokal',
      en: 'Prototype & Local Web Dashboard',
    },
    variant: 'photo',
  },
  {
    id: 'sp-flow-dev',
    src: '/projects/smart-parking/flowchart-pengembangan.png',
    alt: {
      id: 'Diagram alur pengembangan prototipe Smart Parking',
      en: 'Smart Parking prototype development flowchart',
    },
    caption: {
      id: 'Diagram Alur Pengembangan',
      en: 'Development Flowchart',
    },
    variant: 'diagram',
  },
  {
    id: 'sp-flow-sys',
    src: '/projects/smart-parking/flowchart-sistem.png',
    alt: {
      id: 'Diagram alur logika sistem Smart Parking',
      en: 'Smart Parking system logic flowchart',
    },
    caption: {
      id: 'Alur Logika Sistem',
      en: 'System Logic Flowchart',
    },
    variant: 'diagram',
  },
  {
    id: 'sp-test-table',
    src: '/projects/smart-parking/tabel-pengujian.png',
    alt: {
      id: 'Tabel hasil pengujian 8 skenario prototipe Smart Parking',
      en: 'Smart Parking 8-scenario functional test results table',
    },
    caption: {
      id: 'Tabel Hasil Pengujian',
      en: 'Test Results Table',
    },
    variant: 'diagram',
  },
  {
    id: 'sp-test-chart',
    src: '/projects/smart-parking/grafik-akurasi.png',
    alt: {
      id: 'Ringkasan uji komponen Smart Parking pada 5 modul utama',
      en: 'Smart Parking component test summary across 5 core modules',
    },
    caption: {
      id: 'Ringkasan Uji Komponen',
      en: 'Component Test Summary',
    },
    variant: 'diagram',
  },
];

const TECH_STACK_GROUPS = [
  {
    label: { id: 'Firmware & Library', en: 'Firmware & Libraries' },
    items: ['C++', 'Arduino Framework', 'ESP32Servo', 'MFRC522', 'LiquidCrystal_I2C', 'WiFi.h', 'WebServer.h'],
  },
  {
    label: { id: 'Alat Pengembangan', en: 'Development Tools' },
    items: ['Arduino IDE', 'Serial Monitor'],
  },
];

export function SmartParkingDetail() {
  const { t } = useTranslation();
  const { language } = useLanguage();
  const project = getProjectBySlug('smart-parking')!;
  const nextProject = getProjectBySlug(project.nextProjectSlug);

  const [flowchartLightboxIndex, setFlowchartLightboxIndex] = useState<number | null>(null);
  const [wiringLightboxIndex, setWiringLightboxIndex] = useState<number | null>(null);
  const [galleryIndex, setGalleryIndex] = useState<number | null>(null);
  const [pdfModalOpen, setPdfModalOpen] = useState(false);

  const isId = language === 'id';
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
              {project.videoDemo?.kind === 'local' && project.videoDemo.src && (
                <button
                  type="button"
                  onClick={() => scrollToSection('smart-parking-video')}
                  className="btn-interactive inline-flex items-center gap-2 rounded-lg bg-[var(--accent-primary)] px-4 py-2 text-sm font-semibold text-white hover:opacity-90 cursor-pointer"
                >
                  <Play className="h-4 w-4" aria-hidden="true" />
                  <span>{isId ? 'Tonton Demonstrasi' : 'Watch Demo'}</span>
                </button>
              )}

              <button
                type="button"
                onClick={() => scrollToSection('smart-parking-documentation')}
                className="btn-interactive inline-flex items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-2 text-sm font-medium text-[var(--text-primary)] hover:border-[var(--accent-primary)] cursor-pointer"
              >
                <Images className="h-4 w-4" aria-hidden="true" />
                <span>{isId ? 'Lihat Dokumentasi' : 'View Documentation'}</span>
              </button>

              {project.wiringDiagram && (
                <button
                  type="button"
                  onClick={() => scrollToSection('smart-parking-wiring')}
                  className="btn-interactive inline-flex items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-2 text-sm font-medium text-[var(--text-primary)] hover:border-[var(--accent-primary)] cursor-pointer"
                >
                  <Cpu className="h-4 w-4" aria-hidden="true" />
                  <span>Wiring Diagram</span>
                </button>
              )}

              {paperPdfPath && (
                <button
                  type="button"
                  onClick={() => scrollToSection('smart-parking-manuscript')}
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
              <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                {KEY_FEATURES.map((feat, idx) => (
                  <li key={idx}>{tLoc(feat, language)}</li>
                ))}
              </ul>
            </section>
          </Reveal>

          {/* 7. Alur Kerja Sistem */}
          <Reveal>
            <section className="border-t border-[var(--border-subtle)] pt-8">
              <h2 className="text-xl font-bold text-[var(--text-primary)] sm:text-2xl">
                {isId ? 'Alur Kerja Sistem' : 'System Workflow'}
              </h2>

              <figure className="mt-4 overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
                <button
                  type="button"
                  onClick={() => setFlowchartLightboxIndex(0)}
                  aria-label={isId ? 'Perbesar diagram alur sistem' : 'Zoom system workflow diagram'}
                  className="group relative block w-full bg-white p-4 cursor-zoom-in focus:outline-none"
                >
                  <img
                    src={FLOWCHART_ASSET.src}
                    alt={tLoc(FLOWCHART_ASSET.alt, language)}
                    loading="lazy"
                    className="mx-auto max-h-[420px] w-full object-contain"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-primary)]/90 px-2.5 py-1 font-mono text-xs text-[var(--text-primary)] shadow-sm"
                  >
                    <Expand className="h-3.5 w-3.5" />
                    {t('common.zoomIn')}
                  </span>
                </button>
              </figure>

              <GalleryLightbox
                items={[FLOWCHART_ASSET]}
                activeIndex={flowchartLightboxIndex}
                onClose={() => setFlowchartLightboxIndex(null)}
                onChangeIndex={setFlowchartLightboxIndex}
              />

              <div className="mt-4 grid gap-4 md:grid-cols-2">
                {WORKFLOW_CARDS.map((card) => (
                  <div
                    key={card.title.en}
                    className="h-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5"
                  >
                    <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
                      {tLoc(card.title, language)}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {tLoc(card.description, language)}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          </Reveal>

          {/* 8. Dokumentasi Proyek (Diagram Pengkabelan + Dokumentasi Visual + Video Demonstrasi) */}
          <Reveal>
            <section id="smart-parking-documentation" className="border-t border-[var(--border-subtle)] pt-8">
              <h2 className="text-xl font-bold text-[var(--text-primary)] sm:text-2xl">
                {isId ? 'Dokumentasi Proyek' : 'Project Documentation'}
              </h2>

              {/* Diagram Pengkabelan */}
              {project.wiringDiagram && (
                <div id="smart-parking-wiring" className="mt-5">
                  <h3 className="text-base font-bold text-[var(--text-primary)] sm:text-lg">
                    {isId ? 'Diagram Pengkabelan' : 'Wiring Diagram'}
                  </h3>

                  <figure className="mt-3 overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
                    <button
                      type="button"
                      onClick={() => setWiringLightboxIndex(0)}
                      aria-label={isId ? 'Perbesar diagram pengkabelan' : 'Zoom wiring diagram'}
                      className="group relative block w-full bg-white p-3 cursor-zoom-in focus:outline-none"
                    >
                      <img
                        src={project.wiringDiagram.src}
                        alt={tLoc(project.wiringDiagram.alt, language)}
                        loading="lazy"
                        className="mx-auto max-h-[460px] w-full object-contain"
                      />
                      <span
                        aria-hidden="true"
                        className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-primary)]/90 px-2.5 py-1 font-mono text-xs text-[var(--text-primary)] shadow-sm"
                      >
                        <Expand className="h-3.5 w-3.5" />
                        {t('common.zoomIn')}
                      </span>
                    </button>
                  </figure>

                  <GalleryLightbox
                    items={[
                      {
                        ...project.wiringDiagram,
                        caption: {
                          id: 'Diagram Pengkabelan Smart Parking Berbasis ESP32',
                          en: 'ESP32-Based Smart Parking Wiring Diagram',
                        },
                      },
                    ]}
                    activeIndex={wiringLightboxIndex}
                    onClose={() => setWiringLightboxIndex(null)}
                    onChangeIndex={setWiringLightboxIndex}
                  />
                </div>
              )}

              {/* Dokumentasi Visual */}
              <StaggerContainer staggerStep={0.08} className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {VISUAL_GALLERY_ITEMS.map((item, idx) => {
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
                              isDiagram ? 'bg-white p-1' : ''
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
                items={VISUAL_GALLERY_ITEMS}
                activeIndex={galleryIndex}
                onClose={() => setGalleryIndex(null)}
                onChangeIndex={setGalleryIndex}
              />

              {/* Video Demonstrasi */}
              {project.videoDemo?.kind === 'local' && project.videoDemo.src && (
                <div id="smart-parking-video" className="mt-8 scroll-mt-20">
                  <h3 className="text-base font-bold text-[var(--text-primary)] sm:text-lg">
                    {isId ? 'Video Demonstrasi' : 'Demonstration Video'}
                  </h3>

                  <div className="mt-3 overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-black shadow-[var(--shadow-sm)]">
                    <video
                      controls
                      preload="metadata"
                      poster="/projects/smart-parking/prototype-showcase.jpg"
                      playsInline
                      className="block max-h-[540px] w-full object-contain"
                    >
                      <source src={project.videoDemo.src} type="video/mp4" />
                    </video>
                  </div>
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

              <div className="mt-4 max-w-md rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5">
                <p className="font-mono text-xs font-medium text-[var(--text-secondary)]">
                  {isId ? 'Pengujian Fungsional' : 'Functional Testing'}
                </p>
                <p className="mt-1.5 font-mono text-2xl font-bold text-[var(--accent-primary)]">
                  8/8
                </p>
                <p className="mt-1 text-sm font-medium text-[var(--text-primary)]">
                  {isId ? 'Skenario pengujian berhasil.' : 'All test scenarios passed.'}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                  {isId
                    ? 'Pengujian dalam lingkungan prototipe terkontrol.'
                    : 'Tested in a controlled prototype environment.'}
                </p>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                {isId
                  ? 'Pengujian mencakup fungsi RFID, sensor inframerah, motor servo, tampilan LCD, konektivitas Wi-Fi lokal, dan pembaruan status pada dashboard web lokal. Seluruh skenario yang diuji berjalan sesuai logika sistem pada prototipe.'
                  : 'Testing covered RFID tag recognition, infrared sensors, servo motors, the LCD display, local Wi-Fi connectivity, and status updates on the local web dashboard. All tested scenarios operated according to the prototype logic.'}
              </p>
            </section>
          </Reveal>

          {/* 10. Komponen Perangkat Keras */}
          {project.hardwareComponents && (
            <Reveal>
              <section className="border-t border-[var(--border-subtle)] pt-8">
                <h2 className="text-xl font-bold text-[var(--text-primary)] sm:text-2xl">
                  {t('projects.detail.hardwareComponents')}
                </h2>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.hardwareComponents.map((part) => (
                    <HardwareBadge key={part} name={part} />
                  ))}
                </div>
              </section>
            </Reveal>
          )}

          {/* 11. Technology Stack */}
          <Reveal>
            <section className="border-t border-[var(--border-subtle)] pt-8">
              <h2 className="text-xl font-bold text-[var(--text-primary)] sm:text-2xl">
                {t('projects.detail.techStack')}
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

          {/* 12. Naskah Ilmiah */}
          {project.document && (
            <Reveal>
              <section id="smart-parking-manuscript" className="border-t border-[var(--border-subtle)] pt-8">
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
                      ? 'Membahas perancangan sistem, integrasi perangkat keras, alur kerja, dan pengujian prototipe Smart Parking berbasis ESP32.'
                      : 'Covers system design, hardware integration, workflow, and testing of the ESP32-based Smart Parking prototype.'}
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

          {/* 13. Navigasi Proyek Berikutnya */}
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
