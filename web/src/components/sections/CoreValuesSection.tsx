"use client";

import { motion } from "framer-motion";
import { Compass as CompassIcon, Handshake, Hammer, Zap } from "lucide-react";
import { SectionHeading } from "./SectionHeading";
import { viewportOnce } from "@/lib/motion";

const customEasing = [0.32, 0.72, 0, 1];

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
    <section className="relative py-32 md:py-48">
      <div className="mx-auto max-w-[1400px] px-6">
        <SectionHeading
          eyebrow="Core Values"
          title="What we hold ourselves to."
        />

        <div className="mt-20 grid grid-cols-1 gap-6 sm:grid-cols-2">
          {values.map((value, i) => (
            <motion.div
              key={value.title}
              initial={{ opacity: 0, y: 40, filter: "blur(12px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              viewport={viewportOnce}
              transition={{ duration: 1, delay: 0.1 * i, ease: customEasing }}
              className="rounded-[2rem] bg-white/[0.03] p-2 ring-1 ring-white/10"
            >
              <div className="flex h-full flex-col sm:flex-row items-start gap-6 rounded-[calc(2rem-0.5rem)] bg-black/40 p-8 shadow-[inset_0_1px_1px_rgba(255,255,255,0.15)] backdrop-blur-2xl">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-white/5 shadow-[inset_0_1px_1px_rgba(255,255,255,0.05)]">
                  <value.icon size={24} strokeWidth={1.5} className="text-accent-cyan" />
                </div>
                <div>
                  <h3 className="font-display text-2xl font-medium tracking-tight">
                    {value.title}
                  </h3>
                  <p className="mt-3 text-base leading-relaxed text-foreground-muted">
                    {value.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
