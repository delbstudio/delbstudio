"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { SectionHeading } from "./SectionHeading";
import { viewportOnce } from "@/lib/motion";

const customEasing = [0.32, 0.72, 0, 1];

const principles = [
  "We say no to work we know we can't do well, instead of taking it and figuring it out later.",
  "You talk to the person doing the work, not a middleman relaying updates.",
  "We show progress early and often — not just a reveal at the end.",
  "Scope and pricing are agreed in writing before work starts, so there are no mid-project surprises.",
  "If a decision affects timeline or budget, we flag it the moment we know, not after the fact.",
];

export function WorkingPrinciplesSection() {
  return (
    <section className="relative py-32 md:py-48">
      <div className="mx-auto max-w-[1400px] px-6">
        <SectionHeading
          eyebrow="How We Operate"
          title="Working principles, not a mission statement."
          description="Values are easy to write on a page. These are the specific rules we actually follow on every project."
        />

        <div className="mt-20 flex flex-col gap-6">
          {principles.map((principle, i) => (
            <motion.div
              key={principle}
              initial={{ opacity: 0, x: -30, filter: "blur(12px)" }}
              whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
              viewport={viewportOnce}
              transition={{ duration: 0.8, delay: 0.1 * i, ease: customEasing }}
              className="rounded-[2rem] bg-white/[0.03] p-1.5 ring-1 ring-white/10 w-full max-w-4xl"
            >
              <div className="flex items-center gap-6 rounded-[calc(2rem-0.375rem)] bg-black/40 px-8 py-6 shadow-[inset_0_1px_1px_rgba(255,255,255,0.15)] backdrop-blur-2xl">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white/5 shadow-[inset_0_1px_1px_rgba(255,255,255,0.05)] border border-white/10">
                  <Check size={18} className="text-accent-blue" />
                </span>
                <span className="text-lg leading-relaxed text-foreground-muted sm:text-xl font-medium tracking-wide">
                  {principle}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
