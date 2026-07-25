"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "./SectionHeading";
import { viewportOnce } from "@/lib/motion";

const customEasing = [0.32, 0.72, 0, 1];

export function IntroSection() {
  return (
    <section className="relative py-32 md:py-48">
      <div className="mx-auto max-w-[1400px] px-6">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-[1fr_1fr]">
          <SectionHeading
            eyebrow="Who We Are"
            title="A small studio that does the whole job."
            headingLevel="h1"
            className="lg:sticky lg:top-32 lg:self-start"
          />
          <motion.div
            initial={{ opacity: 0, y: 60, filter: "blur(12px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={viewportOnce}
            transition={{ duration: 1, ease: customEasing }}
            className="space-y-8"
          >
            <p className="font-display text-2xl leading-[1.3] text-foreground sm:text-3xl lg:text-4xl">
              DELB Studio is a creative technology studio founded by Dharsan
              Thangarasu. We design brands, build websites and software, and
              handle the marketing that gets them in front of people —
              usually all for the same client, at the same time.
            </p>
            <p className="text-lg leading-relaxed text-foreground-muted sm:text-xl">
              Most businesses end up juggling a designer, a developer, and a
              marketer who've never spoken to each other. We built DELB
              so that doesn't have to happen — one team that
              understands the whole picture, from the first sketch to the
              product people actually use.
            </p>
            
            {/* Double-Bezel Architecture */}
            <div className="grid grid-cols-1 gap-4 pt-8 sm:grid-cols-3">
              {["Design", "Engineering", "Marketing"].map((pillar, i) => (
                <motion.div
                  key={pillar}
                  initial={{ opacity: 0, y: 30, filter: "blur(8px)" }}
                  whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  viewport={viewportOnce}
                  transition={{ duration: 0.8, delay: 0.1 * i, ease: customEasing }}
                  className="rounded-[2rem] bg-white/[0.03] p-2 ring-1 ring-white/10"
                >
                  <div className="flex h-full min-h-[100px] flex-col items-center justify-center rounded-[calc(2rem-0.5rem)] bg-black/40 shadow-[inset_0_1px_1px_rgba(255,255,255,0.15)] backdrop-blur-2xl">
                    <span className="text-sm font-medium tracking-wide text-foreground-muted">
                      {pillar}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
