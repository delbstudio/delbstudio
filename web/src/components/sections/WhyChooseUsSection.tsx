"use client";

import { motion } from "framer-motion";
import { Gauge, ShieldCheck, Sparkles, Users } from "lucide-react";
import { SectionHeading } from "./SectionHeading";
import { GlassCard } from "@/components/ui/GlassCard";
import { fadeUp, staggerContainer, viewportOnce } from "@/lib/motion";

const reasons = [
  {
    icon: Sparkles,
    title: "Nothing off the shelf",
    description:
      "Every project starts from your brief, not a template library. If it looks like everyone else's site, we haven't done our job.",
  },
  {
    icon: Users,
    title: "One team, start to finish",
    description:
      "The person who designs your brand is in the same conversation as the person who builds it — nothing gets lost in a handoff.",
  },
  {
    icon: Gauge,
    title: "Built to actually work",
    description:
      "Fast load times and clean code aren't an afterthought — they're part of how we build from the first commit.",
  },
  {
    icon: ShieldCheck,
    title: "You know where things stand",
    description:
      "Clear milestones and direct access to whoever is actually doing the work — no account managers relaying messages.",
  },
];

export function WhyChooseUsSection() {
  return (
    <section className="relative py-28 sm:py-36">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Why DELB Studio"
          title="What sets our work apart."
        />

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={staggerContainer(0.1, 0.1)}
          className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2"
        >
          {reasons.map((reason) => (
            <motion.div key={reason.title} variants={fadeUp}>
              <GlassCard tilt={false} className="flex h-full items-start gap-5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5">
                  <reason.icon size={20} className="text-accent-cyan" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-medium">
                    {reason.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-foreground-muted">
                    {reason.description}
                  </p>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
