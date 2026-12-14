import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Check, Copy, Github, Instagram, Linkedin, Mail, MapPin, MessageCircle } from 'lucide-react';
import { siteConfig } from '@/data/siteConfig';
import { profileData } from '@/data/profile';
import { useLanguage } from '@/hooks/useLanguage';
import { tLoc } from '@/lib/localize';

type CopyStatus = 'idle' | 'copied' | 'error';

export function Footer() {
  const { t } = useTranslation();
  const { language } = useLanguage();
  const currentYear = new Date().getFullYear();
  const [copyStatus, setCopyStatus] = useState<CopyStatus>('idle');
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const scheduleResetCopy = () => {
    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current);
    }
    copyTimerRef.current = window.setTimeout(() => {
      setCopyStatus('idle');
    }, 2500);
  };

  const handleCopyEmail = async () => {
    if (!siteConfig.email) return;

    if (navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(siteConfig.email);
        setCopyStatus('copied');
        scheduleResetCopy();
        return;
      } catch {
        // Fall back to execCommand when Clipboard API rejects (e.g. restricted focus/permissions).
      }
    }

    try {
      const textarea = document.createElement('textarea');
      textarea.value = siteConfig.email;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      const succeeded = document.execCommand('copy');
      document.body.removeChild(textarea);

      setCopyStatus(succeeded ? 'copied' : 'error');
      scheduleResetCopy();
    } catch {
      setCopyStatus('error');
      scheduleResetCopy();
    }
  };

  const handleBackToTop = () => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  };

  const socialItems = [
    siteConfig.whatsappUrl
      ? {
          href: siteConfig.whatsappUrl,
          label: 'WhatsApp',
          tooltip: 'WhatsApp',
          icon: MessageCircle,
        }
      : null,
    siteConfig.githubUrl
      ? {
          href: siteConfig.githubUrl,
          label: 'GitHub',
          tooltip: 'GitHub',
          icon: Github,
        }
      : null,
    siteConfig.instagramUrl
      ? {
          href: siteConfig.instagramUrl,
          label: 'Instagram',
          tooltip: 'Instagram',
          icon: Instagram,
        }
      : null,
    siteConfig.linkedinUrl
      ? {
          href: siteConfig.linkedinUrl,
          label: 'LinkedIn',
          tooltip: 'LinkedIn',
          icon: Linkedin,
        }
      : null,
  ].filter((item): item is NonNullable<typeof item> => item !== null);

  return (
    <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)]">
      <div className="mx-auto max-w-6xl px-4 py-7 sm:px-6 sm:py-8">
        <div className="grid gap-6 md:grid-cols-2 md:items-start">
          {/* Left Column: Identity, Domicile, Availability */}
          <div className="min-w-0">
            <Link
              to="/"
              className="inline-flex items-center gap-2 font-bold text-[var(--text-primary)]"
            >
              <span className="inline-flex h-7 items-center rounded border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-1.5 font-mono text-xs font-semibold text-[var(--accent-primary)]">
                &lt;MF/&gt;
              </span>
              <span>{profileData.name}</span>
            </Link>

            <p className="mt-2 text-sm text-[var(--text-secondary)]">
              {tLoc(profileData.title, language)}
            </p>

            <div className="mt-2.5 flex flex-col gap-1.5 text-xs text-[var(--text-secondary)]">
              <p className="inline-flex items-center gap-1.5 font-mono">
                <MapPin className="h-3.5 w-3.5 shrink-0 text-[var(--accent-primary)]" aria-hidden="true" />
                <span>{tLoc(profileData.location, language)}</span>
              </p>

              <p className="inline-flex items-center gap-2 font-mono text-[var(--text-primary)]">
                <span
                  className="h-2 w-2 shrink-0 rounded-full bg-[var(--accent-primary)]"
                  aria-hidden="true"
                />
                <span>{t('footer.openToInternship')}</span>
              </p>
            </div>
          </div>

          {/* Right Column: Contact, Email + Copy, Social Icon Row */}
          <div className="min-w-0 md:flex md:flex-col md:items-end">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-primary)]">
              {t('footer.contactTitle')}
            </h2>

            {siteConfig.email && (
              <div className="mt-2.5 flex max-w-full flex-col md:items-end">
                <div className="flex max-w-full items-center gap-2">
                  <a
                    href={`mailto:${siteConfig.email}`}
                    title={siteConfig.email}
                    className="inline-flex min-w-0 items-center gap-2 font-mono text-xs text-[var(--text-secondary)] transition-colors hover:text-[var(--accent-primary)] sm:text-sm"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-[var(--accent-primary)]" aria-hidden="true" />
                    <span className="break-all sm:break-normal">{siteConfig.email}</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    title={t('footer.copyEmail')}
                    aria-label={t('footer.copyEmail')}
                    className="btn-interactive inline-flex h-11 w-11 sm:h-8 sm:w-8 shrink-0 items-center justify-center rounded-md border border-[var(--border-subtle)] bg-[var(--bg-primary)] text-[var(--text-secondary)] hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] cursor-pointer"
                  >
                    {copyStatus === 'copied' ? (
                      <Check className="h-3.5 w-3.5 text-[var(--accent-primary)]" aria-hidden="true" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                  </button>
                </div>

                {copyStatus !== 'idle' && (
                  <p
                    role="status"
                    aria-live="polite"
                    className={`mt-1.5 font-mono text-xs ${
                      copyStatus === 'copied' ? 'text-[var(--accent-primary)]' : 'text-red-500 dark:text-red-400'
                    }`}
                  >
                    {copyStatus === 'copied' ? t('footer.emailCopied') : t('footer.emailCopyError')}
                  </p>
                )}
              </div>
            )}

            {socialItems.length > 0 && (
              <div className="mt-3.5 flex flex-wrap items-center gap-2">
                {socialItems.map(({ href, label, tooltip, icon: Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={tooltip}
                    aria-label={label}
                    className="btn-interactive inline-flex h-11 w-11 sm:h-9 sm:w-9 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] text-[var(--text-secondary)] hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)]"
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Bottom Bar: Copyright + Back to Top */}
        <div className="mt-6 flex flex-col gap-3 border-t border-[var(--border-subtle)] pt-5 text-xs text-[var(--text-secondary)] sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {currentYear} {profileData.name}. {t('footer.rights')}
          </p>

          <button
            type="button"
            onClick={handleBackToTop}
            aria-label={t('footer.backToTopLabel')}
            className="btn-interactive inline-flex min-h-[44px] sm:min-h-0 w-fit items-center font-mono text-xs text-[var(--text-secondary)] hover:text-[var(--accent-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] cursor-pointer"
          >
            {t('footer.backToTop')}
          </button>
        </div>
      </div>
    </footer>
  );
}
