"use client";

import { motion } from "framer-motion";
import { ArrowRight, Lock } from "lucide-react";
import Link from "next/link";
import { fadeUp, staggerContainer, viewportOnce } from "@/lib/motion";

const mockProjects = [
  { title: "Fintech Dashboard UI", category: "Product Design", status: "In Development" },
  { title: "E-Commerce Replatform", category: "Web Development", status: "Under NDA" },
  { title: "Brand Identity System", category: "Creative Direction", status: "Synthesizing" },
];

export function HomeProofTeaser() {
  return (
    <section className="relative py-24 sm:py-32 bg-[#0A0A0A] border-t border-white/5">
      <div className="mx-auto max-w-[1400px] px-6">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-tight text-white mb-4">
            Selected Works.
          </h2>
          <p className="text-lg text-foreground-muted">
            We prioritize active client work over polishing our own portfolio. Case studies are currently being synthesized. Here is a preview of recent engagements.
          </p>
        </div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={staggerContainer(0.1, 0)}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {mockProjects.map((project, i) => (
            <motion.div key={i} variants={fadeUp} className="group relative">
              <div className="aspect-[4/3] rounded-3xl bg-white/[0.02] border border-white/5 overflow-hidden flex flex-col p-8 hover:border-white/20 transition-all duration-300">
                <div className="flex justify-between items-start mb-auto">
                  <span className="inline-flex rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[10px] font-mono uppercase tracking-widest text-foreground-subtle">
                    {project.category}
                  </span>
                  <Lock size={14} className="text-white/20" />
                </div>
                
                <div>
                  <h3 className="font-display text-2xl text-white mb-2 group-hover:text-accent-blue transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-sm font-mono uppercase tracking-widest text-white/40">
                    Status: {project.status}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <div className="mt-16 flex justify-center">
          <Link href="/portfolio" className="group flex items-center gap-4 bg-white text-black px-8 py-4 rounded-full font-medium hover:bg-white/90 transition-colors">
            Access Full Archive
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

      </div>
    </section>
  );
}
