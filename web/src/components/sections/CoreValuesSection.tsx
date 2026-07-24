"use client";

import { motion } from "framer-motion";
import { Compass as CompassIcon, Handshake, Hammer, Zap } from "lucide-react";
import { SectionHeading } from "./SectionHeading";
import { fadeUp, staggerContainer, viewportOnce } from "@/lib/motion";

const values = [
  {
    icon: Hammer,
    title: "Craftsmanship",
    description:
      "Details most people won't consciously notice — spacing, timing, copy — are exactly what separate work that feels premium from work that just looks fine.",
  },
  {
    icon: Handshake,
    title: "Honesty",
    description:
      "We'd rather tell you a deadline is unrealistic than say yes and miss it. Same with scope, budget, and what will and won't move the needle.",
  },
  {
    icon: Zap,
    title: "Momentum",
    description:
      "Projects lose energy when they stall. We keep things moving with short feedback loops instead of long silences between milestones.",
  },
  {
    icon: CompassIcon,
    title: "Ownership",
    description:
      "If something's wrong with the work, it's on us to fix it — not on you to notice and ask.",
  },
];

export function CoreValuesSection() {
  return (
    <section className="relative py-28 sm:py-36">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Core Values"
          title="What we hold ourselves to."
        />

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={staggerContainer(0.1, 0.1)}
          className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2"
        >
          {values.map((value) => (
            <motion.div
              key={value.title}
              variants={fadeUp}
              className="glass flex items-start gap-5 rounded-2xl p-6"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5">
                <value.icon size={20} className="text-accent-cyan" />
              </div>
              <div>
                <h3 className="font-display text-lg font-medium">
                  {value.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-foreground-muted">
                  {value.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
