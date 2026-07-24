"use client";

import { motion } from "framer-motion";
import { RevealText } from "@/components/ui/RevealText";
import { GradientBlob } from "@/components/ui/GradientBlob";
import { fadeUp, viewportOnce } from "@/lib/motion";

export function PhilosophySection() {
  return (
    <section className="relative overflow-hidden py-28 sm:py-36">
      <GradientBlob className="right-[-10%] top-1/3 h-96 w-96 opacity-25" />
      <div className="relative mx-auto max-w-4xl px-6 text-center">
        <span className="text-xs font-medium uppercase tracking-[0.2em] text-foreground-subtle">
          Our Philosophy
        </span>
        <RevealText
          as="h2"
          className="mt-6 justify-center text-display-lg font-display font-medium leading-[1.05] tracking-tight"
        >
          We don&apos;t just build products.
        </RevealText>
        <RevealText
          as="h2"
          delay={0.25}
          className="mt-2 justify-center text-display-lg font-display font-medium leading-[1.05] tracking-tight text-gradient"
        >
          We create new standards.
        </RevealText>
        <motion.p
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={fadeUp}
          className="mx-auto mt-8 max-w-xl text-base leading-relaxed text-foreground-muted"
        >
          Through innovation, craftsmanship, and technology — every project
          is an opportunity to raise the bar, not just meet it.
        </motion.p>
      </div>
    </section>
  );
}
