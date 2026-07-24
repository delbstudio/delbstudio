"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "./SectionHeading";
import { fadeUp, staggerContainer, viewportOnce } from "@/lib/motion";

const steps = [
  {
    index: "01",
    title: "You send a brief",
    description:
      "A few lines about the project — what it is, roughly when you need it, and any budget range you're working with.",
  },
  {
    index: "02",
    title: "We reply within a business day",
    description:
      "With questions if we need more context, or straight into scheduling a call if we have enough to go on.",
  },
  {
    index: "03",
    title: "A short scoping call",
    description:
      "20–30 minutes to understand the project properly before we put together anything in writing.",
  },
  {
    index: "04",
    title: "A simple proposal",
    description:
      "Scope, timeline, and pricing in plain language — no jargon, no pressure to decide on the call.",
  },
];

export function ContactExpectationsSection() {
  return (
    <section className="relative py-28 sm:py-36">
      <div className="mx-auto max-w-5xl px-6">
        <SectionHeading
          eyebrow="What Happens Next"
          title="No mystery between hello and kickoff."
          align="center"
          className="mx-auto"
        />

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={staggerContainer(0.1, 0.1)}
          className="mt-14 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4"
        >
          {steps.map((step) => (
            <motion.div key={step.index} variants={fadeUp}>
              <span className="font-display text-4xl font-medium text-foreground-subtle/30">
                {step.index}
              </span>
              <h2 className="mt-3 font-display text-lg font-medium">
                {step.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-foreground-muted">
                {step.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
