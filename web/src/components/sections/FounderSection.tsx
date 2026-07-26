"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "./SectionHeading";
import { viewportOnce } from "@/lib/motion";

const customEasing = [0.32, 0.72, 0, 1];

export function FounderSection() {
  return (
    <section className="relative py-32 md:py-48">
      <div className="absolute inset-0 z-0 bg-[url('/noise.png')] opacity-[0.03] pointer-events-none mix-blend-overlay" />
      <div className="mx-auto max-w-[1400px] px-6 relative z-10">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-[1fr_1fr]">
          <SectionHeading eyebrow="Founder" title="Why DELB exists." className="lg:sticky lg:top-32 lg:self-start" />
          <motion.div
            initial={{ opacity: 0, y: 60, filter: "blur(12px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={viewportOnce}
            transition={{ duration: 1, ease: customEasing }}
            className="space-y-8"
          >
            <p className="font-display text-2xl leading-[1.3] text-foreground sm:text-3xl lg:text-4xl text-gradient">
              "I got tired of watching good businesses ship mediocre
              work because their designer, developer, and marketer were
              never in the same room. DELB is the fix — one team that owns
              the whole thing."
            </p>
            <p className="text-lg leading-relaxed text-foreground-muted sm:text-xl">
              DELB Studio was founded by Dharsan Thangarasu, a creative engineer with a background spanning custom software development, UI/UX engineering, and technical branding. Having seen firsthand how critical product decisions get lost in translation between design agencies and remote development vendors, Dharsan established DELB to offer clients a single point of technical and visual accountability.
            </p>
            <p className="text-lg leading-relaxed text-foreground-muted sm:text-xl">
              We purposefully limit our capacity to one or two active client engagements at any given time. This constraint guarantees that the founder is directly writing code, reviewing designs, and designing architectures for your project — providing the focus, speed, and precision that large agencies and fractured teams simply cannot replicate.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
