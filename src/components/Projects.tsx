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
import type { ProjectCategory, ProjectItem } from "@/data/portfolio";

const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

function ProjectTags({ tags, ariaLabel }: { tags: string[]; ariaLabel: string }) {
  return (
    <ul className="flex flex-wrap items-center gap-x-5 gap-y-2" aria-label={ariaLabel}>
      {tags.map((tag) => (
        <li
          key={tag}
          className="ltr-token text-xs font-semibold text-text-muted sm:text-[0.8125rem]"
        >
          {tag}
        </li>
      ))}
    </ul>
  );
}

function ProjectAction({
  project,
  isRtl,
}: {
  project: ProjectItem;
  isRtl: boolean;
}) {
  if (project.demoUrl) {
    const ExternalArrow = isRtl ? ArrowUpLeft : ArrowUpRight;
    const arrowNudgeClass = isRtl
      ? "group-hover/link:-translate-x-0.5 group-hover/link:-translate-y-0.5"
      : "group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5";

    return (
      <motion.a
        href={project.demoUrl}
        target="_blank"
        rel="noopener noreferrer"
        whileHover={{ y: -2, scale: 1.02 }}
        whileTap={{ scale: 0.96 }}
        transition={{ type: "spring", stiffness: 400, damping: 24 }}
        className="group/link inline-flex min-h-12 items-center gap-2 rounded-sm border border-border-control px-5 text-sm font-bold text-text-primary transition-colors hover:border-accent hover:bg-accent hover:text-accent-ink active:bg-accent-hover"
      >
        <span>{project.demoLabel}</span>
        <ExternalArrow
          className={`h-4 w-4 shrink-0 transition-transform duration-200 ease-out ${arrowNudgeClass}`}
          aria-hidden="true"
        />
      </motion.a>
    );
  }

  return (
    <p className="inline-flex min-h-12 items-center text-sm font-medium text-text-muted">
      {project.statusLabel}
    </p>
  );
}

function ProjectScreenshot({
  project,
  sizes,
}: {
  project: ProjectItem;
  sizes: string;
}) {
  const frameRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: frameRef,
    offset: ["start end", "end start"],
  });
  // Drift the outer frame gently so no top bar or screenshot edge gets clipped.
  const y = useTransform(scrollYProgress, [0, 1], [14, -14]);

  return (
    <motion.div
      ref={frameRef}
      style={{ y }}
      whileHover={{ y: -4, scale: 1.015 }}
      transition={{ type: "spring", stiffness: 300, damping: 24 }}
      className="overflow-hidden rounded-sm border border-border-subtle bg-bg-surface shadow-[0_14px_34px_-22px_rgba(15,23,42,0.45)] transition-colors duration-200 group-hover/spread:border-border-control"
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-bg-base">
        <Image
          src={project.bannerImage}
          alt={project.bannerAlt}
          fill
          sizes={sizes}
          className="object-cover object-top transition-transform duration-500 ease-out group-hover/spread:scale-[1.03]"
        />
      </div>
    </motion.div>
  );
}

function ProjectSpread({
  project,
  isRtl,
  techAriaLabel,
}: {
  project: ProjectItem;
  isRtl: boolean;
  techAriaLabel: string;
}) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 22 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -14, scale: 0.98 }}
      transition={{ duration: 0.48, ease: EASE_OUT }}
      className="group/spread relative grid grid-cols-1 gap-8 py-10 sm:py-14 lg:grid-cols-12 lg:items-center lg:gap-12"
    >
      <motion.span
        aria-hidden="true"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 0.72, ease: EASE_OUT }}
        style={{ transformOrigin: isRtl ? "100% 50%" : "0% 50%" }}
        className="absolute top-0 right-0 left-0 h-px bg-border-subtle"
      />

      <motion.div
        initial={{ opacity: 0, x: isRtl ? 14 : -14 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 0.5, delay: 0.08, ease: EASE_OUT }}
        className="flex flex-col justify-between lg:order-1 lg:col-span-7"
      >
        <div>
          <p
            className={`ltr-token text-sm font-semibold text-accent ${
              isRtl ? "text-right" : "text-left"
            }`}
          >
            {project.subtitle}
          </p>
          <h3 className="mt-2.5 text-[clamp(1.75rem,3vw,2.75rem)] font-extrabold leading-[1.18] tracking-tight text-text-primary transition-colors duration-200 group-hover/spread:text-accent">
            {project.title}
          </h3>
          <p className="mt-5 max-w-[46ch] text-base leading-[1.9] text-text-secondary">
            {project.description}
          </p>
        </div>

        <div className="mt-8 flex flex-col items-start gap-5 border-t border-border-subtle pt-5">
          <ProjectTags tags={project.tags} ariaLabel={techAriaLabel} />
          <ProjectAction project={project} isRtl={isRtl} />
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: isRtl ? -14 : 14, scale: 0.96 }}
        whileInView={{ opacity: 1, x: 0, scale: 1 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 0.55, delay: 0.14, ease: EASE_OUT }}
        className="flex justify-start lg:order-2 lg:col-span-5 lg:justify-end"
      >
        <div className="w-full max-w-[460px] lg:max-w-[410px]">
          <ProjectScreenshot
            project={project}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 460px, 410px"
          />
        </div>
      </motion.div>
    </motion.article>
  );
}

export function Projects() {
  const { content, isRtl } = useLanguage();
  const { projects, projectsSection, ui } = content;
  const [filter, setFilter] = useState<ProjectCategory>("all");

  const visibleProjects =
    filter === "all"
      ? projects
      : projects.filter((project) => project.category === filter);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="border-t border-border-subtle"
    >
      <div className="mx-auto max-w-[1320px] px-5 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-32">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.52, ease: EASE_OUT }}
          className="mb-12 flex flex-col gap-6 lg:mb-16 lg:flex-row lg:items-end lg:justify-between"
        >
          <div>
            <h2
              id="projects-heading"
              className="text-[clamp(2.2rem,4.5vw,3.75rem)] font-extrabold leading-[1.1] tracking-tight text-text-primary"
            >
              {projectsSection.heading}
            </h2>
            <p className="mt-4 max-w-lg text-base leading-[1.85] text-text-muted">
              {projectsSection.intro}
            </p>
          </div>

          <div
            role="tablist"
            aria-label={ui.filterAriaLabel}
            className="flex flex-wrap items-center gap-1 border-b border-border-subtle pb-2 sm:gap-2 lg:border-b-0 lg:pb-0"
          >
            {projectsSection.filters.map((item) => {
              const isSelected = filter === item.id;
              return (
                <motion.button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setFilter(item.id)}
                  whileTap={{ scale: 0.95 }}
                  className={`relative min-h-11 whitespace-nowrap rounded-sm px-2.5 text-xs font-semibold transition-colors sm:px-4 sm:text-sm ${
                    isSelected
                      ? "text-accent-ink"
                      : "text-text-secondary hover:bg-bg-surface hover:text-text-primary"
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="projects-filter-pill"
                      transition={{ type: "spring", stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-sm bg-accent"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </motion.button>
              );
            })}
          </div>
        </motion.div>

        <div className="border-b border-border-subtle">
          <AnimatePresence mode="popLayout" initial={false}>
            {visibleProjects.map((project) => (
              <ProjectSpread
                key={project.id}
                project={project}
                isRtl={isRtl}
                techAriaLabel={ui.techAriaLabel}
              />
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
