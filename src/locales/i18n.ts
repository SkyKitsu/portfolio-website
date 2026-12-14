import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import enTranslation from './en/translation.json';
import idTranslation from './id/translation.json';
import type { Language } from '@/types/portfolio';

const STORAGE_KEY = 'mf-lang';

function getInitialLanguage(): Language {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'en' || saved === 'id') {
      return saved;
    }
  } catch {
    // Ignore storage access errors
  }
  return 'en';
}

const initialLng = getInitialLanguage();
if (typeof document !== 'undefined') {
  document.documentElement.lang = initialLng;
}

void i18n.use(initReactI18next).init({
  resources: {
    en: { translation: enTranslation },
    id: { translation: idTranslation },
  },
  lng: initialLng,
  fallbackLng: 'en',
  interpolation: {
    escapeValue: false,
  },
});

export default i18n;
