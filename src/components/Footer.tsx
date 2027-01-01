"use client";

import { motion } from "framer-motion";
import { Phone } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";

const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

function TelegramIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="20"
      height="20"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M21.426 3.574a1.15 1.15 0 0 0-1.18-.202L2.88 10.17a1.05 1.05 0 0 0 .06 1.98l4.41 1.41 1.7 5.29a.95.95 0 0 0 1.59.38l2.52-2.42 4.65 3.41a1.12 1.12 0 0 0 1.76-.66l3.08-14.79a1.12 1.12 0 0 0-.224-1.196ZM8.73 12.88l9.12-5.73c.16-.1.33.12.19.25l-7.49 6.84-.3 3.21-1.52-4.57Z" />
    </svg>
  );
}

function GitHubIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="20"
      height="20"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z"
      />
    </svg>
  );
}

function ContactIcon({ href }: { href: string }) {
  const baseClass =
    "h-5 w-5 shrink-0 transition-transform duration-200 ease-out group-hover:scale-115 group-hover:-rotate-6";

  if (href.includes("t.me")) {
    return <TelegramIcon className={baseClass} />;
  }
  if (href.includes("github.com")) {
    return <GitHubIcon className={baseClass} />;
  }
  return <Phone className={baseClass} aria-hidden="true" />;
}

export function Footer() {
  const { content, isRtl } = useLanguage();
  const { footerData } = content;

  return (
    <footer
      id="contact"
      className="mt-auto border-t border-border-subtle bg-bg-footer"
    >
      <div className="mx-auto max-w-[1320px] px-5 pt-20 pb-12 sm:px-8 sm:pt-28 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <h2 className="overflow-hidden text-[clamp(2.4rem,5.5vw,4.5rem)] font-extrabold leading-[1.12] tracking-tight text-text-primary">
              <motion.span
                initial={{ y: "100%", opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.6, ease: EASE_OUT }}
                className="block"
              >
                {footerData.heading}
              </motion.span>
            </h2>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.5, delay: 0.14, ease: EASE_OUT }}
              className="mt-6 max-w-[46ch] text-base leading-[1.9] text-text-secondary sm:text-lg"
            >
              {footerData.body}
            </motion.p>
          </div>

          <ul className="flex flex-col divide-y divide-border-subtle border-y border-border-subtle lg:col-span-5">
            {footerData.links.map((link, idx) => {
              const isExternal = link.href.startsWith("http");

              return (
                <motion.li
                  key={link.href}
                  initial={{ opacity: 0, x: isRtl ? -14 : 14 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{ duration: 0.45, delay: 0.1 + idx * 0.08, ease: EASE_OUT }}
                >
                  <motion.a
                    href={link.href}
                    {...(isExternal
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                    whileHover={{ x: isRtl ? -4 : 4 }}
                    whileTap={{ scale: 0.985 }}
                    transition={{ type: "spring", stiffness: 360, damping: 24 }}
                    className="group flex min-h-20 items-center justify-between gap-4 py-4 px-2 text-text-primary transition-colors duration-200 hover:bg-bg-surface hover:text-accent active:bg-bg-surface-hover"
                  >
                    <span className="text-2xl font-bold">{link.label}</span>
                    <span className="inline-flex items-center gap-3 text-sm font-medium text-text-muted transition-colors group-hover:text-accent">
                      <span className="ltr-token">{link.handle}</span>
                      <ContactIcon href={link.href} />
                    </span>
                  </motion.a>
                </motion.li>
              );
            })}
          </ul>
        </div>

        <div className="relative mt-16 flex flex-col gap-3 pt-6 text-xs text-text-muted sm:flex-row sm:items-center sm:justify-between">
          <motion.span
            aria-hidden="true"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.72, ease: EASE_OUT }}
            style={{ transformOrigin: isRtl ? "100% 50%" : "0% 50%" }}
            className="absolute top-0 right-0 left-0 h-px bg-border-subtle"
          />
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
