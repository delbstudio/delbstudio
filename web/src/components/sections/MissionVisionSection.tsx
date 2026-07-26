"use client";

import { motion } from "framer-motion";
import { Compass, Target } from "lucide-react";
import { viewportOnce } from "@/lib/motion";

const customEasing = [0.32, 0.72, 0, 1];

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
    <section className="relative py-32 md:py-48">
      <div className="mx-auto max-w-[1400px] px-6">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {blocks.map((block, i) => (
            <motion.div
              key={block.label}
              initial={{ opacity: 0, y: 40, filter: "blur(12px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              viewport={viewportOnce}
              transition={{ duration: 1, delay: 0.1 * i, ease: customEasing }}
              className="rounded-[2rem] bg-white/[0.03] p-2 ring-1 ring-white/10"
            >
              <div className="flex h-full flex-col rounded-[calc(2rem-0.5rem)] bg-black/40 p-10 shadow-[inset_0_1px_1px_rgba(255,255,255,0.15)] backdrop-blur-2xl">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-white/5 shadow-[inset_0_1px_1px_rgba(255,255,255,0.05)]">
                  <block.icon size={24} strokeWidth={1.5} className="text-accent-blue" />
                </div>
                <h2 className="mt-8 font-display text-3xl font-medium tracking-tight">
                  {block.label}
                </h2>
                <p className="mt-4 text-lg leading-relaxed text-foreground-muted">
                  {block.text}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
