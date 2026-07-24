"use client";

import { motion } from "framer-motion";
import { Compass, Target } from "lucide-react";
import { fadeUp, staggerContainer, viewportOnce } from "@/lib/motion";

const blocks = [
  {
    icon: Target,
    label: "Our Mission",
    text: "To give businesses a single, senior team that can design a brand, build the product behind it, and market it well — so founders stop stitching together freelancers and agencies that never quite talk to each other.",
  },
  {
    icon: Compass,
    label: "Our Vision",
    text: "To become the studio ambitious companies call first — not because we're the biggest, but because our name on a project means it was done properly, from the first sketch to the thing people actually use.",
  },
];

export function MissionVisionSection() {
  return (
    <section className="relative py-28 sm:py-36">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={staggerContainer(0.15, 0.1)}
          className="grid grid-cols-1 gap-5 md:grid-cols-2"
        >
          {blocks.map((block) => (
            <motion.div
              key={block.label}
              variants={fadeUp}
              className="glass rounded-2xl p-8 md:p-10"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5">
                <block.icon size={20} className="text-accent-blue" />
              </div>
              <h2 className="mt-6 font-display text-2xl font-medium">
                {block.label}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-foreground-muted">
                {block.text}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
