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
          className="group fixed bottom-5 end-5 z-40 inline-flex h-12 w-12 items-center justify-center rounded-full bg-bg-surface text-accent shadow-[var(--theme-toggle-shadow)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-bg-surface-hover hover:shadow-[var(--theme-toggle-shadow-hover)] active:scale-95 sm:bottom-8 sm:end-8"
        >
          <svg
            viewBox="0 0 48 48"
            width="48"
            height="48"
            fill="none"
            aria-hidden="true"
            className="absolute inset-0 h-full w-full -rotate-90"
          >
            <defs>
              <linearGradient
                id="scroll-top-ring-grad"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="100%"
              >
                <stop offset="0%" style={{ stopColor: "var(--theme-grad-start)" }} />
                <stop offset="55%" style={{ stopColor: "var(--theme-grad-mid)" }} />
                <stop offset="100%" style={{ stopColor: "var(--theme-grad-end)" }} />
              </linearGradient>
            </defs>
            <circle
              cx="24"
              cy="24"
              r="21.5"
              stroke="var(--theme-border-subtle)"
              strokeWidth="2"
            />
            <motion.circle
              cx="24"
              cy="24"
              r="21.5"
              stroke="url(#scroll-top-ring-grad)"
              strokeWidth="2.4"
              strokeLinecap="round"
              style={{ pathLength: smoothProgress }}
            />
          </svg>

          <svg
            viewBox="0 0 24 24"
            width="20"
            height="20"
            fill="none"
            aria-hidden="true"
            className="relative z-10 transition-transform duration-200 ease-out group-hover:-translate-y-0.5"
          >
            <path
              d="M12 18.5V6.2"
              stroke="url(#scroll-top-arrow-grad)"
              strokeWidth="2.1"
              strokeLinecap="round"
            />
            <path
              d="M6.8 11.4L12 5.9L17.2 11.4"
              stroke="url(#scroll-top-arrow-grad)"
              strokeWidth="2.1"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <defs>
              <linearGradient
                id="scroll-top-arrow-grad"
                x1="12"
                y1="19"
                x2="12"
                y2="5"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0%" style={{ stopColor: "var(--theme-grad-start)" }} />
                <stop offset="100%" style={{ stopColor: "var(--theme-grad-end)" }} />
              </linearGradient>
            </defs>
          </svg>
        </motion.button>
      )}
    </AnimatePresence>
  );
}
