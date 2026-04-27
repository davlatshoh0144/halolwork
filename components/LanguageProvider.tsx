"use client";

import {
  AppLanguage,
  DEFAULT_LANGUAGE,
  LANGUAGE_STORAGE_KEY,
  TranslationKey,
  resolveLanguage,
  translations,
} from "@/lib/i18n";
import { createContext, useContext, useEffect, useMemo, useState } from "react";

type LanguageContextValue = {
  language: AppLanguage;
  setLanguage: (value: AppLanguage) => void;
  t: (key: TranslationKey) => string;
};

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

export default function LanguageProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [language, setLanguageState] = useState<AppLanguage>(DEFAULT_LANGUAGE);

  useEffect(() => {
    const storedLanguage = resolveLanguage(window.localStorage.getItem(LANGUAGE_STORAGE_KEY));
    setLanguageState(storedLanguage);
    document.documentElement.lang = storedLanguage;
  }, []);

  const setLanguage = (value: AppLanguage) => {
    setLanguageState(value);
    window.localStorage.setItem(LANGUAGE_STORAGE_KEY, value);
    document.documentElement.lang = value;
  };

  const value = useMemo<LanguageContextValue>(
    () => ({
      language,
      setLanguage,
      t: (key) => translations[language][key],
    }),
    [language],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used inside LanguageProvider");
  }
  return context;
}
