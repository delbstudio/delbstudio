"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "./SectionHeading";
import { fadeUp, viewportOnce } from "@/lib/motion";

export function FounderSection() {
  return (
    <section className="relative py-28 sm:py-36">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-[0.9fr_1.1fr]">
          <SectionHeading eyebrow="Founder" title="Why DELB exists." />
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            variants={fadeUp}
            className="space-y-6"
          >
            <p className="text-xl leading-relaxed text-foreground sm:text-2xl">
              &ldquo;I got tired of watching good businesses ship mediocre
              work because their designer, developer, and marketer were
              never in the same room. DELB is the fix — one team that owns
              the whole thing.&rdquo;
            </p>
            <p className="text-base leading-relaxed text-foreground-muted">
              DELB Studio was founded by Dharsan Thangarasu, a creative engineer with a background spanning custom software development, UI/UX engineering, and technical branding. Having seen firsthand how critical product decisions get lost in translation between design agencies and remote development vendors, Dharsan established DELB to offer clients a single point of technical and visual accountability.
            </p>
            <p className="text-base leading-relaxed text-foreground-muted">
              We purposefully limit our capacity to one or two active client engagements at any given time. This constraint guarantees that the founder is directly writing code, reviewing designs, and designing architectures for your project — providing the focus, speed, and precision that large agencies and fractured teams simply cannot replicate.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
