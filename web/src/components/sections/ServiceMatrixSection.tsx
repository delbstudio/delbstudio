"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronRight, CheckCircle2 } from "lucide-react";
import { serviceCategories } from "@/data/services";
import { cn } from "@/lib/cn";

const customEasing = [0.16, 1, 0.3, 1];

export function ServiceMatrixSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeService = serviceCategories[activeIndex];

  return (
    <section className="relative w-full bg-background pt-32 pb-48 overflow-hidden">
      
      {/* Cinematic Ambient Glow */}
      <div className="absolute top-1/4 left-1/4 w-[800px] h-[800px] bg-accent-blue/10 rounded-full blur-[150px] pointer-events-none mix-blend-screen opacity-50" />
      <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-accent-cyan/10 rounded-full blur-[120px] pointer-events-none mix-blend-screen opacity-50" />

      <div className="mx-auto max-w-[1500px] px-6">
        
        {/* Header */}
        <div className="mb-24 max-w-4xl relative z-10">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-[10px] font-medium uppercase tracking-[0.2em] text-foreground-subtle shadow-[inset_0_1px_1px_rgba(255,255,255,0.05)] backdrop-blur-md mb-8">
            Capabilities Matrix
          </span>
          <h1 className="font-display text-5xl sm:text-7xl lg:text-8xl font-medium tracking-tighter text-white mb-6 leading-[0.95]">
            EVERYTHING UNDER <br className="hidden sm:block" />
            <span className="text-gradient-cyan">ONE ROOF.</span>
          </h1>
          <p className="text-xl sm:text-2xl leading-relaxed text-foreground-muted max-w-2xl">
            From the first sketch to the product people actually use — design, video, web, mobile, software, and marketing, handled by a single, cohesive team.
          </p>
        </div>

        {/* The Matrix Container (Split Screen) */}
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-8 relative z-10">
          
          {/* Left Column: The Directory */}
          <div className="lg:w-1/3 flex flex-col gap-2 lg:sticky lg:top-32 lg:self-start">
            <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-foreground-subtle mb-6 pl-6">
              Select Protocol
            </h3>
            {serviceCategories.map((service, i) => {
              const isActive = i === activeIndex;
              return (
                <button
                  key={service.slug}
                  type="button"
                  onClick={() => setActiveIndex(i)}
                  className={cn(
                    "group relative flex items-center justify-between w-full p-6 rounded-2xl transition-all duration-500 overflow-hidden text-left",
                    isActive
                      ? "bg-white/10 border border-white/20 shadow-[0_0_30px_rgba(255,255,255,0.05)]"
                      : "bg-transparent border border-transparent hover:bg-white/5"
                  )}
                >
                  {/* Active Indicator Laser */}
                  {isActive && (
                    <motion.div
                      layoutId="active-service-laser"
                      className="absolute left-0 top-0 bottom-0 w-1 bg-accent-cyan shadow-[0_0_15px_rgba(34,211,238,0.8)]"
                      transition={{ ease: customEasing, duration: 0.5 }}
                    />
                  )}
                  
                  <div className="flex items-center gap-6 relative z-10">
                    <div className={cn(
                      "flex h-12 w-12 shrink-0 items-center justify-center rounded-xl transition-all duration-500",
                      isActive ? "bg-accent-cyan/20 text-accent-cyan" : "bg-white/5 text-white/50 group-hover:text-white"
                    )}>
                      <service.icon size={20} strokeWidth={1.5} />
                    </div>
                    <div>
                      <h2 className={cn(
                        "font-display text-xl sm:text-2xl font-medium tracking-tight transition-colors duration-500",
                        isActive ? "text-white" : "text-foreground-muted group-hover:text-white"
                      )}>
                        {service.title}
                      </h2>
                    </div>
                  </div>

                  <ChevronRight 
                    size={20} 
                    className={cn(
                      "transition-all duration-500 relative z-10",
                      isActive ? "text-white opacity-100 translate-x-0" : "text-white/20 opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0"
                    )} 
                  />
                </button>
              );
            })}
          </div>

          {/* Right Column: The Data Display (Bento Grid) */}
          <div className="lg:w-2/3">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeService.slug}
                initial={{ opacity: 0, y: 20, filter: "blur(10px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -20, filter: "blur(10px)" }}
                transition={{ duration: 0.4, ease: customEasing }}
                className="grid grid-cols-1 md:grid-cols-2 gap-6"
              >
                
                {/* Main Overview Card */}
                <div className="md:col-span-2 rounded-[2rem] bg-white/[0.03] p-1.5 ring-1 ring-white/10">
                  <div className="flex flex-col h-full rounded-[calc(2rem-0.375rem)] bg-black/40 p-8 sm:p-12 shadow-[inset_0_1px_1px_rgba(255,255,255,0.15)] backdrop-blur-2xl">
                    <div className="flex items-center gap-3 mb-6">
                      <div className="h-2 w-2 rounded-full bg-accent-blue shadow-[0_0_10px_rgba(59,130,246,0.8)] animate-pulse" />
                      <span className="font-mono text-xs uppercase tracking-widest text-accent-blue">Overview</span>
                    </div>
                    <h2 className="font-display text-3xl sm:text-4xl font-medium text-white mb-6">
                      {activeService.title}
                    </h2>
                    <p className="text-lg sm:text-xl leading-relaxed text-foreground-muted">
                      {activeService.description}
                    </p>
                  </div>
                </div>

                {/* Who it's for */}
                <div className="rounded-[2rem] bg-white/[0.02] p-1 ring-1 ring-white/10">
                  <div className="flex flex-col h-full rounded-[calc(2rem-0.25rem)] bg-black/50 p-8 shadow-[inset_0_1px_1px_rgba(255,255,255,0.1)] backdrop-blur-xl">
                    <h3 className="font-mono text-xs uppercase tracking-widest text-white/50 mb-6 border-b border-white/10 pb-4">
                      Who it's for
                    </h3>
                    <p className="text-base leading-relaxed text-foreground-muted">
                      {activeService.whoItsFor}
                    </p>
                  </div>
                </div>

                {/* Why it matters */}
                <div className="rounded-[2rem] bg-white/[0.02] p-1 ring-1 ring-white/10">
                  <div className="flex flex-col h-full rounded-[calc(2rem-0.25rem)] bg-black/50 p-8 shadow-[inset_0_1px_1px_rgba(255,255,255,0.1)] backdrop-blur-xl">
                    <h3 className="font-mono text-xs uppercase tracking-widest text-white/50 mb-6 border-b border-white/10 pb-4">
                      Why it matters
                    </h3>
                    <p className="text-base leading-relaxed text-foreground-muted">
                      {activeService.whyItMatters}
                    </p>
                  </div>
                </div>

                {/* What you get */}
                <div className="md:col-span-2 rounded-[2rem] bg-white/[0.02] p-1 ring-1 ring-white/10">
                  <div className="flex flex-col md:flex-row gap-12 rounded-[calc(2rem-0.25rem)] bg-black/50 p-8 sm:p-12 shadow-[inset_0_1px_1px_rgba(255,255,255,0.1)] backdrop-blur-xl">
                    
                    <div className="md:w-1/2">
                      <h3 className="font-mono text-xs uppercase tracking-widest text-white/50 mb-8 border-b border-white/10 pb-4">
                        What you get
                      </h3>
                      <ul className="space-y-4">
                        {activeService.outcomes.map((outcome) => (
                          <li key={outcome} className="flex items-start gap-4">
                            <CheckCircle2 size={18} className="text-accent-cyan shrink-0 mt-1" />
                            <span className="text-base leading-relaxed text-white/80">{outcome}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="md:w-1/2">
                      <h3 className="font-mono text-xs uppercase tracking-widest text-white/50 mb-8 border-b border-white/10 pb-4">
                        Included Protocols
                      </h3>
                      <div className="flex flex-wrap gap-2">
                        {activeService.items.map((item) => (
                          <span
                            key={item}
                            className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-medium text-foreground-subtle shadow-[inset_0_1px_1px_rgba(255,255,255,0.05)] transition-colors hover:bg-white/10 hover:text-white"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>

                  </div>
                </div>

              </motion.div>
            </AnimatePresence>
          </div>
          
        </div>
      </div>
    </section>
  );
}
