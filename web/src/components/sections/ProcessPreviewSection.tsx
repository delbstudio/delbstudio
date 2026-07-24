"use client";

import { motion } from "framer-motion";
import { ArrowRight, Compass, Palette, Code2, Rocket } from "lucide-react";
import { SectionHeading } from "./SectionHeading";
import { GlassCard } from "@/components/ui/GlassCard";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { fadeUp, staggerContainer, viewportOnce } from "@/lib/motion";

const previewSteps = [
  {
    index: "01",
    icon: Compass,
    title: "Discovery & Planning",
    description: "We define project scope, user flows, and sitemaps through conversations before sketching a single layout.",
    focus: "Sitemap & Strategy",
  },
  {
    index: "02",
    icon: Palette,
    title: "Design & Prototyping",
    description: "We design high-fidelity visual interfaces and interactive layouts, reviewing them with you at every stage.",
    focus: "UX & Style System",
  },
  {
    index: "03",
    icon: Code2,
    title: "Engineering & Build",
    description: "Engineers translate the approved designs into fast, responsive Next.js/React web platforms and clean codebases.",
    focus: "Next.js & Clean Code",
  },
  {
    index: "04",
    icon: Rocket,
    title: "Launch & Support",
    description: "We verify SEO indexing, deploy to production, and provide 30 days of technical support post-launch.",
    focus: "Deploy & Indexing",
  },
];

export function ProcessPreviewSection() {
  return (
    <section className="relative py-28 sm:py-36 bg-background-elevated/40">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Our Process"
          title="Four phases. Zero surprises."
          description="You will know exactly where your project stands at every milestone. We build transparently so the end result matches your vision perfectly."
        />

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={staggerContainer(0.08, 0.1)}
          className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4"
        >
          {previewSteps.map((step) => (
            <motion.div key={step.index} variants={fadeUp}>
              <GlassCard tilt={false} className="flex h-full flex-col justify-between p-6 hover:border-white/15">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="font-display text-3xl font-light text-accent-cyan/80">
                      {step.index}
                    </span>
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/8 bg-white/5">
                      <step.icon size={16} className="text-accent-cyan" />
                    </div>
                  </div>
                  <h3 className="font-display text-base font-semibold text-foreground">
                    {step.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-foreground-muted">
                    {step.description}
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-white/5">
                  <span className="text-[10px] uppercase tracking-wider text-foreground-subtle font-medium">
                    {step.focus}
                  </span>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </motion.div>

        <div className="mt-14 flex justify-center">
          <MagneticButton href="/process" variant="ghost">
            See our detailed 9-step workflow
            <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
          </MagneticButton>
        </div>
      </div>
    </section>
  );
}
