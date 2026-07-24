"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "./SectionHeading";
import { fadeUp, viewportOnce } from "@/lib/motion";

export function IntroSection() {
  return (
    <section className="relative py-28 sm:py-36">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-[0.9fr_1.1fr]">
          <SectionHeading
            eyebrow="Who We Are"
            title="A small studio that does the whole job."
            headingLevel="h1"
          />
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            variants={fadeUp}
            className="space-y-6"
          >
            <p className="text-xl leading-relaxed text-foreground sm:text-2xl">
              DELB Studio is a creative technology studio founded by Dharsan
              Thangarasu. We design brands, build websites and software, and
              handle the marketing that gets them in front of people —
              usually all for the same client, at the same time.
            </p>
            <p className="text-base leading-relaxed text-foreground-muted">
              Most businesses end up juggling a designer, a developer, and a
              marketer who&apos;ve never spoken to each other. We built DELB
              so that doesn&apos;t have to happen — one team that
              understands the whole picture, from the first sketch to the
              product people actually use.
            </p>
            <div className="grid grid-cols-2 gap-6 pt-4 sm:grid-cols-3">
              {["Design", "Engineering", "Marketing"].map((pillar) => (
                <div
                  key={pillar}
                  className="glass rounded-xl px-4 py-3 text-center text-sm font-medium text-foreground-muted"
                >
                  {pillar}
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
