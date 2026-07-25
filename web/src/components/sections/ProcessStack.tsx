"use client";

import { motion } from "framer-motion";
import { processSteps } from "@/data/process";

export function ProcessStack() {
  return (
    <section className="relative w-full bg-background pt-24 pb-48">
      <div className="mx-auto max-w-[1400px] px-6">
        
        {/* Structural Hero Section */}
        <div className="relative min-h-[85vh] flex flex-col justify-center border-b border-white/10 mb-24 md:mb-32">
          
          {/* Architectural Grid Background */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />
          <div className="absolute inset-y-0 left-0 w-px bg-gradient-to-b from-transparent via-white/20 to-transparent" />
          <div className="absolute inset-y-0 right-0 w-px bg-gradient-to-b from-transparent via-white/20 to-transparent" />

          <div className="relative z-10 w-full flex flex-col lg:flex-row lg:items-end justify-between gap-12 py-24">
            
            {/* Left Side: Massive Typography */}
            <div className="max-w-4xl">
              <div className="flex items-center gap-4 mb-8">
                <span className="flex h-2 w-2 rounded-full bg-accent-cyan shadow-[0_0_10px_rgba(34,211,238,0.8)] animate-pulse" />
                <span className="font-mono text-xs uppercase tracking-[0.3em] text-accent-cyan">Standard Operating Procedure</span>
              </div>
              <h1 className="font-display text-6xl sm:text-8xl lg:text-9xl font-medium tracking-tighter text-white mb-6 leading-[0.9]">
                ENGINEERED <br />
                <span className="text-foreground-muted italic font-normal">PRECISION.</span>
              </h1>
            </div>

            {/* Right Side: Data Module */}
            <div className="lg:w-[400px] shrink-0 border border-white/10 bg-black/50 backdrop-blur-md p-8 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-20">
                <svg width="40" height="40" viewBox="0 0 100 100" className="animate-[spin_10s_linear_infinite]">
                  <circle cx="50" cy="50" r="40" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4" />
                  <circle cx="50" cy="50" r="20" fill="none" stroke="currentColor" strokeWidth="1" />
                  <path d="M50 10 L50 90 M10 50 L90 50" stroke="currentColor" strokeWidth="1" />
                </svg>
              </div>
              <h3 className="font-mono text-sm uppercase tracking-widest text-white mb-4">The Protocol</h3>
              <p className="text-base leading-relaxed text-foreground-muted font-sans">
                Every project moves through the exact same nine-step sequence. Not because it's rigid, but because it guarantees predictability, speed, and zero surprises.
              </p>
              <div className="mt-8 pt-8 border-t border-white/10 flex justify-between items-center font-mono text-xs text-foreground-muted">
                <span>PHASES: 09</span>
                <span>STATUS: ACTIVE</span>
              </div>
            </div>

          </div>
        </div>

        {/* The Stacking Cards Container */}
        <div className="relative flex flex-col gap-12 lg:gap-0">
          {processSteps.map((step, i) => {
            // Calculate a staggered top offset so the cards stack like a deck
            // e.g., Card 0 stops at 15vh, Card 1 stops at 15vh + 40px, etc.
            const stickyTop = `calc(15vh + ${i * 40}px)`;
            
            return (
              <motion.div
                key={step.index}
                initial={{ opacity: 0, y: 100 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="lg:sticky w-full border border-white/10 rounded-[2rem] sm:rounded-[3rem] overflow-hidden"
                style={{ top: stickyTop }}
              >
                {/* Mechanical Matte Card Design */}
                <div className="relative bg-[#050505] min-h-[40vh] sm:min-h-[50vh] flex flex-col lg:flex-row p-8 sm:p-16 lg:p-24 shadow-[0_-20px_40px_rgba(0,0,0,0.4)]">
                  
                  {/* Subtle Grid overlay for structural feel */}
                  <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none" />
                  
                  {/* Giant Number - Left Side */}
                  <div className="lg:w-1/3 flex items-start justify-between flex-col mb-12 lg:mb-0 relative z-10">
                    <span className="text-[100px] sm:text-[140px] lg:text-[180px] leading-none font-display font-medium text-white/5 tracking-tighter">
                      {step.index}
                    </span>
                    <div className="hidden lg:block h-px w-24 bg-white/10 mt-12" />
                  </div>

                  {/* Content - Right Side */}
                  <div className="lg:w-2/3 flex flex-col justify-center relative z-10">
                    <div className="inline-flex items-center gap-4 mb-6">
                      <div className="h-2 w-2 rounded-full bg-accent-cyan shadow-[0_0_10px_rgba(34,211,238,0.5)]" />
                      <span className="text-sm font-medium uppercase tracking-[0.2em] text-accent-cyan">Phase {step.index}</span>
                    </div>
                    <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-medium tracking-tight text-white mb-8">
                      {step.title}
                    </h2>
                    <p className="text-lg sm:text-xl lg:text-2xl leading-relaxed text-foreground-muted max-w-2xl">
                      {step.description}
                    </p>
                  </div>

                </div>
              </motion.div>
            );
          })}
        </div>
        
      </div>
    </section>
  );
}
