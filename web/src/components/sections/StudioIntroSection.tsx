"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { fadeUp, viewportOnce } from "@/lib/motion";

export function StudioIntroSection() {
  return (
    <section className="relative py-28 sm:py-36">
      <div className="mx-auto max-w-3xl px-6 text-center">
        <motion.p
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={fadeUp}
          className="text-2xl leading-relaxed text-foreground sm:text-3xl"
        >
          DELB Studio is a small, founder-led team handling design,
          development, and marketing under one roof — so the people
          building your brand and the people building your product are
          having the same conversation.
        </motion.p>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={fadeUp}
          transition={{ delay: 0.15 }}
          className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-3"
        >
          <Link
            href="/about"
            className="group inline-flex items-center gap-1.5 text-sm font-medium text-foreground-muted transition-colors hover:text-foreground"
          >
            More about the studio
            <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
          </Link>
          <Link
            href="/process"
            className="group inline-flex items-center gap-1.5 text-sm font-medium text-foreground-muted transition-colors hover:text-foreground"
          >
            How we work
            <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
