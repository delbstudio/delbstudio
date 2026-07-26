"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "./SectionHeading";
import { industries } from "@/data/industries";
import { viewportOnce } from "@/lib/motion";

const customEasing = [0.32, 0.72, 0, 1];

export function IndustriesSection() {
  return (
    <section className="relative py-32 md:py-48">
      <div className="mx-auto max-w-[1400px] px-6">
        <SectionHeading
          eyebrow="Where We Work"
          title="Industries we design for."
        />

        <div className="mt-16 flex flex-wrap gap-4">
          {industries.map((industry, i) => (
            <motion.div
              key={industry}
              initial={{ opacity: 0, scale: 0.9, filter: "blur(8px)" }}
              whileInView={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
              viewport={viewportOnce}
              transition={{ duration: 0.6, delay: 0.05 * i, ease: customEasing }}
              className="group cursor-default rounded-full bg-white/[0.03] p-1 ring-1 ring-white/10 transition-transform active:scale-[0.98]"
            >
              <div className="flex items-center justify-center rounded-full bg-black/40 px-6 py-2 shadow-[inset_0_1px_1px_rgba(255,255,255,0.15)] backdrop-blur-2xl transition-colors group-hover:bg-white/[0.08]">
                <span className="text-sm font-medium tracking-wide text-foreground-muted transition-colors group-hover:text-foreground">
                  {industry}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
