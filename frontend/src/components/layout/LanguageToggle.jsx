import React from 'react';
import { useTranslation } from 'react-i18next';
import { Globe } from 'lucide-react';

export const LanguageToggle = () => {
  const { i18n } = useTranslation();
  const currentLang = i18n.language || 'en';

  const toggleLanguage = () => {
    const nextLang = currentLang === 'en' ? 'ur' : 'en';
    i18n.changeLanguage(nextLang);
  };

  return (
    <button
      onClick={toggleLanguage}
      className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-sm font-medium shadow-sm transition-all hover:border-medical-400 focus:outline-none focus:ring-2 focus:ring-medical-500/20"
      title={currentLang === 'en' ? 'اردو میں دیکھیں' : 'Switch to English'}
      aria-label="Toggle language"
    >
      <Globe className="w-4 h-4 text-medical-600" />
      <span className="font-semibold text-xs tracking-wide">
        {currentLang === 'en' ? 'اردو' : 'English'}
      </span>
      <span className="text-[10px] uppercase px-1.5 py-0.5 rounded bg-medical-50 text-medical-700 font-bold border border-medical-100">
        {currentLang.toUpperCase()}
      </span>
    </button>
  );
};

export default LanguageToggle;
