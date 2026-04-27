"use client";

import { useLanguage } from "@/components/LanguageProvider";
import { AppLanguage, SUPPORTED_LANGUAGES } from "@/lib/i18n";

export default function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage();

  return (
    <label className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-white/70 px-3 py-1.5 text-xs text-slate-800 dark:border-cyan-300/30 dark:bg-white/5 dark:text-slate-100">
      <span className="text-slate-600 dark:text-slate-300">Lang</span>
      <select
        value={language}
        onChange={(event) => setLanguage(event.target.value as AppLanguage)}
        className="bg-transparent text-xs font-medium text-cyan-700 outline-none dark:text-cyan-100"
        aria-label="Select language"
      >
        {SUPPORTED_LANGUAGES.map((item) => (
          <option key={item.code} value={item.code} className="bg-white text-slate-900 dark:bg-slate-900 dark:text-slate-100">
            {item.label}
          </option>
        ))}
      </select>
    </label>
  );
}
