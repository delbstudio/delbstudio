"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "./SectionHeading";
import { GlassCard } from "@/components/ui/GlassCard";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { fadeUp, viewportOnce } from "@/lib/motion";

export function FounderPreviewSection() {
  return (
    <section className="relative py-28 sm:py-36 bg-background-elevated/40">
      <div className="mx-auto max-w-5xl px-6">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_1.2fr] items-center">
          <SectionHeading
            eyebrow="Founder-Led Studio"
            title="Direct accountability, zero translation loss."
          />
          
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            variants={fadeUp}
            className="space-y-6"
          >
            <GlassCard tilt={false} className="border-white/8 hover:border-white/12">
              <blockquote className="space-y-4">
                <p className="font-display text-lg leading-relaxed text-foreground sm:text-xl italic">
                  "Too many projects fail not because the ideas are bad, but because they are handed off to people who never speak to one another. At DELB, you work directly with the founder — ensuring absolute focus and speed."
                </p>
                <footer className="flex flex-col pt-4 border-t border-white/5">
                  <cite className="font-sans text-sm font-semibold text-foreground not-italic">
                    Dharsan Thangarasu
                  </cite>
                  <span className="text-xs text-foreground-subtle">
                    Founder, DELB Studio
                  </span>
                </footer>
              </blockquote>
            </GlassCard>

            <div className="pt-2 flex justify-start">
              <MagneticButton href="/about" variant="ghost">
                Learn more about our studio
                <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
              </MagneticButton>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
