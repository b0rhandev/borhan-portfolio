"use client";

import { useLanguage } from "@/components/LanguageProvider";

export function SkipLink() {
  const { content } = useLanguage();

  return (
    <a
      href="#main-content"
      className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:start-4 focus:z-50 focus:rounded-sm focus:bg-accent focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-accent-ink"
    >
      {content.ui.skipLink}
    </a>
  );
}
