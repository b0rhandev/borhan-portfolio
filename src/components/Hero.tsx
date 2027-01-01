"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowUpLeft, ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";

const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function Hero() {
  const { content, isRtl } = useLanguage();
  const { heroData } = content;
  const [activeId, setActiveId] = useState(heroData.focusAreas[0].id);
  const activeFocus =
    heroData.focusAreas.find((item) => item.id === activeId) ?? heroData.focusAreas[0];

  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const previewY = useTransform(scrollYProgress, [0, 1], [0, 36]);
  const copyY = useTransform(scrollYProgress, [0, 1], [0, 16]);

  const ExternalArrow = isRtl ? ArrowUpLeft : ArrowUpRight;
  const arrowNudgeClass = isRtl
    ? "group-hover/tg:-translate-x-0.5 group-hover/tg:-translate-y-0.5"
    : "group-hover/tg:translate-x-0.5 group-hover/tg:-translate-y-0.5";

  return (
    <section
      ref={sectionRef}
      id="top"
      aria-labelledby="hero-heading"
      className="relative mx-auto max-w-[1320px] px-5 pt-10 pb-20 sm:px-8 sm:pt-14 sm:pb-24 lg:px-12 lg:pt-16 lg:pb-32"
    >
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center lg:gap-14">
        <motion.div style={{ y: copyY }} className="lg:col-span-7">
          <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-7">
            <motion.div
              initial={{ opacity: 0, scale: 0.84, rotate: -6 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              whileHover={{ scale: 1.05, rotate: isRtl ? -2 : 2 }}
              transition={{ type: "spring", stiffness: 280, damping: 22 }}
              className="shrink-0 rounded-full border border-border-subtle bg-bg-surface p-0.5"
            >
              <div className="relative h-20 w-20 overflow-hidden rounded-full bg-bg-base sm:h-28 sm:w-28 lg:h-32 lg:w-32">
                <Image
                  src={heroData.avatarImage}
                  alt={heroData.avatarAlt}
                  width={128}
                  height={128}
                  priority
                  className="h-full w-full object-cover object-center saturate-[0.72] brightness-[0.96]"
                />
              </div>
            </motion.div>

            <h1 id="hero-heading" className="min-w-0">
              <span className="block overflow-hidden">
                <motion.span
                  initial={{ y: "105%", opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.65, ease: EASE_OUT }}
                  className="brand-gradient-text block pb-2 text-[clamp(3.2rem,8.5vw,6.75rem)] font-extrabold leading-[1.06] tracking-tight"
                >
                  {heroData.name}
                </motion.span>
              </span>
              <span className="mt-1 block overflow-hidden">
                <motion.span
                  initial={{ y: "100%", opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.58, delay: 0.14, ease: EASE_OUT }}
                  className="block max-w-2xl text-[clamp(1.0625rem,1.9vw,1.5rem)] font-semibold leading-[1.5] text-text-secondary"
                >
                  {heroData.role}
                </motion.span>
              </span>
            </h1>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.24, ease: EASE_OUT }}
            className="mt-7 max-w-[52ch] text-base leading-[1.95] text-text-muted sm:text-[1.0625rem]"
          >
            {heroData.summary}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.34, ease: EASE_OUT }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <motion.a
              href={heroData.primaryCta.href}
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: "spring", stiffness: 400, damping: 24 }}
              className="inline-flex min-h-13 items-center justify-center rounded-sm bg-accent px-8 text-sm font-bold text-accent-ink transition-colors hover:bg-accent-hover active:bg-accent-hover sm:text-[0.9375rem]"
            >
              {heroData.primaryCta.label}
            </motion.a>
            <motion.a
              href={heroData.secondaryCta.href}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: "spring", stiffness: 400, damping: 24 }}
              className="group/tg inline-flex min-h-13 items-center justify-center gap-2 rounded-sm border border-border-control px-7 text-sm font-semibold text-text-primary transition-colors hover:border-accent hover:text-accent active:bg-bg-surface sm:text-[0.9375rem]"
            >
              <span>{heroData.secondaryCta.label}</span>
              <ExternalArrow
                className={`h-4 w-4 shrink-0 transition-transform duration-200 ease-out ${arrowNudgeClass}`}
                aria-hidden="true"
              />
            </motion.a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.52, delay: 0.44, ease: EASE_OUT }}
            className="relative mt-14 pt-6"
          >
            <motion.span
              aria-hidden="true"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.75, delay: 0.4, ease: EASE_OUT }}
              style={{ transformOrigin: isRtl ? "100% 50%" : "0% 50%" }}
              className="absolute top-0 right-0 left-0 h-px bg-border-subtle"
            />
            <p className="mb-4 text-xs font-semibold text-text-muted">
              {heroData.focusHeading}
            </p>
            <div
              role="tablist"
              aria-label={heroData.focusHeading}
              className="grid grid-cols-1 gap-3 sm:grid-cols-3"
            >
              {heroData.focusAreas.map((area, idx) => {
                const isActive = area.id === activeFocus.id;
                return (
                  <motion.button
                    key={area.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveId(area.id)}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    transition={{
                      opacity: { duration: 0.4, delay: 0.48 + idx * 0.07, ease: EASE_OUT },
                      y: { duration: 0.4, delay: 0.48 + idx * 0.07, ease: EASE_OUT },
                    }}
                    className={`group relative flex min-h-14 flex-col items-start rounded-sm px-4 py-3 text-start transition-colors ${
                      isActive
                        ? "bg-bg-surface text-text-primary"
                        : "text-text-muted hover:bg-bg-surface/60 hover:text-text-primary"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="hero-focus-indicator"
                        transition={{ type: "spring", stiffness: 360, damping: 32 }}
                        className="brand-gradient-bar pointer-events-none absolute top-0 right-0 left-0 h-[2px]"
                        aria-hidden="true"
                      />
                    )}
                    <span
                      className={`text-base font-bold ${
                        area.isLtr ? "ltr-token" : ""
                      } ${isActive ? "text-accent" : "text-text-primary"}`}
                    >
                      {area.term}
                    </span>
                    <span className="mt-1 text-xs leading-[1.6] text-text-muted">
                      {area.detail}
                    </span>
                  </motion.button>
                );
              })}
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          style={{ y: previewY }}
          initial={{ opacity: 0, y: 26, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.72, delay: 0.22, ease: EASE_OUT }}
          className="relative lg:col-span-5"
        >
          {/* Soft ambient backdrop halo behind showcase frame */}
          <motion.span
            aria-hidden="true"
            animate={{ opacity: [0.16, 0.28, 0.16], scale: [0.96, 1.04, 0.96] }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
            className="brand-gradient-bar pointer-events-none absolute -inset-4 -z-10 rounded-full blur-3xl"
          />

          <figure className="overflow-hidden rounded-sm border border-border-subtle bg-bg-surface shadow-[0_18px_50px_-24px_rgba(37,99,235,0.28)]">
            <div dir="ltr" className="flex h-9 items-center justify-between gap-3 border-b border-border-subtle px-4">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="h-2 w-2 rounded-full bg-border-strong" />
                <span className="h-2 w-2 rounded-full bg-border-strong" />
                <span className="h-2 w-2 rounded-full bg-border-strong" />
              </div>
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={activeFocus.id}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.22, ease: EASE_OUT }}
                  className="truncate text-[0.7rem] font-medium text-text-muted"
                >
                  {activeFocus.previewHost}
                </motion.span>
              </AnimatePresence>
            </div>

            <div className="relative aspect-[16/10] w-full overflow-hidden bg-bg-surface">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={activeFocus.id}
                  initial={{ opacity: 0, scale: 1.05, y: 8 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.98, y: -6 }}
                  transition={{ duration: 0.42, ease: EASE_OUT }}
                  className="absolute inset-0"
                >
                  <Image
                    src={activeFocus.previewImage}
                    alt={activeFocus.previewAlt}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 540px"
                    className="object-cover object-top"
                  />
                </motion.div>
              </AnimatePresence>
            </div>
            <figcaption className="flex items-center justify-between gap-4 border-t border-border-subtle px-5 py-3.5 text-xs text-text-secondary">
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={`cap-${activeFocus.id}`}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.22, ease: EASE_OUT }}
                >
                  {activeFocus.previewCaption}
                </motion.span>
              </AnimatePresence>
              <span
                className={`font-semibold text-accent ${
                  activeFocus.isLtr ? "ltr-token" : ""
                }`}
              >
                {activeFocus.term}
              </span>
            </figcaption>
          </figure>
        </motion.div>
      </div>
    </section>
  );
}
