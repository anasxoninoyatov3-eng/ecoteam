import React, { createContext, useContext, useState, useEffect } from 'react';
import { translations } from '../translations/translations';

const LanguageContext = createContext();

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState('ru');

  useEffect(() => {
    // Read saved language from localStorage or Cookie
    try {
      const savedLang = localStorage.getItem('ecoteam_lang');
      if (savedLang && translations[savedLang]) {
        setLangState(savedLang);
        return;
      }
      
      const cookieMatch = document.cookie.match(/(?:^|; )ecoteam_lang=([^;]*)/);
      if (cookieMatch && translations[cookieMatch[1]]) {
        setLangState(cookieMatch[1]);
      }
    } catch (e) {
      console.error('Failed to read saved language:', e);
    }
  }, []);

  const changeLanguage = (newLang) => {
    if (!translations[newLang]) return;
    setLangState(newLang);
    
    try {
      localStorage.setItem('ecoteam_lang', newLang);
      document.cookie = `ecoteam_lang=${newLang}; path=/; max-age=31536000; SameSite=Lax`;
    } catch (e) {
      console.error('Failed to save language setting:', e);
    }
  };

  const t = (key) => {
    return translations[lang]?.[key] || translations['ru']?.[key] || key;
  };

  return (
    <LanguageContext.Provider value={{ lang, changeLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export const useLanguage = () => useContext(LanguageContext);
