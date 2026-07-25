"use client";

import { motion } from "framer-motion";
import { RevealText } from "@/components/ui/RevealText";
import { GradientBlob } from "@/components/ui/GradientBlob";
import { viewportOnce } from "@/lib/motion";

const customEasing = [0.32, 0.72, 0, 1];

export function PhilosophySection() {
  return (
    <section className="relative overflow-hidden py-32 md:py-48">
      <GradientBlob className="right-[-10%] top-1/3 h-[600px] w-[600px] opacity-30" />
      <div className="relative mx-auto max-w-[1400px] px-6 text-center">
        <div className="flex justify-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.2em] text-foreground-subtle shadow-[inset_0_1px_1px_rgba(255,255,255,0.05)] backdrop-blur-md">
            Our Philosophy
          </span>
        </div>
        <RevealText
          as="h2"
          className="mt-12 justify-center text-display-xl font-display font-medium leading-[0.95] tracking-tight"
        >
          We don't just build products.
        </RevealText>
        <RevealText
          as="h2"
          delay={0.25}
          className="mt-4 justify-center text-display-xl font-display font-medium leading-[0.95] tracking-tight text-gradient"
        >
          We create new standards.
        </RevealText>
        <motion.p
          initial={{ opacity: 0, y: 40, filter: "blur(12px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={viewportOnce}
          transition={{ duration: 1, delay: 0.5, ease: customEasing }}
          className="mx-auto mt-12 max-w-2xl text-xl leading-relaxed text-foreground-muted sm:text-2xl"
        >
          Through innovation, craftsmanship, and technology — every project
          is an opportunity to raise the bar, not just meet it.
        </motion.p>
      </div>
    </section>
  );
}
