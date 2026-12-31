import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import enTranslation from './locales/en.json';
import urTranslation from './locales/ur.json';

const savedLanguage = localStorage.getItem('rmt_lang') || 'en';

export const applyLanguageDirection = (lang) => {
  const isUrdu = lang === 'ur';
  document.documentElement.setAttribute('dir', isUrdu ? 'rtl' : 'ltr');
  document.documentElement.setAttribute('lang', lang);
  localStorage.setItem('rmt_lang', lang);
};

i18n.use(initReactI18next).init({
  resources: {
    en: { translation: enTranslation },
    ur: { translation: urTranslation },
  },
  lng: savedLanguage,
  fallbackLng: 'en',
  interpolation: {
    escapeValue: false, // React already safeguards against XSS
  },
});

// Apply on initial load
applyLanguageDirection(savedLanguage);

// Synchronize direction on language change
i18n.on('languageChanged', (lng) => {
  applyLanguageDirection(lng);
});

export default i18n;
