"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, ArrowRight } from "lucide-react";
import { SectionHeading } from "./SectionHeading";
import { faqItems } from "@/data/faq";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { EASE_OUT_EXPO, fadeUp, staggerContainer, viewportOnce } from "@/lib/motion";

export function FaqPreviewSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  
  // Showcase only top 3 FAQs on home page
  const previewFaqs = faqItems.slice(0, 3);

  return (
    <section className="relative py-28 sm:py-36 bg-background-elevated/20">
      <div className="mx-auto max-w-3xl px-6">
        <SectionHeading
          eyebrow="FAQ Preview"
          title="Frequently asked questions."
          description="Clear answers to common questions about scoping, engineering execution, and working with us."
        />

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={staggerContainer(0.08, 0.1)}
          className="mt-12 divide-y divide-white/8 border-t border-b border-white/8"
        >
          {previewFaqs.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <motion.div key={item.question} variants={fadeUp}>
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 py-6 text-left"
                >
                  <span className="font-display text-base font-medium sm:text-lg text-foreground">
                    {item.question}
                  </span>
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
                      transition={{ duration: 0.35, ease: EASE_OUT_EXPO }}
                      className="overflow-hidden"
                    >
                      <p className="pb-6 text-sm leading-relaxed text-foreground-muted">
                        {item.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </motion.div>

        <div className="mt-12 flex justify-center">
          <MagneticButton href="/contact" variant="ghost">
            See all questions
            <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
          </MagneticButton>
        </div>
      </div>
    </section>
  );
}
