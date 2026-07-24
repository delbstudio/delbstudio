"use client";

import { motion } from "framer-motion";
import { GradientBlob } from "@/components/ui/GradientBlob";
import { fadeUp, viewportOnce } from "@/lib/motion";

export function FutureVisionSection() {
  return (
    <section className="relative overflow-hidden py-28 sm:py-36">
      <GradientBlob className="left-1/2 top-1/2 h-[28rem] w-[28rem] -translate-x-1/2 -translate-y-1/2 opacity-20" />
      <div className="relative mx-auto max-w-3xl px-6 text-center">
        <span className="text-xs font-medium uppercase tracking-[0.2em] text-foreground-subtle">
          Looking Ahead
        </span>
        <motion.p
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={fadeUp}
          className="mt-6 font-display text-2xl leading-relaxed sm:text-3xl"
        >
          We're not trying to become a big agency. We're trying to stay
          small enough that every project still gets senior attention, and
          good enough that the work speaks for itself before we do.
        </motion.p>
        <motion.p
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={fadeUp}
          transition={{ delay: 0.15 }}
          className="mt-6 text-base leading-relaxed text-foreground-muted"
        >
          As DELB grows, it'll be by adding people who raise the bar, not
          by taking on more than we can do properly. That's what &ldquo;the
          next standard&rdquo; means to us — not a bigger studio, a better one.
        </motion.p>
      </div>
    </section>
  );
}
