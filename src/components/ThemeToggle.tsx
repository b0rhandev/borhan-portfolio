"use client";

import { useSyncExternalStore } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useLanguage } from "@/components/LanguageProvider";

type Theme = "dark" | "light";

function subscribe(callback: () => void) {
  const observer = new MutationObserver(callback);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme"],
  });
  window.addEventListener("storage", callback);
  return () => {
    observer.disconnect();
    window.removeEventListener("storage", callback);
  };
}

function getSnapshot(): Theme {
  return document.documentElement.dataset.theme === "light" ? "light" : "dark";
}

function getServerSnapshot(): Theme {
  return "dark";
}

function MoonIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="22"
      height="22"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M20.354 15.354A9 9 0 0 1 8.646 3.646a.75.75 0 0 0-.968-.968A10.5 10.5 0 1 0 21.322 16.322a.75.75 0 0 0-.968-.968Z"
        fill="currentColor"
      />
      <path
        d="M17.5 3.5l.65 1.85L20 6l-1.85.65L17.5 8.5l-.65-1.85L15 6l1.85-.65L17.5 3.5Z"
        fill="currentColor"
        opacity="0.9"
      />
      <circle cx="20.5" cy="10.25" r="0.9" fill="currentColor" opacity="0.7" />
    </svg>
  );
}

function SunIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="22"
      height="22"
      fill="none"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="4.6" fill="currentColor" />
      <g stroke="currentColor" strokeWidth="1.9" strokeLinecap="round">
        <line x1="12" y1="2.2" x2="12" y2="4.4" />
        <line x1="12" y1="19.6" x2="12" y2="21.8" />
        <line x1="2.2" y1="12" x2="4.4" y2="12" />
        <line x1="19.6" y1="12" x2="21.8" y2="12" />
        <line x1="5.07" y1="5.07" x2="6.63" y2="6.63" />
        <line x1="17.37" y1="17.37" x2="18.93" y2="18.93" />
        <line x1="5.07" y1="18.93" x2="6.63" y2="17.37" />
        <line x1="17.37" y1="6.63" x2="18.93" y2="5.07" />
      </g>
    </svg>
  );
}

export function ThemeToggle() {
  const { content } = useLanguage();
  const theme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const isDark = theme === "dark";

  function handleToggle() {
    const next: Theme = isDark ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try {
      window.localStorage.setItem("theme", next);
    } catch {
      // Ignore storage errors in restricted browsing modes.
    }
  }

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-label={isDark ? content.ui.themeLightLabel : content.ui.themeDarkLabel}
      aria-pressed={!isDark}
      title={isDark ? content.ui.themeLightTitle : content.ui.themeDarkTitle}
      className="relative inline-flex min-h-11 min-w-11 items-center justify-center rounded-full bg-bg-surface text-accent shadow-[var(--theme-toggle-shadow)] transition-all duration-200 hover:bg-bg-surface-hover hover:text-accent-hover hover:shadow-[var(--theme-toggle-shadow-hover)] active:scale-95"
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={theme}
          initial={{ opacity: 0, rotate: -50, scale: 0.72 }}
          animate={{ opacity: 1, rotate: 0, scale: 1 }}
          exit={{ opacity: 0, rotate: 50, scale: 0.72 }}
          transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="inline-flex items-center justify-center"
        >
          {isDark ? <SunIcon /> : <MoonIcon />}
        </motion.span>
      </AnimatePresence>
    </button>
  );
}
