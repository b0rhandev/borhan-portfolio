"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useLanguage } from "@/components/LanguageProvider";

const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function Skills() {
  const { content, isRtl } = useLanguage();
  const { skillGroups, skillsSection } = content;
  const [hoveredKey, setHoveredKey] = useState<string | null>(null);

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="bg-bg-surface"
    >
      <div className="mx-auto max-w-[1320px] px-5 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-32">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.52, ease: EASE_OUT }}
          className="mb-14 flex flex-col gap-4 lg:mb-20 lg:flex-row lg:items-end lg:justify-between"
        >
          <h2
            id="skills-heading"
            className="text-[clamp(2.2rem,4.5vw,3.75rem)] font-extrabold leading-[1.1] tracking-tight text-text-primary"
          >
            {skillsSection.heading}
          </h2>
          <p className="max-w-md text-base leading-[1.85] text-text-muted">
            {skillsSection.intro}
          </p>
        </motion.div>

        <div
          className={
            skillGroups.length === 1
              ? "grid grid-cols-1 gap-12"
              : "grid grid-cols-1 gap-16 lg:grid-cols-2 lg:gap-20"
          }
        >
          {skillGroups.map((group, groupIndex) => {
            const isSingle = skillGroups.length === 1;

            return (
              <motion.div
                key={group.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.54, delay: groupIndex * 0.12, ease: EASE_OUT }}
                className={
                  isSingle
                    ? "grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start lg:gap-16"
                    : undefined
                }
              >
                <div
                  className={
                    isSingle
                      ? "relative pb-5 lg:col-span-4 lg:pb-0"
                      : "relative pb-5"
                  }
                >
                  <h3 className="text-2xl font-extrabold text-text-primary sm:text-[1.75rem]">
                    {group.title}
                  </h3>
                  <p className="mt-2 max-w-[46ch] text-sm leading-[1.8] text-text-muted">
                    {group.summary}
                  </p>
                  <motion.span
                    aria-hidden="true"
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true, amount: "some" }}
                    transition={{ duration: 0.72, delay: groupIndex * 0.12 + 0.1, ease: EASE_OUT }}
                    style={{ transformOrigin: isRtl ? "100% 50%" : "0% 50%" }}
                    className={
                      isSingle
                        ? "absolute right-0 bottom-0 left-0 h-px bg-border-strong lg:hidden"
                        : "absolute right-0 bottom-0 left-0 h-px bg-border-strong"
                    }
                  />
                </div>

                <ul
                  className={
                    isSingle
                      ? "divide-y divide-border-subtle border-b border-border-subtle lg:col-span-8 lg:border-t lg:border-t-border-strong"
                      : "divide-y divide-border-subtle"
                  }
                  onMouseLeave={() => setHoveredKey(null)}
                >
                  {group.items.map((skill, idx) => {
                    const rowKey = `${group.id}-${skill.name}`;
                    const isHovered = hoveredKey === rowKey;

                    return (
                      <motion.li
                        key={skill.name}
                        onMouseEnter={() => setHoveredKey(rowKey)}
                        initial={{ opacity: 0, x: isRtl ? 14 : -14 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, amount: "some" }}
                        transition={{
                          duration: 0.42,
                          delay: groupIndex * 0.08 + idx * 0.055,
                          ease: EASE_OUT,
                        }}
                        className="group relative flex flex-col gap-1.5 overflow-hidden py-5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6 sm:px-3"
                      >
                        {isHovered && (
                          <motion.span
                            layoutId={`skill-hover-${group.id}`}
                            transition={{ type: "spring", stiffness: 380, damping: 32 }}
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0 bg-bg-surface-hover"
                          />
                        )}
                        {isHovered && (
                          <motion.span
                            layoutId={`skill-accent-${group.id}`}
                            transition={{ type: "spring", stiffness: 380, damping: 32 }}
                            aria-hidden="true"
                            className="pointer-events-none absolute top-2 bottom-2 start-0 w-[2px] rounded-full bg-accent"
                          />
                        )}

                        <span
                          className={`ltr-token relative z-10 text-xl font-bold tracking-tight transition-all duration-200 sm:text-2xl ${
                            isRtl
                              ? "text-right group-hover:-translate-x-1"
                              : "text-left group-hover:translate-x-1"
                          } ${isHovered ? "text-accent" : "text-text-primary"}`}
                        >
                          {skill.name}
                        </span>
                        <span className="relative z-10 text-sm leading-[1.75] text-text-secondary sm:text-end">
                          {skill.note}
                        </span>
                      </motion.li>
                    );
                  })}
                </ul>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
