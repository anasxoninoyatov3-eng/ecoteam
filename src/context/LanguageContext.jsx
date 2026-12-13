import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import { appTranslations } from "../translations/app";

const LanguageContext = createContext();

const dictionaries = appTranslations;

// Read saved language from localStorage or Cookie
function readSavedLang() {
  try {
    const savedLang = localStorage.getItem("ecoteam_lang");
    if (savedLang && dictionaries[savedLang]) return savedLang;

    const cookieMatch = document.cookie.match(/(?:^|; )ecoteam_lang=([^;]*)/);
    if (cookieMatch && dictionaries[cookieMatch[1]]) return cookieMatch[1];
  } catch (e) {
    console.error("Failed to read saved language:", e);
  }
  return "ru";
}

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(readSavedLang);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const changeLanguage = (newLang) => {
    if (!dictionaries[newLang]) return;
    setLangState(newLang);

    try {
      localStorage.setItem("ecoteam_lang", newLang);
      document.cookie = `ecoteam_lang=${newLang}; path=/; max-age=31536000; SameSite=Lax`;
    } catch (e) {
      console.error("Failed to save language setting:", e);
    }
  };

  // t('key', { name: 'Aziza' }) — подставляет {name} в строку
  const t = useCallback((key, vars) => {
    let text = dictionaries[lang]?.[key] ?? dictionaries.ru?.[key] ?? key;
    if (vars) {
      Object.entries(vars).forEach(([k, v]) => {
        text = text.replaceAll(`{${k}}`, v);
      });
    }
    return text;
  }, [lang]);

  // pick({ ru: '...', uz: '...', en: '...' }) — выбирает текст на текущем языке
  const pick = useCallback((obj) => (obj ? obj[lang] ?? obj.ru : ''), [lang]);

  return (
    <LanguageContext.Provider value={{ lang, changeLanguage, t, pick }}>
      {children}
    </LanguageContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export const useLanguage = () => useContext(LanguageContext);
