"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { serviceCategories } from "@/data/services";
import { fadeUp, staggerContainer, viewportOnce } from "@/lib/motion";

export function HomeServicesGrid() {
  return (
    <section className="relative py-24 sm:py-32 bg-background border-t border-white/5">
      <div className="mx-auto max-w-[1400px] px-6">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-tight text-white mb-4">
              Core Capabilities.
            </h2>
            <p className="text-lg text-foreground-muted">
              From the first sketch to the final deployed product, we execute every phase of the digital lifecycle in-house.
            </p>
          </div>
          <Link href="/services" className="group flex items-center gap-2 text-sm font-medium uppercase tracking-widest text-accent-cyan hover:text-white transition-colors">
            View All Services
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={staggerContainer(0.1, 0)}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {serviceCategories.map((service, i) => (
            <motion.div key={service.slug} variants={fadeUp} className="group h-full">
              <Link href="/services" className="block h-full p-8 rounded-3xl bg-white/[0.02] border border-white/5 hover:border-white/20 hover:bg-white/[0.04] transition-all duration-300">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/5 text-white/50 group-hover:text-accent-cyan group-hover:bg-accent-cyan/10 transition-colors mb-8">
                  <service.icon size={24} strokeWidth={1.5} />
                </div>
                <h3 className="font-display text-xl font-medium text-white mb-3">
                  {service.title}
                </h3>
                <p className="text-sm leading-relaxed text-foreground-muted mb-8">
                  {service.description}
                </p>
                <div className="mt-auto flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-white/50 group-hover:text-white transition-colors">
                  Learn more <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
