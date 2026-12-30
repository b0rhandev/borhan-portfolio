"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import { useLanguage } from "@/components/LanguageProvider";

export function ScrollProgress() {
  const { isRtl } = useLanguage();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX, transformOrigin: isRtl ? "100% 50%" : "0% 50%" }}
      className="brand-gradient-bar pointer-events-none absolute right-0 bottom-0 left-0 h-[2px]"
    />
  );
}
