"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "./SectionHeading";
import { processSteps } from "@/data/process";
import { fadeUp, staggerContainer, viewportOnce } from "@/lib/motion";

export function ProcessDetailSection() {
  return (
    <section className="relative py-28 sm:py-36">
      <div className="mx-auto max-w-5xl px-6">
        <SectionHeading
          eyebrow="How We Work"
          title="Nine steps, no surprises."
          description="Every project moves through the same process — not because it's rigid, but because it's how we make sure nothing gets missed."
          headingLevel="h1"
        />

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={staggerContainer(0.08, 0.15)}
          className="relative mt-16"
        >
          <div
            aria-hidden
            className="absolute left-[27px] top-2 bottom-2 hidden w-px bg-gradient-to-b from-white/15 via-white/15 to-transparent sm:block"
          />

          <div className="flex flex-col gap-10 sm:gap-12">
            {processSteps.map((step) => (
              <motion.div
                key={step.index}
                variants={fadeUp}
                className="relative flex flex-col gap-2 sm:flex-row sm:items-start sm:gap-8"
              >
                <div className="glass relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-full font-display text-lg font-medium">
                  {step.index}
                </div>
                <div className="pt-1">
                  <h2 className="font-display text-xl font-medium">
                    {step.title}
                  </h2>
                  <p className="mt-2 max-w-xl text-sm leading-relaxed text-foreground-muted">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
