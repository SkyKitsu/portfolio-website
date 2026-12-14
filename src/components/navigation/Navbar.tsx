import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Github, Languages, Menu, Moon, Sun, X } from 'lucide-react';
import { siteConfig } from '@/data/siteConfig';
import { useTheme } from '@/hooks/useTheme';
import { useLanguage } from '@/hooks/useLanguage';

const navLinks = [
  { to: '/', key: 'nav.home', end: true },
  { to: '/about', key: 'nav.about', end: false },
  { to: '/projects', key: 'nav.projects', end: false },
  { to: '/experience', key: 'nav.experience', end: false },
  { to: '/certifications', key: 'nav.certifications', end: false },
  { to: '/publications', key: 'nav.publications', end: false },
  { to: '/contact', key: 'nav.contact', end: false },
] as const;

export function Navbar() {
  const { t } = useTranslation();
  const { theme, toggleTheme } = useTheme();
  const { language, toggleLanguage } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border-subtle)] bg-[var(--bg-primary)]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        {/* Left: Personal Developer Wordmark */}
        <Link
          to="/"
          className="group flex min-h-[44px] sm:min-h-[36px] items-center gap-2 rounded-md px-1.5 py-1 text-sm sm:text-base font-bold tracking-tight text-[var(--text-primary)]"
        >
          <span
            aria-hidden="true"
            className="inline-flex h-7 items-center justify-center rounded border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-1.5 font-mono text-xs font-semibold text-[var(--accent-primary)] transition-colors group-hover:border-[var(--accent-primary)]"
          >
            &lt;MF/&gt;
          </span>
          <span className="hidden xs:inline sm:inline">Muhammad Fikry</span>
        </Link>

        {/* Center: Desktop Navigation */}
        <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-1">
          {navLinks.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `relative rounded-md px-3 py-1.5 text-sm font-medium transition-colors duration-200 ${
                  isActive
                    ? 'text-[var(--accent-primary)]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface)]'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {isActive &&
                    (prefersReduced ? (
                      <span
                        aria-hidden="true"
                        className="absolute inset-0 rounded-md bg-[var(--accent-soft)]"
                      />
                    ) : (
                      <motion.span
                        layoutId="navbar-active-pill"
                        aria-hidden="true"
                        transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                        className="absolute inset-0 rounded-md bg-[var(--accent-soft)]"
                      />
                    ))}
                  <span className="relative z-10">{t(item.key)}</span>
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Right: Utilities & Mobile Menu Trigger */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          {siteConfig.githubUrl && (
            <a
              href={siteConfig.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="btn-interactive inline-flex h-11 w-11 sm:h-9 sm:w-9 items-center justify-center rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--accent-primary)] hover:text-[var(--text-primary)]"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
            </a>
          )}

          {/* Language Switcher */}
          <button
            type="button"
            onClick={toggleLanguage}
            aria-label={t('nav.langSwitch')}
            className="btn-interactive inline-flex h-11 sm:h-9 items-center gap-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 font-mono text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent-primary)] cursor-pointer"
          >
            <Languages className="h-3.5 w-3.5 text-[var(--accent-primary)]" aria-hidden="true" />
            <span>{language.toUpperCase()}</span>
          </button>

          {/* Theme Toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? t('nav.themeToLight') : t('nav.themeToDark')}
            className="btn-interactive inline-flex h-11 w-11 sm:h-9 sm:w-9 items-center justify-center rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--accent-primary)] cursor-pointer"
          >
            {theme === 'dark' ? (
              <Sun className="h-4 w-4 text-[var(--accent-primary)]" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4 text-[var(--accent-primary)]" aria-hidden="true" />
            )}
          </button>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? t('nav.closeMenu') : t('nav.openMenu')}
            className="btn-interactive inline-flex h-11 w-11 sm:h-9 sm:w-9 items-center justify-center rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--accent-primary)] lg:hidden cursor-pointer"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            initial={prefersReduced ? false : { opacity: 0, height: 0, y: -6 }}
            animate={prefersReduced ? { opacity: 1 } : { opacity: 1, height: 'auto', y: 0 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, height: 0, y: -6 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-[var(--border-subtle)] bg-[var(--bg-primary)] lg:hidden"
          >
            <div className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-3">
              {navLinks.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `rounded-md px-3 py-2.5 text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-[var(--accent-soft)] text-[var(--accent-primary)]'
                        : 'text-[var(--text-secondary)] hover:bg-[var(--bg-surface)] hover:text-[var(--text-primary)]'
                    }`
                  }
                >
                  {t(item.key)}
                </NavLink>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
