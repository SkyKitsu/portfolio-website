import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { Navbar } from '@/components/navigation/Navbar';
import { Footer } from './Footer';
import { ScrollRestoration } from './ScrollRestoration';

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const { t } = useTranslation();

  return (
    <div className="flex min-h-screen flex-col bg-[var(--bg-primary)] text-[var(--text-primary)]">
      <ScrollRestoration />
      <a href="#main-content" className="skip-link">
        {t('nav.skipToContent')}
      </a>
      <Navbar />
      <main id="main-content" tabIndex={-1} className="flex-1 outline-none">
        {children}
      </main>
      <Footer />
    </div>
  );
}
