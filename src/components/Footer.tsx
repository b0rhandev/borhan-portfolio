"use client";

import { motion } from "framer-motion";
import { ArrowUpLeft, ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";

const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function Footer() {
  const { content, isRtl } = useLanguage();
  const { footerData } = content;
  const ExternalArrow = isRtl ? ArrowUpLeft : ArrowUpRight;
  const arrowNudgeClass = isRtl
    ? "group-hover:-translate-x-1 group-hover:-translate-y-1"
    : "group-hover:translate-x-1 group-hover:-translate-y-1";

  return (
    <footer
      id="contact"
      className="mt-auto border-t border-border-subtle bg-bg-footer"
    >
      <div className="mx-auto max-w-[1320px] px-5 pt-20 pb-12 sm:px-8 sm:pt-28 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-end">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.5, ease: EASE_OUT }}
            className="lg:col-span-7"
          >
            <h2 className="text-[clamp(2.4rem,5.5vw,4.5rem)] font-extrabold leading-[1.08] tracking-tight text-text-primary">
              {footerData.heading}
            </h2>
            <p className="mt-6 max-w-[46ch] text-base leading-[1.9] text-text-secondary sm:text-lg">
              {footerData.body}
            </p>
          </motion.div>

          <motion.ul
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.5, delay: 0.1, ease: EASE_OUT }}
            className="flex flex-col divide-y divide-border-subtle border-y border-border-subtle lg:col-span-5"
          >
            {footerData.links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex min-h-20 items-center justify-between gap-4 py-4 px-2 text-text-primary transition-colors duration-200 hover:bg-bg-surface hover:text-accent active:bg-bg-surface-hover"
                >
                  <span className="text-2xl font-bold">{link.label}</span>
                  <span className="inline-flex items-center gap-2.5 text-sm font-medium text-text-muted transition-colors group-hover:text-accent">
                    <span className="ltr-token">{link.handle}</span>
                    <ExternalArrow
                      className={`h-5 w-5 shrink-0 transition-transform duration-200 ease-out ${arrowNudgeClass}`}
                      aria-hidden="true"
                    />
                  </span>
                </a>
              </li>
            ))}
          </motion.ul>
        </div>

        <div className="mt-16 flex flex-col gap-3 border-t border-border-subtle pt-6 text-xs text-text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>{footerData.copyright}</p>
          <p
            className={`ltr-token font-medium ${
              isRtl ? "text-right sm:text-left" : "text-left sm:text-right"
            }`}
          >
            b0rhandev
          </p>
        </div>
      </div>
    </footer>
  );
}
