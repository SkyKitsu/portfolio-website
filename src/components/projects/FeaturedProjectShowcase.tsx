import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { siteConfig } from '@/data/siteConfig';
import { useLanguage } from '@/hooks/useLanguage';
import { tLoc } from '@/lib/localize';
import { Reveal } from '@/components/ui/MotionPrimitives';

/**
 * Minimalist Featured Project Showcase tailored specifically for the Home page.
 * Keeps full technical metadata, badges, and role details strictly on `/projects` and `/projects/:slug`.
 */
export function FeaturedProjectShowcase() {
  const { t } = useTranslation();
  const { language } = useLanguage();

  const scholarIndo = {
    route: '/projects/scholar-indo',
    title: 'Scholar Indo',
    description: {
      en: "A web-based platform for managing language classes, student registration, and Scholar Indo's administrative activities.",
      id: 'Platform berbasis web untuk pengelolaan kelas bahasa asing, pendaftaran peserta, dan administrasi kegiatan Scholar Indo.',
    },
    thumbnail: '/projects/scholar-indo/beranda.png',
    thumbnailAlt: {
      en: 'Scholar Indo web application homepage screenshot',
      id: 'Tangkapan layar beranda website Scholar Indo',
    },
  };

  const secondaryProjects = [
    {
      slug: 'falak-qibla',
      route: '/projects/falak-qibla',
      title: 'Falak Qibla',
      description: {
        en: 'An interactive Android application for learning Islamic astronomy and determining the Qibla direction.',
        id: 'Aplikasi Android untuk pembelajaran ilmu falak dan penentuan arah kiblat secara interaktif.',
      },
      thumbnail: '/projects/falak-qibla/beranda-aplikasi.jpeg',
      thumbnailAlt: {
        en: 'Falak Qibla Android application home screen',
        id: 'Tangkapan layar beranda aplikasi Android Falak Qibla',
      },
      isMobileFrame: true,
    },
    {
      slug: 'smart-parking',
      route: '/projects/smart-parking',
      title: 'Smart Parking',
      description: {
        en: 'An IoT-based automated parking prototype for gate control and parking capacity monitoring.',
        id: 'Prototipe sistem parkir otomatis berbasis IoT untuk pengendalian palang dan pemantauan kapasitas parkir.',
      },
      thumbnail: '/projects/smart-parking/prototype-showcase.jpg',
      thumbnailAlt: {
        en: 'ESP32-based Smart Parking hardware prototype with miniature track, LCD, RFID tags, and web dashboard',
        id: 'Foto prototipe perangkat keras Smart Parking berbasis ESP32 dengan jalur miniatur, LCD, RFID, dan dashboard web',
      },
      isMobileFrame: false,
    },
  ] as const;

  return (
    <div className="mt-8">
      {/* Primary Spotlight Card: Scholar Indo */}
      <Reveal>
        <article className="hover-lift group overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
          <div className="grid items-stretch md:grid-cols-12">
            {/* Thumbnail Left / Top */}
            <Link
              to={scholarIndo.route}
              className="relative flex items-center justify-center overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-4 sm:p-6 md:col-span-6 lg:col-span-7 md:border-b-0 md:border-r"
            >
              <img
                src={scholarIndo.thumbnail}
                alt={tLoc(scholarIndo.thumbnailAlt, language)}
                decoding="async"
                className="max-h-64 sm:max-h-72 w-full rounded-lg object-contain transition-transform duration-300 group-hover:scale-[1.015]"
              />
            </Link>

            {/* Info Right / Bottom */}
            <div className="flex flex-col justify-center p-6 sm:p-8 md:col-span-6 lg:col-span-5">
              <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-[var(--text-primary)]">
                <Link
                  to={scholarIndo.route}
                  className="hover:text-[var(--accent-primary)] transition-colors"
                >
                  {scholarIndo.title}
                </Link>
              </h3>

              <p className="mt-3 text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]">
                {tLoc(scholarIndo.description, language)}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Link
                  to={scholarIndo.route}
                  className="btn-interactive inline-flex items-center gap-2 rounded-lg bg-[var(--accent-primary)] px-4 py-2.5 text-xs sm:text-sm font-semibold text-white hover:opacity-90"
                >
                  <span>{t('common.viewCaseStudy')}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>

                {siteConfig.scholarIndoDemoUrl && (
                  <a
                    href={siteConfig.scholarIndoDemoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-interactive inline-flex items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-4 py-2.5 text-xs sm:text-sm font-medium text-[var(--text-primary)] hover:border-[var(--accent-primary)]"
                  >
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    <span>{t('common.liveDemo')}</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        </article>
      </Reveal>

      {/* Secondary Two-Column Cards: Falak Qibla & Smart Parking */}
      <div className="mt-6 grid gap-6 md:grid-cols-2">
        {secondaryProjects.map((item, idx) => (
          <Reveal key={item.slug} delay={(idx + 1) * 0.09} className="h-full">
            <article className="hover-lift group flex h-full flex-col overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
              <Link
                to={item.route}
                className="relative flex h-60 sm:h-64 items-center justify-center overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-4"
              >
                {item.isMobileFrame ? (
                  <div className="h-full overflow-hidden rounded-xl border-2 border-[var(--border-subtle)] bg-black p-1 shadow-sm">
                    <img
                      src={item.thumbnail}
                      alt={tLoc(item.thumbnailAlt, language)}
                      loading="lazy"
                      className="h-full w-auto rounded-lg object-contain bg-white"
                    />
                  </div>
                ) : (
                  <img
                    src={item.thumbnail}
                    alt={tLoc(item.thumbnailAlt, language)}
                    loading="lazy"
                    className="h-full w-full rounded-lg object-contain transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                )}
              </Link>

              <div className="flex flex-1 flex-col p-6">
                <h3 className="text-lg sm:text-xl font-bold tracking-tight text-[var(--text-primary)]">
                  <Link
                    to={item.route}
                    className="hover:text-[var(--accent-primary)] transition-colors"
                  >
                    {item.title}
                  </Link>
                </h3>

                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {tLoc(item.description, language)}
                </p>

                <div className="mt-5 pt-1">
                  <Link
                    to={item.route}
                    className="inline-flex items-center gap-1.5 font-mono text-xs sm:text-sm font-semibold text-[var(--accent-primary)] hover:underline"
                  >
                    <span>{t('common.viewCaseStudy')}</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>

      {/* Bottom Centered View All Projects Link */}
      <div className="mt-10 flex justify-center">
        <Link
          to="/projects"
          className="inline-flex items-center gap-1.5 font-mono text-sm font-semibold text-[var(--accent-primary)] hover:underline"
        >
          <span>{t('home.sections.viewAllProjects')}</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
