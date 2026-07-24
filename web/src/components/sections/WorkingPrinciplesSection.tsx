"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { SectionHeading } from "./SectionHeading";
import { fadeUp, staggerContainer, viewportOnce } from "@/lib/motion";

const principles = [
  "We say no to work we know we can't do well, instead of taking it and figuring it out later.",
  "You talk to the person doing the work, not a middleman relaying updates.",
  "We show progress early and often — not just a reveal at the end.",
  "Scope and pricing are agreed in writing before work starts, so there are no mid-project surprises.",
  "If a decision affects timeline or budget, we flag it the moment we know, not after the fact.",
];

export function WorkingPrinciplesSection() {
  return (
    <section className="relative py-28 sm:py-36">
      <div className="mx-auto max-w-4xl px-6">
        <SectionHeading
          eyebrow="How We Operate"
          title="Working principles, not a mission statement."
          description="Values are easy to write on a page. These are the specific rules we actually follow on every project."
        />

        <motion.ul
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={staggerContainer(0.08, 0.15)}
          className="mt-12 space-y-4"
        >
          {principles.map((principle) => (
            <motion.li
              key={principle}
              variants={fadeUp}
              className="flex items-start gap-4 rounded-xl border border-white/8 px-5 py-4"
            >
              <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/5">
                <Check size={13} className="text-accent-blue" />
              </span>
              <span className="text-sm leading-relaxed text-foreground-muted sm:text-base">
                {principle}
              </span>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
