"use client";

import { motion } from "framer-motion";
import { X, Check } from "lucide-react";
import { fadeUp, viewportOnce } from "@/lib/motion";

const problems = [
  "Fragmented pipeline of designers and developers.",
  "Generic templates that look exactly like your competitors.",
  "Slow load times that kill your conversion rates.",
  "Confusing pricing models with hidden fees.",
];

const solutions = [
  "One accountable team handling the entire lifecycle.",
  "Bespoke engineered designs tailored to your brand.",
  "Performant, modern code optimized for speed.",
  "Fixed, transparent pricing. No surprises.",
];

export function HomeValueProp() {
  return (
    <section className="relative py-24 sm:py-32 bg-background">
      <div className="mx-auto max-w-[1200px] px-6">
        
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight text-white mb-6">
            Most digital products fail at the handoff.
          </h2>
          <p className="text-lg text-foreground-muted">
            Stitching together multiple agencies or freelancers creates communication gaps, compromises code quality, and dilutes your brand vision. Here is how we do things differently.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-16">
          
          {/* Problem Column */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            variants={fadeUp}
            className="flex flex-col gap-6 p-8 rounded-3xl bg-white/[0.02] border border-white/5"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="flex items-center justify-center w-8 h-8 rounded-full bg-red-500/10 text-red-400">
                <X size={16} strokeWidth={2} />
              </div>
              <h3 className="font-display text-xl text-white">The Industry Standard</h3>
            </div>
            <ul className="space-y-5">
              {problems.map((prob, i) => (
                <li key={i} className="flex items-start gap-4 text-foreground-muted">
                  <span className="text-red-500/50 mt-1">-</span>
                  <span className="text-base leading-relaxed">{prob}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Solution Column */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            variants={fadeUp}
            transition={{ delay: 0.1 }}
            className="flex flex-col gap-6 p-8 rounded-3xl bg-accent-cyan/[0.03] border border-accent-cyan/20 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-accent-cyan/5 rounded-full blur-[80px] pointer-events-none" />
            
            <div className="flex items-center gap-3 mb-4 relative z-10">
              <div className="flex items-center justify-center w-8 h-8 rounded-full bg-accent-cyan/10 text-accent-cyan">
                <Check size={16} strokeWidth={2.5} />
              </div>
              <h3 className="font-display text-xl text-white">The DELB Standard</h3>
            </div>
            <ul className="space-y-5 relative z-10">
              {solutions.map((sol, i) => (
                <li key={i} className="flex items-start gap-4 text-white/90">
                  <Check size={18} className="text-accent-cyan shrink-0 mt-1 opacity-70" />
                  <span className="text-base leading-relaxed">{sol}</span>
                </li>
              ))}
            </ul>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
