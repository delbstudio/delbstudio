"use client";

import { motion } from "framer-motion";
import { ArrowRight, Mail } from "lucide-react";
import { RevealText } from "@/components/ui/RevealText";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { GradientBlob } from "@/components/ui/GradientBlob";
import { fadeUp, viewportOnce } from "@/lib/motion";

type CtaSectionProps = {
  headingLevel?: "h1" | "h2";
};

export function CtaSection({ headingLevel = "h2" }: CtaSectionProps) {
  return (
    <section className="relative overflow-hidden py-28 sm:py-36">
      <GradientBlob className="left-1/2 top-1/2 h-[32rem] w-[32rem] -translate-x-1/2 -translate-y-1/2 opacity-30" />
      <div className="glass-strong relative mx-auto max-w-4xl overflow-hidden rounded-3xl px-8 py-16 text-center sm:px-16">
        <RevealText
          as={headingLevel}
          className="justify-center text-display-md font-display font-medium leading-[1.05] tracking-tight"
        >
          Tell us what you&apos;re building.
        </RevealText>
        <motion.p
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={fadeUp}
          className="mx-auto mt-6 max-w-lg text-base leading-relaxed text-foreground-muted"
        >
          A few lines about the project is enough to start — we&apos;ll
          reply within a business day and take it from there.
        </motion.p>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={fadeUp}
          transition={{ delay: 0.15 }}
          className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <MagneticButton href="mailto:hello@delbstudio.com">
            Start a Project
            <ArrowRight size={16} />
          </MagneticButton>
          <MagneticButton href="mailto:hello@delbstudio.com" variant="ghost">
            <Mail size={16} />
            hello@delbstudio.com
          </MagneticButton>
        </motion.div>
      </div>
    </section>
  );
}
