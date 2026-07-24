"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";
import { SectionHeading } from "./SectionHeading";
import { serviceCategories } from "@/data/services";
import { EASE_OUT_EXPO, fadeUp, staggerContainer, viewportOnce } from "@/lib/motion";

export function ServicesSection() {
  const [openSlug, setOpenSlug] = useState<string | null>(serviceCategories[0]?.slug ?? null);

  return (
    <section className="relative py-28 sm:py-36">
      <div className="mx-auto max-w-5xl px-6">
        <SectionHeading
          eyebrow="What We Do"
          title="Everything under one roof."
          description="From the first sketch to the product people actually use — design, video, web, mobile, software, and marketing, handled by the same team. Expand a category for the details."
          headingLevel="h1"
        />

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={staggerContainer(0.08, 0.1)}
          className="mt-14 divide-y divide-white/8 border-t border-b border-white/8"
        >
          {serviceCategories.map((service) => {
            const isOpen = openSlug === service.slug;
            return (
              <motion.div key={service.slug} variants={fadeUp}>
                <button
                  type="button"
                  onClick={() => setOpenSlug(isOpen ? null : service.slug)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center gap-5 py-6 text-left"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5">
                    <service.icon size={20} className="text-accent-blue" />
                  </div>
                  <div className="flex-1">
                    <h2 className="font-display text-lg font-medium sm:text-xl">
                      {service.title}
                    </h2>
                    <p className="mt-1 text-sm text-foreground-muted">
                      {service.description}
                    </p>
                  </div>
                  <motion.span
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={{ duration: 0.3, ease: EASE_OUT_EXPO }}
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/10"
                  >
                    <Plus size={16} />
                  </motion.span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: EASE_OUT_EXPO }}
                      className="overflow-hidden"
                    >
                      <div className="grid grid-cols-1 gap-8 pb-8 pl-0 sm:pl-16 md:grid-cols-2">
                        <div className="space-y-5">
                          <div>
                            <h3 className="text-xs font-medium uppercase tracking-[0.15em] text-foreground-subtle">
                              Who it&apos;s for
                            </h3>
                            <p className="mt-2 text-sm leading-relaxed text-foreground-muted">
                              {service.whoItsFor}
                            </p>
                          </div>
                          <div>
                            <h3 className="text-xs font-medium uppercase tracking-[0.15em] text-foreground-subtle">
                              Why it matters
                            </h3>
                            <p className="mt-2 text-sm leading-relaxed text-foreground-muted">
                              {service.whyItMatters}
                            </p>
                          </div>
                        </div>
                        <div className="space-y-5">
                          <div>
                            <h3 className="text-xs font-medium uppercase tracking-[0.15em] text-foreground-subtle">
                              What you get
                            </h3>
                            <ul className="mt-2 space-y-1.5">
                              {service.outcomes.map((outcome) => (
                                <li
                                  key={outcome}
                                  className="text-sm leading-relaxed text-foreground-muted"
                                >
                                  — {outcome}
                                </li>
                              ))}
                            </ul>
                          </div>
                          <div>
                            <h3 className="text-xs font-medium uppercase tracking-[0.15em] text-foreground-subtle">
                              Includes
                            </h3>
                            <ul className="mt-2 flex flex-wrap gap-2">
                              {service.items.map((item) => (
                                <li
                                  key={item}
                                  className="rounded-full border border-white/8 px-3 py-1 text-xs text-foreground-subtle"
                                >
                                  {item}
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
