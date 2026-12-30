"use client";

import { motion } from "framer-motion";
import { useLanguage } from "@/components/LanguageProvider";

const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function Skills() {
  const { content, isRtl } = useLanguage();
  const { skillGroups, skillsSection } = content;

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="bg-bg-surface"
    >
      <div className="mx-auto max-w-[1320px] px-5 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-32">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.5, ease: EASE_OUT }}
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

        <div className="grid grid-cols-1 gap-16 lg:grid-cols-2 lg:gap-20">
          {skillGroups.map((group, groupIndex) => (
            <motion.div
              key={group.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.5, delay: groupIndex * 0.1, ease: EASE_OUT }}
            >
              <div className="border-b border-border-strong pb-5">
                <h3 className="text-2xl font-extrabold text-text-primary sm:text-[1.75rem]">
                  {group.title}
                </h3>
                <p className="mt-2 max-w-[46ch] text-sm leading-[1.8] text-text-muted">
                  {group.summary}
                </p>
              </div>

              <ul className="divide-y divide-border-subtle">
                {group.items.map((skill, idx) => (
                  <motion.li
                    key={skill.name}
                    initial={{ opacity: 0, x: isRtl ? 14 : -14 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: "some" }}
                    transition={{
                      duration: 0.4,
                      delay: groupIndex * 0.08 + idx * 0.05,
                      ease: EASE_OUT,
                    }}
                    className="group flex flex-col gap-1.5 py-5 transition-colors duration-200 hover:bg-bg-surface-hover sm:flex-row sm:items-baseline sm:justify-between sm:gap-6 sm:px-3"
                  >
                    <span
                      className={`ltr-token text-xl font-bold tracking-tight text-text-primary transition-colors duration-200 group-hover:text-accent sm:text-2xl ${
                        isRtl ? "text-right" : "text-left"
                      }`}
                    >
                      {skill.name}
                    </span>
                    <span className="text-sm leading-[1.75] text-text-secondary sm:text-end">
                      {skill.note}
                    </span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
