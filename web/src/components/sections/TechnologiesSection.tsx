"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "./SectionHeading";
import { technologyGroups } from "@/data/technologies";
import { fadeUp, staggerContainer, viewportOnce } from "@/lib/motion";

export function TechnologiesSection() {
  return (
    <section className="relative py-28 sm:py-36">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Our Toolkit"
          title="Modern technology, chosen deliberately."
          description="We pick tools for reliability and speed, not resume-padding — every stack decision is made per project."
        />

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={staggerContainer(0.1, 0.1)}
          className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {technologyGroups.map((group) => (
            <motion.div
              key={group.title}
              variants={fadeUp}
              className="glass rounded-2xl p-6"
            >
              <h3 className="text-xs font-medium uppercase tracking-[0.15em] text-foreground-subtle">
                {group.title}
              </h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-full border border-white/8 px-3 py-1.5 text-sm text-foreground"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
