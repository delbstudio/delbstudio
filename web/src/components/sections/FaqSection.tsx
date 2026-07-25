"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";
import { SectionHeading } from "./SectionHeading";
import { faqItems } from "@/data/faq";
import { viewportOnce } from "@/lib/motion";

const customEasing = [0.32, 0.72, 0, 1];

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="relative py-32 md:py-48">
      <div className="mx-auto max-w-[1400px] px-6">
        <SectionHeading
          eyebrow="FAQs"
          title="Answers before you ask."
          align="center"
          className="mx-auto"
        />

        <div className="mt-20 flex flex-col gap-4 max-w-4xl mx-auto">
          {faqItems.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <motion.div
                key={item.question}
                initial={{ opacity: 0, y: 30, filter: "blur(12px)" }}
                whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                viewport={viewportOnce}
                transition={{ duration: 0.8, delay: 0.05 * index, ease: customEasing }}
                className="rounded-[2rem] bg-white/[0.03] p-1.5 ring-1 ring-white/10"
              >
                <div className="flex flex-col rounded-[calc(2rem-0.375rem)] bg-black/40 shadow-[inset_0_1px_1px_rgba(255,255,255,0.15)] backdrop-blur-2xl overflow-hidden transition-colors hover:bg-white/[0.02]">
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-6 p-6 sm:p-8 text-left"
                  >
                    <span className="font-display text-xl font-medium tracking-tight sm:text-2xl">
                      {item.question}
                    </span>
                    <motion.span
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      transition={{ duration: 0.5, ease: customEasing }}
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/5 shadow-[inset_0_1px_1px_rgba(255,255,255,0.05)]"
                    >
                      <Plus size={20} />
                    </motion.span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.5, ease: customEasing }}
                      >
                        <p className="px-6 pb-8 sm:px-8 pt-0 text-base leading-relaxed text-foreground-muted">
                          {item.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
