"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Lock, Cpu, Activity, ShieldAlert } from "lucide-react";
import { serviceCategories } from "@/data/services";
import { cn } from "@/lib/cn";

// Filter tabs are wired to categories
const filters = ["All Data Streams", ...serviceCategories.map((s) => s.title)];

const customEasing = [0.16, 1, 0.3, 1];

export function PortfolioVaultSection() {
  const [activeFilter, setActiveFilter] = useState("All Data Streams");

  const visibleServices =
    activeFilter === "All Data Streams"
      ? serviceCategories
      : serviceCategories.filter((s) => s.title === activeFilter);

  return (
    <section className="relative w-full bg-background pt-32 pb-48 overflow-hidden">
      
      {/* Cinematic Environment */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-[1200px] h-[600px] bg-accent-blue/10 rounded-full blur-[150px] pointer-events-none mix-blend-screen opacity-70" />
      <div className="absolute inset-0 bg-[url('/noise.png')] opacity-[0.03] pointer-events-none mix-blend-overlay" />

      <div className="mx-auto max-w-[1400px] px-6">
        
        {/* Massive Vault Header */}
        <div className="mb-24 flex flex-col items-center text-center relative z-10">
          <div className="flex items-center gap-4 mb-10">
            <span className="flex h-2 w-2 rounded-full bg-accent-blue shadow-[0_0_10px_rgba(59,130,246,0.8)] animate-pulse" />
            <span className="font-mono text-xs uppercase tracking-[0.3em] text-accent-blue">Classified Database</span>
          </div>
          <h1 className="font-display text-6xl sm:text-8xl lg:text-[10rem] font-medium tracking-tighter text-white leading-[0.85] mb-8 uppercase">
            The <br className="sm:hidden" />
            <span className="text-gradient-cyan">Archive.</span>
          </h1>
          <p className="text-lg sm:text-xl text-foreground-muted max-w-2xl font-mono uppercase tracking-widest mt-6">
            Case studies currently undergoing final synthesis. <br className="hidden sm:block" />
            Access to full project telemetry is temporarily restricted.
          </p>
        </div>

        {/* Data Stream Filters */}
        <div className="mb-16 flex flex-wrap items-center justify-center gap-3 relative z-10">
          {filters.map((filter) => {
            const isActive = activeFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                onClick={() => setActiveFilter(filter)}
                className={cn(
                  "relative px-6 py-3 rounded-full font-mono text-xs uppercase tracking-widest transition-all duration-300 border overflow-hidden group",
                  isActive
                    ? "bg-white/10 border-white/20 text-white shadow-[0_0_20px_rgba(255,255,255,0.1)]"
                    : "bg-transparent border-white/5 text-foreground-muted hover:border-white/20 hover:text-white"
                )}
              >
                {isActive && (
                  <motion.div
                    layoutId="active-filter-glow"
                    className="absolute inset-0 bg-gradient-to-r from-accent-cyan/0 via-accent-cyan/10 to-accent-cyan/0 opacity-50"
                    transition={{ ease: customEasing, duration: 0.5 }}
                  />
                )}
                <span className="relative z-10 flex items-center gap-2">
                  {isActive && <Activity size={12} className="animate-pulse" />}
                  {filter}
                </span>
              </button>
            );
          })}
        </div>

        {/* The Vault Grid */}
        <div className="relative z-10 min-h-[60vh]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeFilter}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {visibleServices.map((service, index) => (
                <motion.div
                  key={service.slug}
                  initial={{ opacity: 0, y: 40, filter: "blur(10px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  transition={{ duration: 0.8, delay: index * 0.1, ease: customEasing }}
                  className="group relative h-[450px] rounded-3xl overflow-hidden bg-[#030303] border border-white/10"
                >
                  {/* Structural Background Lines */}
                  <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:2rem_2rem] pointer-events-none" />
                  
                  {/* Scanning Laser Effect (Visible on Hover) */}
                  <div className="absolute inset-0 overflow-hidden rounded-3xl pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <motion.div 
                      initial={{ top: "-10%" }}
                      animate={{ top: "110%" }}
                      transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                      className="absolute left-0 w-full h-[2px] bg-accent-cyan/80 shadow-[0_0_15px_rgba(34,211,238,0.8)]" 
                    />
                  </div>

                  {/* Content Container */}
                  <div className="relative h-full flex flex-col p-8 z-10">
                    
                    {/* Top Bar */}
                    <div className="flex justify-between items-start mb-auto">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-black/50 backdrop-blur-md">
                        <service.icon size={20} className="text-white/50 group-hover:text-accent-cyan transition-colors duration-500" />
                      </div>
                      <div className="flex items-center gap-2 rounded-full border border-red-500/30 bg-red-500/10 px-3 py-1 text-[10px] font-mono uppercase tracking-widest text-red-400">
                        <Lock size={10} /> Restricted
                      </div>
                    </div>

                    {/* Middle: Abstract Geometric Placeholder */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 border border-white/5 rounded-full flex items-center justify-center opacity-20 group-hover:opacity-100 transition-opacity duration-700">
                      <div className="w-32 h-32 border border-white/10 rounded-full flex items-center justify-center animate-[spin_10s_linear_infinite]">
                        <Cpu size={32} className="text-white/20" />
                      </div>
                    </div>

                    {/* Bottom Info */}
                    <div className="mt-auto pt-8 border-t border-white/10">
                      <h2 className="font-display text-2xl font-medium text-white mb-2 group-hover:text-accent-cyan transition-colors duration-300">
                        {service.title}
                      </h2>
                      <p className="text-sm leading-relaxed text-foreground-muted line-clamp-2 mb-4">
                        {service.description}
                      </p>
                      <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-widest text-white/30">
                        <span className="flex items-center gap-2">
                          <ShieldAlert size={12} className="text-yellow-500/70" />
                          In Development
                        </span>
                        <span>v1.0.0</span>
                      </div>
                    </div>
                    
                  </div>
                  
                  {/* Subtle Glow on Hover */}
                  <div className="absolute inset-0 bg-gradient-to-t from-accent-blue/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
        
      </div>
    </section>
  );
}
