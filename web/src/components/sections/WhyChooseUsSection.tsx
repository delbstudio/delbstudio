"use client";

import { motion } from "framer-motion";
import { Gauge, ShieldCheck, Sparkles, Users } from "lucide-react";
import { SectionHeading } from "./SectionHeading";
import { viewportOnce } from "@/lib/motion";

const customEasing = [0.32, 0.72, 0, 1];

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
    <section className="relative py-32 md:py-48">
      <div className="mx-auto max-w-[1400px] px-6">
        <SectionHeading
          eyebrow="Why DELB Studio"
          title="What sets our work apart."
        />

        <div className="mt-20 grid grid-cols-1 gap-6 sm:grid-cols-2">
          {reasons.map((reason, i) => (
            <motion.div
              key={reason.title}
              initial={{ opacity: 0, y: 40, filter: "blur(12px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              viewport={viewportOnce}
              transition={{ duration: 1, delay: 0.1 * i, ease: customEasing }}
              className="rounded-[2rem] bg-white/[0.03] p-2 ring-1 ring-white/10"
            >
              <div className="flex h-full flex-col sm:flex-row items-start gap-6 rounded-[calc(2rem-0.5rem)] bg-black/40 p-8 shadow-[inset_0_1px_1px_rgba(255,255,255,0.15)] backdrop-blur-2xl">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-white/5 shadow-[inset_0_1px_1px_rgba(255,255,255,0.05)]">
                  <reason.icon size={24} strokeWidth={1.5} className="text-accent-cyan" />
                </div>
                <div>
                  <h3 className="font-display text-2xl font-medium tracking-tight">
                    {reason.title}
                  </h3>
                  <p className="mt-3 text-base leading-relaxed text-foreground-muted">
                    {reason.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
