"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "./SectionHeading";
import { industries } from "@/data/industries";
import { fadeUp, staggerContainer, viewportOnce } from "@/lib/motion";

export function IndustriesSection() {
  return (
    <section className="relative py-28 sm:py-36">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Where We Work"
          title="Industries we design for."
        />

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={staggerContainer(0.05, 0.1)}
          className="mt-12 flex flex-wrap gap-3"
        >
          {industries.map((industry) => (
            <motion.span
              key={industry}
              variants={fadeUp}
              className="glass rounded-full px-5 py-2.5 text-sm text-foreground-muted transition-colors hover:text-foreground"
            >
              {industry}
            </motion.span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
