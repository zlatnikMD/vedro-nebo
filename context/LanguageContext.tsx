'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { toCyrillic } from '@/utils/transliterate';
import { RU_TRANSLATIONS } from '@/utils/translations';

type Language = 'lat' | 'cir' | 'ru';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (text: string) => string;
}

const LanguageContext = createContext<LanguageContextType>({
  language: 'lat',
  setLanguage: () => {},
  t: (text) => text,
});

export function LanguageProvider({ 
  children, 
  defaultLanguage = 'lat' 
}: { 
  children: React.ReactNode; 
  defaultLanguage?: Language;
}) {
  const [language, setLanguageState] = useState<Language>(defaultLanguage);

  // Sync language with localStorage and path constraints on mount
  useEffect(() => {
    if (defaultLanguage === 'ru') {
      setLanguageState('ru');
    } else {
      const savedLanguage = localStorage.getItem('site-language') as Language;
      if (savedLanguage === 'lat' || savedLanguage === 'cir') {
        setLanguageState(savedLanguage);
      }
    }
  }, [defaultLanguage]);

  // Update HTML lang attribute dynamically
  useEffect(() => {
    document.documentElement.lang = language === 'ru' ? 'ru' : 'sr';
  }, [language]);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    if (lang !== 'ru') {
      localStorage.setItem('site-language', lang);
    }
  };

  // Safe translit & translate function that runs both on server and client
  const t = (text: string): string => {
    if (language === 'ru') {
      const translated = RU_TRANSLATIONS[text];
      if (translated) {
        return translated;
      }
      // Fallback to Cyrillic for non-translated items
      if (text.includes('@') || text.includes('http://') || text.includes('https://') || text.endsWith('.rs') || text.endsWith('.com')) {
        return text;
      }
      return toCyrillic(text);
    }

    if (language === 'lat') {
      return text;
    }
    
    // Safety guard to avoid transliterating emails and URLs
    if (text.includes('@') || text.includes('http://') || text.includes('https://') || text.endsWith('.rs') || text.endsWith('.com')) {
      return text;
    }

    return toCyrillic(text);
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}

