"use client";

import { motion } from "framer-motion";
import { viewportOnce } from "@/lib/motion";
import { Zap, Code2, Target, Eye } from "lucide-react";

const customEasing = [0.32, 0.72, 0, 1];

export function GaplessDNABento() {
  return (
    <section className="relative py-24 sm:py-32 z-10 bg-background overflow-hidden">
      
      {/* Background ambient light */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-accent-blue/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="mx-auto max-w-[1400px] px-6 relative z-10">
        
        {/* BIG HEADER */}
        <div className="max-w-4xl mb-16">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-[10px] font-medium uppercase tracking-[0.2em] text-foreground-subtle shadow-[inset_0_1px_1px_rgba(255,255,255,0.05)] backdrop-blur-md mb-8">
            Our DNA
          </span>
          <h2 className="font-display text-5xl sm:text-6xl lg:text-7xl font-medium tracking-tight text-white mb-6 leading-[1.1]">
            Working principles, <br className="hidden md:block"/>not mission statements.
          </h2>
          <p className="text-xl sm:text-2xl leading-relaxed text-foreground-muted max-w-2xl">
            Values are easy to write on a page. These are the specific rules we actually follow on every project.
          </p>
        </div>

        {/* 12-Column Asymmetric Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 auto-rows-[340px]">
          
          {/* Card 1: Wide (Span 7) */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewportOnce}
            transition={{ duration: 1, ease: customEasing }}
            className="group relative overflow-hidden rounded-[2rem] bg-white/[0.02] border border-white/5 md:col-span-7 p-10 flex flex-col justify-between"
          >
            <div className="absolute top-0 right-0 w-96 h-96 bg-accent-cyan/10 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/3 transition-transform duration-1000 group-hover:scale-150" />
            
            <div className="h-12 w-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center relative z-10 mb-8">
              <Zap className="w-5 h-5 text-accent-cyan" />
            </div>

            <div className="relative z-10 max-w-md">
              <h3 className="font-display text-3xl font-medium tracking-tight text-white mb-4">
                No Middlemen
              </h3>
              <p className="text-lg leading-relaxed text-foreground-muted">
                You talk directly to the person doing the work. No account managers relaying updates like a game of telephone.
              </p>
            </div>
          </motion.div>

          {/* Card 2: Square-ish (Span 5) */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewportOnce}
            transition={{ duration: 1, delay: 0.1, ease: customEasing }}
            className="group relative overflow-hidden rounded-[2rem] bg-white/[0.02] border border-white/5 md:col-span-5 p-10 flex flex-col justify-between"
          >
             <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent-blue/10 rounded-full blur-[60px] translate-y-1/3 -translate-x-1/3 transition-transform duration-1000 group-hover:scale-150" />
            
             <div className="h-12 w-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center relative z-10 mb-8">
              <Target className="w-5 h-5 text-accent-blue" />
            </div>

            <div className="relative z-10">
              <h3 className="font-display text-3xl font-medium tracking-tight text-white mb-4">
                Truth Over Trends
              </h3>
              <p className="text-lg leading-relaxed text-foreground-muted">
                We don't chase the latest design fad if it doesn't solve your actual business problem.
              </p>
            </div>
          </motion.div>

          {/* Card 3: Square-ish (Span 5) */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewportOnce}
            transition={{ duration: 1, delay: 0.2, ease: customEasing }}
            className="group relative overflow-hidden rounded-[2rem] bg-white/[0.02] border border-white/5 md:col-span-5 p-10 flex flex-col justify-between"
          >
             <div className="absolute top-0 left-0 w-64 h-64 bg-white/5 rounded-full blur-[60px] -translate-y-1/3 -translate-x-1/3 transition-transform duration-1000 group-hover:scale-150" />
            
             <div className="h-12 w-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center relative z-10 mb-8">
              <Code2 className="w-5 h-5 text-white" />
            </div>

            <div className="relative z-10">
              <h3 className="font-display text-3xl font-medium tracking-tight text-white mb-4">
                Built to Ship
              </h3>
              <p className="text-lg leading-relaxed text-foreground-muted">
                Design is useless if it can't be built. We engineer what we design, ensuring reality matches Figma.
              </p>
            </div>
          </motion.div>

          {/* Card 4: Wide (Span 7) */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewportOnce}
            transition={{ duration: 1, delay: 0.3, ease: customEasing }}
            className="group relative overflow-hidden rounded-[2rem] bg-accent-cyan/5 border border-accent-cyan/20 md:col-span-7 p-10 flex flex-col justify-between"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-accent-cyan/10 to-transparent opacity-0 transition-opacity duration-700 group-hover:opacity-100" />
            
            <div className="h-12 w-12 rounded-full bg-accent-cyan/20 border border-accent-cyan/30 flex items-center justify-center relative z-10 mb-8">
              <Eye className="w-5 h-5 text-accent-cyan" />
            </div>

            <div className="relative z-10 max-w-md">
              <h3 className="font-display text-3xl font-medium tracking-tight text-white mb-4">
                Radical Transparency
              </h3>
              <p className="text-lg leading-relaxed text-foreground-muted">
                If a decision affects the timeline or budget, we flag it the moment we know. No big reveals at the end of the month—you see the messy middle.
              </p>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

