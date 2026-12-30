"use client";

import { motion } from "framer-motion";
import { useLanguage } from "@/components/LanguageProvider";
import type { Lang } from "@/data/portfolio";

const OPTIONS: { id: Lang; label: string; ariaLabel: string }[] = [
  { id: "fa", label: "فا", ariaLabel: "تغییر زبان به فارسی" },
  { id: "en", label: "EN", ariaLabel: "Switch language to English" },
];

export function LanguageToggle() {
  const { lang, setLang, content } = useLanguage();

  return (
    <div
      role="group"
      aria-label={content.ui.langGroupLabel}
      dir="ltr"
      className="inline-flex min-h-11 items-center rounded-full bg-bg-surface p-1 border border-border-subtle"
    >
      {OPTIONS.map((option) => {
        const isActive = lang === option.id;
        return (
          <button
            key={option.id}
            type="button"
            onClick={() => setLang(option.id)}
            aria-pressed={isActive}
            aria-label={option.ariaLabel}
            className={`relative inline-flex min-h-9 min-w-9 items-center justify-center rounded-full px-2.5 text-xs font-bold transition-colors ${
              isActive
                ? "text-accent-ink"
                : "text-text-secondary hover:text-text-primary"
            }`}
          >
            {isActive && (
              <motion.span
                layoutId="lang-toggle-pill"
                transition={{ type: "spring", stiffness: 400, damping: 32 }}
                className="absolute inset-0 rounded-full bg-accent"
                aria-hidden="true"
              />
            )}
            <span className="relative z-10">{option.label}</span>
          </button>
        );
      })}
    </div>
  );
}
