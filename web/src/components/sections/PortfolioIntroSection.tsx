"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SectionHeading } from "./SectionHeading";
import { GlassCard } from "@/components/ui/GlassCard";
import { fadeUp } from "@/lib/motion";
import { serviceCategories } from "@/data/services";
import { cn } from "@/lib/cn";

// Filter tabs are wired to categories now (one placeholder card each) so the
// same interaction scales cleanly once real, multi-item case studies replace
// these placeholders — no rebuild needed later.
const filters = ["All", ...serviceCategories.map((s) => s.title)];

export function PortfolioIntroSection() {
  const [activeFilter, setActiveFilter] = useState("All");

  const visibleServices =
    activeFilter === "All"
      ? serviceCategories
      : serviceCategories.filter((s) => s.title === activeFilter);

  return (
    <section className="relative py-28 sm:py-36">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Work"
          title="Case studies are on their way."
          description="DELB Studio is early — we'd rather show you real, finished work than dress up placeholder case studies to look like something they're not. Here's what a project with us actually involves by category in the meantime."
          headingLevel="h1"
        />

        <div role="tablist" className="mt-10 flex flex-wrap gap-2">
          {filters.map((filter) => (
            <button
              key={filter}
              type="button"
              role="tab"
              aria-selected={activeFilter === filter}
              onClick={() => setActiveFilter(filter)}
              className={cn(
                "rounded-full border px-4 py-2 text-xs font-medium transition-colors sm:text-sm",
                activeFilter === filter
                  ? "border-white/20 bg-white text-black"
                  : "border-white/10 text-foreground-muted hover:border-white/20 hover:text-foreground",
              )}
            >
              {filter}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeFilter}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, transition: { staggerChildren: 0.08 } }}
            exit={{ opacity: 0, transition: { duration: 0.15 } }}
            className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
          >
            {visibleServices.map((service) => (
              <motion.div key={service.slug} variants={fadeUp}>
                <GlassCard tilt={false} className="flex h-full flex-col">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5">
                    <service.icon size={20} className="text-accent-blue" />
                  </div>
                  <h2 className="mt-6 font-display text-lg font-medium">
                    {service.title}
                  </h2>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-foreground-muted">
                    {service.description}
                  </p>
                  <span className="mt-6 inline-flex w-fit rounded-full border border-white/8 px-3 py-1 text-xs text-foreground-subtle">
                    Case studies coming soon
                  </span>
                </GlassCard>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        <p className="mt-14 max-w-2xl text-sm leading-relaxed text-foreground-subtle">
          Want to see work in progress or talk through a specific project?
          Reach out directly — we&apos;re happy to walk through examples
          that aren&apos;t ready to publish yet.
        </p>
      </div>
    </section>
  );
}
