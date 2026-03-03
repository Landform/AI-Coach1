import { createContext, useContext, useState, useCallback, ReactNode, useMemo } from 'react';
import { Language, TranslationDictionary } from './types';
import { en } from './en';
import { ja } from './ja';

const dictionaries: Record<Language, TranslationDictionary> = { en, ja };

interface LanguageContextValue {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: TranslationDictionary;
  formatDate: (date: Date, options?: Intl.DateTimeFormatOptions) => string;
  formatRelativeDate: (dateStr: string) => string;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

const LANGUAGE_STORAGE_KEY = 'mirror-language';

function detectBrowserLanguage(): Language {
  const browserLang = navigator.language.split('-')[0];
  return browserLang === 'ja' ? 'ja' : 'en';
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>(() => {
    const stored = localStorage.getItem(LANGUAGE_STORAGE_KEY);
    if (stored === 'en' || stored === 'ja') {
      return stored;
    }
    return detectBrowserLanguage();
  });

  const setLanguage = useCallback((lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem(LANGUAGE_STORAGE_KEY, lang);
  }, []);

  const t = useMemo(() => dictionaries[language], [language]);

  const formatDate = useCallback((date: Date, options?: Intl.DateTimeFormatOptions) => {
    const locale = language === 'ja' ? 'ja-JP' : 'en-US';
    return date.toLocaleDateString(locale, options);
  }, [language]);

  const formatRelativeDate = useCallback((dateStr: string) => {
    const date = new Date(dateStr + 'T12:00:00');
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    if (dateStr === today.toISOString().split('T')[0]) {
      return t.journal.today;
    }
    if (dateStr === yesterday.toISOString().split('T')[0]) {
      return t.journal.yesterday;
    }

    const locale = language === 'ja' ? 'ja-JP' : 'en-US';
    return date.toLocaleDateString(locale, {
      weekday: 'long',
      month: 'long',
      day: 'numeric'
    });
  }, [language, t]);

  const value = useMemo(() => ({
    language,
    setLanguage,
    t,
    formatDate,
    formatRelativeDate,
  }), [language, setLanguage, t, formatDate, formatRelativeDate]);

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}

export function useTranslation() {
  const { t, language } = useLanguage();
  return { t, language };
}
