import React from 'react';
import { useApp } from '../context/AppContext';
import { Globe } from 'lucide-react';

export const LanguageToggle: React.FC = () => {
  const { language, setLanguage } = useApp();

  const toggleLanguage = () => {
    setLanguage(language === 'en' ? 'hi' : 'en');
  };

  return (
    <button
      type="button"
      onClick={toggleLanguage}
      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium border border-line bg-card hover:bg-slate-50 transition-colors focus-visible:ring-2 focus-visible:ring-focus"
      aria-label={`Switch language. Current language is ${language === 'en' ? 'English' : 'Hindi'}`}
      title={`Switch to ${language === 'en' ? 'हिन्दी (Hindi)' : 'English'}`}
    >
      <Globe className="w-4 h-4 text-ashoka-blue" aria-hidden="true" />
      <span className="font-semibold">{language === 'en' ? 'English' : 'हिंदी'}</span>
      <span className="text-xs text-muted">({language === 'en' ? 'हिंदी' : 'EN'})</span>
    </button>
  );
};
