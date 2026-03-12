import { createContext, useState } from 'react';

export const LanguageContext = createContext();

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(() => {
    try {
      return localStorage.getItem('wiil-lang') || 'en';
    } catch {
      return 'en';
    }
  });

  const toggleLanguage = (lang) => {
    setLanguage(lang);
    try { localStorage.setItem('wiil-lang', lang); } catch {}
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage: toggleLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
}
