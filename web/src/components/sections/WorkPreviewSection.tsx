"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "./SectionHeading";
import { GlassCard } from "@/components/ui/GlassCard";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { serviceCategories } from "@/data/services";
import { fadeUp, staggerContainer, viewportOnce } from "@/lib/motion";

export function WorkPreviewSection() {
  // Grab 3 key services to preview on the home page
  const previewServices = serviceCategories.filter((s) =>
    ["design", "web-development", "software"].includes(s.slug)
  );

  return (
    <section className="relative py-28 sm:py-36">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Selected Work"
          title="Case studies are on their way."
          description="DELB Studio is early-stage — we choose complete honesty over fabricating placeholder projects. Here is a preview of the type of custom work we deliver across our core disciplines."
        />

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={staggerContainer(0.08, 0.1)}
          className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {previewServices.map((service) => (
            <motion.div key={service.slug} variants={fadeUp}>
              <GlassCard tilt={false} className="flex h-full flex-col justify-between">
                <div>
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5">
                    <service.icon size={20} className="text-accent-cyan" />
                  </div>
                  <h3 className="mt-6 font-display text-lg font-medium text-foreground">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-foreground-muted">
                    {service.description}
                  </p>
                </div>
                <div className="mt-8">
                  <span className="inline-flex rounded-full border border-white/8 px-3 py-1 text-xs text-foreground-subtle">
                    Case studies coming soon
                  </span>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </motion.div>

        <div className="mt-14 flex flex-col items-center justify-center gap-4 text-center">
          <p className="text-sm text-foreground-subtle max-w-xl">
            Want to see our active projects or talk through a custom proposal? Reach out and we can walk you through some live builds.
          </p>
          <MagneticButton href="/portfolio" variant="ghost">
            View our work directory
            <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
          </MagneticButton>
        </div>
      </div>
    </section>
  );
}
