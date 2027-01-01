"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { useLanguage } from "@/components/LanguageProvider";

export function ScrollToTop() {
  const { content } = useLanguage();
  const [visible, setVisible] = useState(false);
  const [rippleId, setRippleId] = useState(0);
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
    setRippleId((prev) => prev + 1);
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

    const duration = Math.min(820, Math.max(480, startY * 0.28));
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
        <div className="fixed bottom-5 end-5 z-40 sm:bottom-8 sm:end-8">
          <AnimatePresence>
            {rippleId > 0 && (
              <motion.span
                key={rippleId}
                aria-hidden="true"
                initial={{ scale: 0.9, opacity: 0.65 }}
                animate={{ scale: 1.75, opacity: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="pointer-events-none absolute inset-0 rounded-full border-2 border-accent"
              />
            )}
          </AnimatePresence>

          <motion.button
            type="button"
            onClick={handleClick}
            aria-label={content.ui.scrollTopLabel}
            title={content.ui.scrollTopLabel}
            initial={{ opacity: 0, y: 20, scale: 0.72 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.78 }}
            whileHover={{ y: -3, scale: 1.07 }}
            whileTap={{ scale: 0.91 }}
            transition={{ type: "spring", stiffness: 360, damping: 24 }}
            style={{
              backdropFilter: "blur(26px) saturate(190%)",
              WebkitBackdropFilter: "blur(26px) saturate(190%)",
            }}
            className="scroll-top-liquid-glass group relative inline-flex h-13 w-13 items-center justify-center overflow-hidden rounded-full border text-accent hover:text-accent-hover"
          >
            {/* Convex glass upper sheen + diagonal shimmer sweep on hover */}
            <span
              aria-hidden="true"
              className="scroll-top-sheen pointer-events-none absolute inset-0 rounded-full opacity-75"
            />
            <span
              aria-hidden="true"
              className="scroll-top-sweep pointer-events-none absolute inset-0 rounded-full"
            />

            {/* Smooth scroll progress ring in solid blue */}
            <svg
              viewBox="0 0 52 52"
              width="52"
              height="52"
              fill="none"
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 h-full w-full -rotate-90"
            >
              <circle
                cx="26"
                cy="26"
                r="23.5"
                stroke="var(--theme-border-subtle)"
                strokeWidth="1.5"
              />
              <motion.circle
                cx="26"
                cy="26"
                r="23.5"
                stroke="var(--theme-accent)"
                strokeWidth="2.4"
                strokeLinecap="round"
                style={{ pathLength: smoothProgress }}
              />
            </svg>

            {/* Dual-pass kinetic arrow: launches upward and follows cleanly on hover */}
            <span className="relative z-10 inline-flex h-5 w-5 items-center justify-center overflow-hidden">
              <svg
                viewBox="0 0 24 24"
                width="20"
                height="20"
                fill="none"
                aria-hidden="true"
                className="transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-6"
              >
                <path
                  d="M12 18.5V6"
                  stroke="currentColor"
                  strokeWidth="2.1"
                  strokeLinecap="round"
                />
                <path
                  d="M6.8 11.2L12 5.8L17.2 11.2"
                  stroke="currentColor"
                  strokeWidth="2.1"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <svg
                viewBox="0 0 24 24"
                width="20"
                height="20"
                fill="none"
                aria-hidden="true"
                className="absolute inset-0 translate-y-6 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0"
              >
                <path
                  d="M12 18.5V6"
                  stroke="currentColor"
                  strokeWidth="2.1"
                  strokeLinecap="round"
                />
                <path
                  d="M6.8 11.2L12 5.8L17.2 11.2"
                  stroke="currentColor"
                  strokeWidth="2.1"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          </motion.button>
        </div>
      )}
    </AnimatePresence>
  );
}
