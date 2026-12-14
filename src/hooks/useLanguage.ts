import { useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import type { Language } from '@/types/portfolio';

const STORAGE_KEY = 'mf-lang';

export function useLanguage() {
  const { i18n } = useTranslation();
  const language: Language = i18n.language === 'id' ? 'id' : 'en';

  const setLanguage = useCallback(
    (next: Language) => {
      void i18n.changeLanguage(next);
      document.documentElement.lang = next;
      try {
        localStorage.setItem(STORAGE_KEY, next);
      } catch {
        // Ignore storage access errors
      }
    },
    [i18n]
  );

  const toggleLanguage = useCallback(() => {
    setLanguage(language === 'en' ? 'id' : 'en');
  }, [language, setLanguage]);

  return { language, setLanguage, toggleLanguage };
}
