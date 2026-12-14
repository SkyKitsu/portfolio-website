import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import type { LocalizedText, ProjectData } from '@/types/portfolio';
import { useLanguage } from '@/hooks/useLanguage';
import { tLoc } from '@/lib/localize';

interface ProjectCardProps {
  project: ProjectData;
}

const COMPACT_DESCRIPTIONS: Record<string, LocalizedText> = {
  'scholar-indo': {
    id: 'Platform berbasis web untuk pengelolaan kelas bahasa asing, pendaftaran peserta, dan administrasi kegiatan Scholar Indo.',
    en: "A web-based platform for managing language classes, student registration, and Scholar Indo's administrative activities.",
  },
  'falak-qibla': {
    id: 'Aplikasi Android untuk pembelajaran ilmu falak dan penentuan arah kiblat secara interaktif.',
    en: 'An interactive Android application for learning Islamic astronomy and determining the Qibla direction.',
  },
  'smart-parking': {
    id: 'Prototipe sistem parkir otomatis berbasis IoT untuk pengendalian palang dan pemantauan kapasitas parkir.',
    en: 'An IoT-based automated parking prototype for gate control and parking capacity monitoring.',
  },
  siakad: {
    id: 'Sistem informasi akademik berbasis web untuk pengelolaan data mahasiswa, dosen, dan kegiatan perkuliahan.',
    en: 'A web-based academic information system for managing student data, lecturer data, and academic activities.',
  },
  'labbook-fsains': {
    id: 'Aplikasi mobile untuk mempermudah pemesanan laboratorium dan pengelolaan jadwal penggunaan fasilitas akademik.',
    en: 'A mobile application designed to simplify laboratory reservations and academic facility scheduling.',
  },
};

export function ProjectCard({ project }: ProjectCardProps) {
  const { t } = useTranslation();
  const { language } = useLanguage();

  const isFramedMobile = project.slug === 'labbook-fsains';
  const isUnframedMobile = project.slug === 'falak-qibla';
  const thumbnailSrc =
    project.slug === 'smart-parking'
      ? '/projects/smart-parking/prototype-showcase.jpg'
      : project.thumbnail;
  const description = COMPACT_DESCRIPTIONS[project.slug] ?? project.shortDescription;

  return (
    <article className="hover-lift group flex h-full flex-col overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
      {/* 16:9 Thumbnail */}
      <Link
        to={project.route}
        className="relative flex aspect-video w-full items-center justify-center overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-2.5"
      >
        {isUnframedMobile ? (
          <img
            src={thumbnailSrc}
            alt={tLoc(project.thumbnailAlt, language)}
            loading="lazy"
            className="h-full w-auto rounded-lg border border-[var(--border-subtle)] bg-white object-contain shadow-sm transition-transform duration-200 group-hover:scale-[1.03]"
          />
        ) : isFramedMobile ? (
          <img
            src={thumbnailSrc}
            alt={tLoc(project.thumbnailAlt, language)}
            loading="lazy"
            className="h-full w-auto object-contain transition-transform duration-200 group-hover:scale-[1.03]"
          />
        ) : (
          <img
            src={thumbnailSrc}
            alt={tLoc(project.thumbnailAlt, language)}
            loading="lazy"
            className="h-full w-full rounded-md object-contain transition-transform duration-200 group-hover:scale-[1.03]"
          />
        )}
      </Link>

      {/* Body */}
      <div className="flex flex-1 flex-col p-5">
        <h2 className="text-lg font-bold tracking-tight text-[var(--text-primary)]">
          <Link to={project.route} className="transition-colors hover:text-[var(--accent-primary)]">
            {tLoc(project.name, language)}
          </Link>
        </h2>

        <p className="mt-2 flex-1 text-sm leading-relaxed text-[var(--text-secondary)]">
          {tLoc(description, language)}
        </p>

        <div className="mt-5">
          <Link
            to={project.route}
            className="btn-interactive flex min-h-[44px] sm:min-h-0 w-full items-center justify-center rounded-md bg-[var(--accent-primary)] px-4 py-2.5 sm:py-2 text-xs font-semibold text-white hover:opacity-90"
          >
            {t('common.viewCaseStudy')}
          </Link>
        </div>
      </div>
    </article>
  );
}
