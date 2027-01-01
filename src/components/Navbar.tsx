"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useLanguage } from "@/components/LanguageProvider";
import { LanguageToggle } from "@/components/LanguageToggle";
import { ScrollProgress } from "@/components/ScrollProgress";
import { ThemeToggle } from "@/components/ThemeToggle";

const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

function HamburgerIcon({ open }: { open: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="20"
      height="20"
      fill="none"
      aria-hidden="true"
      className="overflow-visible"
    >
      <motion.line
        x1="5"
        y1="8.5"
        x2="19"
        y2="8.5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        initial={false}
        animate={open ? { y: 3.5, rotate: 45 } : { y: 0, rotate: 0 }}
        transition={{ duration: 0.24, ease: EASE_OUT }}
        style={{ transformOrigin: "12px 8.5px" }}
      />
      <motion.line
        x1="5"
        y1="15.5"
        x2="19"
        y2="15.5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        initial={false}
        animate={open ? { y: -3.5, rotate: -45 } : { y: 0, rotate: 0 }}
        transition={{ duration: 0.24, ease: EASE_OUT }}
        style={{ transformOrigin: "12px 15.5px" }}
      />
    </svg>
  );
}

export function Navbar() {
  const { content, isRtl } = useLanguage();
  const { navItems, ui } = content;
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeHref, setActiveHref] = useState<string>("");
  const [scrolled, setScrolled] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const sectionIds = navItems.map((item) => item.href.replace("#", ""));
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          setActiveHref(`#${visible[0].target.id}`);
        } else if (window.scrollY < 260) {
          setActiveHref("");
        }
      },
      {
        rootMargin: "-25% 0px -50% 0px",
        threshold: [0.1, 0.35, 0.6],
      },
    );

    sections.forEach((section) => observer.observe(section));

    function handleScroll() {
      const y = window.scrollY;
      setScrolled(y > 8);
      if (y < 200) setActiveHref("");
    }

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleScroll);
    };
  }, [navItems]);

  useEffect(() => {
    if (!menuOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMenuOpen(false);
        triggerRef.current?.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [menuOpen]);

  return (
    <motion.header
      initial={{ y: -16, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.45, ease: EASE_OUT }}
      style={
        scrolled
          ? {
              backdropFilter: "blur(36px) saturate(185%)",
              WebkitBackdropFilter: "blur(36px) saturate(185%)",
            }
          : undefined
      }
      className={`sticky top-0 z-40 border-b transition-colors duration-200 ease-out ${
        scrolled
          ? "header-liquid-glass"
          : "border-transparent bg-bg-base shadow-[var(--theme-header-shadow)]"
      }`}
    >
      <div className="mx-auto flex h-[72px] max-w-[1320px] items-center justify-between gap-3 px-5 sm:px-8 md:justify-center lg:px-12">
        <div className="flex items-center gap-3 sm:gap-5 md:gap-8">
          <nav aria-label={ui.navAriaLabel} className="hidden md:block">
            <ul className="flex items-center gap-8">
              {navItems.map((item, idx) => {
                const isActive = activeHref === item.href;
                return (
                  <motion.li
                    key={item.href}
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35, delay: 0.08 + idx * 0.05, ease: EASE_OUT }}
                    className="relative"
                  >
                    <a
                      href={item.href}
                      aria-current={isActive ? "location" : undefined}
                      className={`inline-flex min-h-11 items-center text-[0.9375rem] font-medium transition-colors hover:text-text-primary active:text-accent ${
                        isActive ? "text-text-primary" : "text-text-muted"
                      }`}
                    >
                      {item.label}
                    </a>
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-underline"
                        transition={{ type: "spring", stiffness: 380, damping: 34 }}
                        className="brand-gradient-bar pointer-events-none absolute right-0 bottom-1.5 left-0 h-[2px]"
                        aria-hidden="true"
                      />
                    )}
                  </motion.li>
                );
              })}
            </ul>
          </nav>

          <LanguageToggle />
          <ThemeToggle />
        </div>

        <motion.button
          ref={triggerRef}
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={menuOpen ? ui.menuCloseLabel : ui.menuOpenLabel}
          whileTap={{ scale: 0.9 }}
          className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-bg-surface text-accent shadow-[var(--theme-toggle-shadow)] transition-all duration-200 hover:bg-bg-surface-hover hover:text-accent-hover hover:shadow-[var(--theme-toggle-shadow-hover)] md:hidden"
        >
          <HamburgerIcon open={menuOpen} />
        </motion.button>
      </div>

      <ScrollProgress />

      <AnimatePresence initial={false}>
        {menuOpen && (
          <motion.nav
            id="mobile-nav-drawer"
            aria-label={ui.mobileNavAriaLabel}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: EASE_OUT }}
            className="overflow-hidden border-t border-border-subtle bg-bg-surface md:hidden"
          >
            <ul className="mx-auto flex max-w-[1320px] flex-col px-5 py-4">
              {navItems.map((item, idx) => (
                <motion.li
                  key={item.href}
                  initial={{ opacity: 0, x: isRtl ? 14 : -14 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.24, delay: idx * 0.06, ease: EASE_OUT }}
                  className="border-b border-border-subtle last:border-b-0"
                >
                  <a
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="flex min-h-14 items-center justify-between text-lg font-semibold text-text-primary transition-colors hover:text-accent active:text-accent"
                  >
                    <span>{item.label}</span>
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
