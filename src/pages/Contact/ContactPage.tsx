import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  Check,
  Copy,
  Download,
  ExternalLink,
  Github,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
} from 'lucide-react';
import { profileData } from '@/data/profile';
import { siteConfig } from '@/data/siteConfig';
import { useLanguage } from '@/hooks/useLanguage';
import { usePageMeta } from '@/hooks/usePageMeta';
import { tLoc } from '@/lib/localize';
import { PageWrapper, Reveal, StaggerContainer, StaggerItem } from '@/components/ui/MotionPrimitives';
import { SectionHeading } from '@/components/ui/SectionHeading';

export default function ContactPage() {
  const { t } = useTranslation();
  const { language } = useLanguage();
  const [copied, setCopied] = useState(false);

  usePageMeta({
    title: t('contact.title'),
    description: t('contact.subtitle'),
    path: '/contact',
  });

  const handleCopyEmail = async () => {
    if (!siteConfig.email) return;
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard failure
    }
  };

  return (
    <PageWrapper>
      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16">
        <Reveal immediate>
          <SectionHeading
            as="h1"
            label={t('contact.label')}
            title={t('contact.title')}
            subtitle={t('contact.subtitle')}
          />
        </Reveal>

        <div className="mt-10">
          <StaggerContainer immediate staggerStep={0.08} className="grid gap-4 sm:grid-cols-2">
            {/* Email */}
            {siteConfig.email && (
              <StaggerItem className="sm:col-span-2">
                <div className="hover-lift flex flex-col justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5">
                  <div>
                    <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      <h2>{t('contact.emailLabel')}</h2>
                    </div>
                    <p className="mt-2 break-all font-mono text-base sm:text-lg font-semibold text-[var(--text-primary)]">
                      {siteConfig.email}
                    </p>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-2.5">
                    <a
                      href={`mailto:${siteConfig.email}`}
                      className="btn-interactive inline-flex min-h-[44px] sm:min-h-0 items-center gap-2 rounded-lg bg-[var(--accent-primary)] px-4 py-2 text-sm font-semibold text-white hover:opacity-90"
                    >
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      <span>{t('contact.sendEmail')}</span>
                    </a>

                    <button
                      type="button"
                      onClick={() => void handleCopyEmail()}
                      className="btn-interactive inline-flex min-h-[44px] sm:min-h-0 items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-4 py-2 text-sm font-medium text-[var(--text-primary)] hover:border-[var(--accent-primary)] cursor-pointer"
                    >
                      {copied ? (
                        <>
                          <Check className="h-4 w-4 text-[var(--accent-primary)]" aria-hidden="true" />
                          <span>{t('common.copied')}</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4" aria-hidden="true" />
                          <span>{t('common.copyEmail')}</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </StaggerItem>
            )}

            {/* WhatsApp */}
            {siteConfig.whatsappUrl && (
              <StaggerItem>
                <div className="hover-lift flex h-full flex-col justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5">
                  <div>
                    <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      <h2>{t('contact.whatsappLabel')}</h2>
                    </div>
                    <p className="mt-2 truncate font-mono text-xs text-[var(--text-secondary)]">
                      +62 857-4015-2304
                    </p>
                  </div>
                  <div className="mt-4">
                    <a
                      href={siteConfig.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      title={t('contact.chatWhatsapp')}
                      aria-label={t('contact.chatWhatsapp')}
                      className="btn-interactive inline-flex min-h-[44px] sm:min-h-0 items-center gap-2 rounded-lg bg-[var(--accent-primary)] px-4 py-2 text-sm font-semibold text-white hover:opacity-90"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      <span>{t('contact.chatWhatsapp')}</span>
                    </a>
                  </div>
                </div>
              </StaggerItem>
            )}

            {/* GitHub */}
            {siteConfig.githubUrl && (
              <StaggerItem>
                <div className="hover-lift flex h-full flex-col justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5">
                  <div>
                    <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
                      <Github className="h-4 w-4" aria-hidden="true" />
                      <h2>{t('contact.githubLabel')}</h2>
                    </div>
                    <p className="mt-2 truncate font-mono text-xs text-[var(--text-secondary)]">
                      {siteConfig.githubUrl}
                    </p>
                  </div>
                  <div className="mt-4">
                    <a
                      href={siteConfig.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      title={t('contact.openGithub')}
                      aria-label={t('contact.openGithub')}
                      className="btn-interactive inline-flex min-h-[44px] sm:min-h-0 items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-4 py-2 text-sm font-medium text-[var(--text-primary)] hover:border-[var(--accent-primary)]"
                    >
                      <ExternalLink className="h-4 w-4" aria-hidden="true" />
                      <span>{t('contact.openGithub')}</span>
                    </a>
                  </div>
                </div>
              </StaggerItem>
            )}

            {/* Instagram */}
            {siteConfig.instagramUrl && (
              <StaggerItem>
                <div className="hover-lift flex h-full flex-col justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5">
                  <div>
                    <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
                      <Instagram className="h-4 w-4" aria-hidden="true" />
                      <h2>{t('contact.instagramLabel')}</h2>
                    </div>
                    <p className="mt-2 truncate font-mono text-xs text-[var(--text-secondary)]">
                      @zenfikk
                    </p>
                  </div>
                  <div className="mt-4">
                    <a
                      href={siteConfig.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      title={t('contact.openInstagram')}
                      aria-label={t('contact.openInstagram')}
                      className="btn-interactive inline-flex min-h-[44px] sm:min-h-0 items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-4 py-2 text-sm font-medium text-[var(--text-primary)] hover:border-[var(--accent-primary)]"
                    >
                      <ExternalLink className="h-4 w-4" aria-hidden="true" />
                      <span>{t('contact.openInstagram')}</span>
                    </a>
                  </div>
                </div>
              </StaggerItem>
            )}

            {/* LinkedIn */}
            {siteConfig.linkedinUrl && (
              <StaggerItem>
                <div className="hover-lift flex h-full flex-col justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5">
                  <div>
                    <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
                      <Linkedin className="h-4 w-4" aria-hidden="true" />
                      <h2>{t('contact.linkedinLabel')}</h2>
                    </div>
                    <p className="mt-2 truncate font-mono text-xs text-[var(--text-secondary)]">
                      {siteConfig.linkedinUrl}
                    </p>
                  </div>
                  <div className="mt-4">
                    <a
                      href={siteConfig.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      title={t('contact.openLinkedin')}
                      aria-label={t('contact.openLinkedin')}
                      className="btn-interactive inline-flex min-h-[44px] sm:min-h-0 items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-4 py-2 text-sm font-medium text-[var(--text-primary)] hover:border-[var(--accent-primary)]"
                    >
                      <ExternalLink className="h-4 w-4" aria-hidden="true" />
                      <span>{t('contact.openLinkedin')}</span>
                    </a>
                  </div>
                </div>
              </StaggerItem>
            )}

            {/* Domicile */}
            <StaggerItem>
              <div className="hover-lift h-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5">
                <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                  <h2>{t('contact.locationLabel')}</h2>
                </div>
                <p className="mt-2 text-base font-semibold text-[var(--text-primary)]">
                  {tLoc(profileData.location, language)}
                </p>
              </div>
            </StaggerItem>

            {/* Conditional Download CV */}
            {siteConfig.cvPdfPath && (
              <StaggerItem>
                <div className="hover-lift flex h-full flex-col justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5">
                  <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
                    <Download className="h-4 w-4" aria-hidden="true" />
                    <h2>{t('contact.cvLabel')}</h2>
                  </div>
                  <div className="mt-4">
                    <a
                      href={siteConfig.cvPdfPath}
                      download
                      className="btn-interactive inline-flex items-center gap-2 rounded-lg bg-[var(--accent-primary)] px-4 py-2 text-sm font-semibold text-white hover:opacity-90"
                    >
                      <Download className="h-4 w-4" aria-hidden="true" />
                      <span>{t('common.downloadCv')}</span>
                    </a>
                  </div>
                </div>
              </StaggerItem>
            )}
          </StaggerContainer>

          <Reveal delay={0.2}>
            <p className="mt-6 font-mono text-xs text-[var(--text-secondary)]">
              {t('contact.mailtoNote')}
            </p>
          </Reveal>
        </div>
      </div>
    </PageWrapper>
  );
}
