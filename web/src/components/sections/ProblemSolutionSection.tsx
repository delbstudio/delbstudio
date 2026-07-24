"use client";

import { motion } from "framer-motion";
import { X, Check } from "lucide-react";
import { SectionHeading } from "./SectionHeading";
import { GlassCard } from "@/components/ui/GlassCard";
import { fadeUp, staggerContainer, viewportOnce } from "@/lib/motion";

const problems = [
  "A fragmented pipeline of design, development, and marketing vendors.",
  "Templates and off-the-shelf themes that make you look like competitors.",
  "Slow load times, poor mobile UX, and broken layouts.",
  "Confusing pricing, hidden milestones, and relay-only account managers.",
];

const solutions = [
  "One accountable studio handling the entire journey from design to launch.",
  "Bespoke designs built from scratch tailored exactly to your brand voice.",
  "Performant Next.js code optimized for speed and search visibility.",
  "Fixed, transparent pricing with direct communication with developers.",
];

export function ProblemSolutionSection() {
  return (
    <section className="relative py-28 sm:py-36">
      <div className="mx-auto max-w-5xl px-6">
        <SectionHeading
          eyebrow="The Problem & The Solution"
          title="Most digital products fail at the handoff."
          description="Stitching together multiple agencies or freelancers creates communication gaps, compromises code quality, and dilutes your brand vision. Here is how we do things differently."
        />

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={staggerContainer(0.12, 0.1)}
          className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-2"
        >
          {/* Problem Card */}
          <motion.div variants={fadeUp}>
            <GlassCard tilt={false} className="flex h-full flex-col border-red-500/20 bg-red-950/5 hover:border-red-500/30">
              <h3 className="font-display text-xl font-medium text-red-400">
                What holds good brands back
              </h3>
              <p className="mt-2 text-xs uppercase tracking-wider text-foreground-subtle">
                The common pitfalls of a disjointed vendor pipeline
              </p>
              
              <ul className="mt-8 space-y-4">
                {problems.map((prob) => (
                  <li key={prob} className="flex items-start gap-3">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-red-500/10 text-red-400">
                      <X size={12} />
                    </span>
                    <span className="text-sm leading-relaxed text-foreground-muted">
                      {prob}
                    </span>
                  </li>
                ))}
              </ul>
            </GlassCard>
          </motion.div>

          {/* Solution Card */}
          <motion.div variants={fadeUp}>
            <GlassCard tilt={false} className="flex h-full flex-col border-accent-cyan/20 bg-cyan-950/5 hover:border-accent-cyan/40">
              <h3 className="font-display text-xl font-medium text-accent-cyan">
                What DELB builds instead
              </h3>
              <p className="mt-2 text-xs uppercase tracking-wider text-foreground-subtle">
                How we deliver premium creative engineering
              </p>
              
              <ul className="mt-8 space-y-4">
                {solutions.map((sol) => (
                  <li key={sol} className="flex items-start gap-3">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent-cyan/10 text-accent-cyan">
                      <Check size={12} />
                    </span>
                    <span className="text-sm leading-relaxed text-foreground-muted">
                      {sol}
                    </span>
                  </li>
                ))}
              </ul>
            </GlassCard>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
