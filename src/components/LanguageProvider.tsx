"use client";

import { useSyncExternalStore } from "react";
import { portfolioContent, type Lang } from "@/data/portfolio";

function subscribe(callback: () => void) {
  const observer = new MutationObserver(callback);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-lang", "lang"],
  });
  window.addEventListener("storage", callback);
  return () => {
    observer.disconnect();
    window.removeEventListener("storage", callback);
  };
}

function getSnapshot(): Lang {
  return document.documentElement.dataset.lang === "en" ? "en" : "fa";
}

function getServerSnapshot(): Lang {
  return "fa";
}

export function applyLanguage(next: Lang) {
  const root = document.documentElement;
  root.dataset.lang = next;
  root.lang = next;
  root.dir = next === "en" ? "ltr" : "rtl";

  const meta = portfolioContent[next].siteMeta;
  document.title = meta.title;
  const descriptionTag = document.querySelector('meta[name="description"]');
  if (descriptionTag) {
    descriptionTag.setAttribute("content", meta.description);
  }

  try {
    window.localStorage.setItem("lang", next);
  } catch {
    // Ignore storage errors in restricted browsing modes.
  }
}

export function useLanguage() {
  const lang = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const isRtl = lang === "fa";

  return {
    lang,
    dir: isRtl ? ("rtl" as const) : ("ltr" as const),
    isRtl,
    content: portfolioContent[lang],
    setLang: applyLanguage,
  };
}
