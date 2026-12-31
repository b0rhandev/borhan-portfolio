"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { useLanguage } from "@/components/LanguageProvider";

const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function ScrollToTop() {
  const { content } = useLanguage();
  const [visible, setVisible] = useState(false);
  const rafRef = useRef<number | null>(null);
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    function handleScroll() {
      setVisible(window.scrollY > 360);
    }

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  function stopAnimation() {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  }

  function handleClick() {
    stopAnimation();
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (prefersReduced) {
      window.scrollTo({ top: 0, behavior: "auto" });
      return;
    }

    const startY = window.scrollY;
    if (startY <= 0) return;

    const duration = Math.min(820, Math.max(460, startY * 0.28));
    const startTime = performance.now();

    function cancelOnUserInput() {
      stopAnimation();
      window.removeEventListener("wheel", cancelOnUserInput);
      window.removeEventListener("touchstart", cancelOnUserInput);
      window.removeEventListener("pointerdown", cancelOnUserInput);
    }

    window.addEventListener("wheel", cancelOnUserInput, { passive: true, once: true });
    window.addEventListener("touchstart", cancelOnUserInput, { passive: true, once: true });
    window.addEventListener("pointerdown", cancelOnUserInput, { passive: true, once: true });

    function step(now: number) {
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / duration);
      // Cubic ease-out gives an immediate lift and gentle settle at the top.
      const eased = 1 - Math.pow(1 - t, 3);
      window.scrollTo({ top: startY * (1 - eased), behavior: "instant" as ScrollBehavior });

      if (t < 1) {
        rafRef.current = requestAnimationFrame(step);
      } else {
        cancelOnUserInput();
      }
    }

    rafRef.current = requestAnimationFrame(step);
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          onClick={handleClick}
          aria-label={content.ui.scrollTopLabel}
          title={content.ui.scrollTopLabel}
          initial={{ opacity: 0, y: 18, scale: 0.88 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 14, scale: 0.9 }}
          transition={{ duration: 0.26, ease: EASE_OUT }}
          className="group fixed bottom-5 end-5 z-40 inline-flex h-12 w-12 items-center justify-center rounded-full border border-border-subtle bg-bg-surface text-text-secondary transition-colors duration-200 hover:-translate-y-0.5 hover:border-border-control hover:bg-bg-surface-hover hover:text-text-primary active:scale-95 sm:bottom-8 sm:end-8"
        >
          <svg
            viewBox="0 0 48 48"
            width="48"
            height="48"
            fill="none"
            aria-hidden="true"
            className="absolute inset-0 h-full w-full -rotate-90"
          >
            <circle
              cx="24"
              cy="24"
              r="21.5"
              stroke="var(--theme-border-subtle)"
              strokeWidth="1.5"
            />
            <motion.circle
              cx="24"
              cy="24"
              r="21.5"
              stroke="var(--theme-border-control)"
              strokeWidth="2"
              strokeLinecap="round"
              style={{ pathLength: smoothProgress }}
            />
          </svg>

          <svg
            viewBox="0 0 24 24"
            width="18"
            height="18"
            fill="none"
            aria-hidden="true"
            className="relative z-10 transition-transform duration-200 ease-out group-hover:-translate-y-0.5"
          >
            <path
              d="M12 18V6.5"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <path
              d="M7 11.5L12 6.2L17 11.5"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </motion.button>
      )}
    </AnimatePresence>
  );
}
