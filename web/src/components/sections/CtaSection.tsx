"use client";

import { motion } from "framer-motion";
import { ArrowRight, Mail } from "lucide-react";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { viewportOnce } from "@/lib/motion";

const customEasing = [0.32, 0.72, 0, 1];

export function CtaSection() {
  return (
    <section className="relative overflow-hidden py-16 md:py-24 bg-background">
      
      {/* Ambient background light */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-[800px] h-[400px] bg-accent-cyan/10 rounded-full blur-[100px] pointer-events-none mix-blend-screen" />
      
      <div className="relative mx-auto max-w-[1200px] px-6 text-center z-10">
        <motion.div
          initial={{ opacity: 0, y: 30, filter: "blur(12px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={viewportOnce}
          transition={{ duration: 1, ease: customEasing }}
          className="relative group rounded-[2rem] bg-white/[0.02] p-1.5 ring-1 ring-white/10 overflow-hidden"
        >
          {/* Inner ambient glow that activates on hover */}
          <div className="absolute inset-0 bg-gradient-to-t from-accent-blue/5 to-transparent opacity-0 transition-opacity duration-1000 group-hover:opacity-100 pointer-events-none" />
          
          <div className="relative overflow-hidden rounded-[calc(2rem-0.375rem)] bg-black/60 px-6 py-12 sm:px-12 sm:py-16 lg:py-20 shadow-[inset_0_1px_1px_rgba(255,255,255,0.1)] backdrop-blur-3xl flex flex-col items-center">
            
            {/* Themed noise overlay inside the card */}
            <div className="absolute inset-0 bg-[url('/noise.png')] opacity-[0.04] pointer-events-none mix-blend-overlay" />
            
            <div className="relative z-10 max-w-3xl mx-auto flex flex-col items-center">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.2em] text-foreground-subtle shadow-[inset_0_1px_1px_rgba(255,255,255,0.05)] backdrop-blur-md mb-6">
                Ready to Start?
              </span>

              <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-medium tracking-tight text-white mb-6 leading-[1.05]">
                Let's build <br className="hidden sm:block" />
                <span className="text-gradient-cyan">something elite.</span>
              </h2>

              <p className="max-w-xl text-lg sm:text-xl leading-relaxed text-foreground-muted mb-8">
                A few lines about your project is all we need to start. We'll reply within a business day and take it from there.
              </p>

              <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
                <MagneticButton 
                  href="/contact" 
                  className="w-full sm:w-auto px-8 py-4 text-base rounded-full bg-white text-black hover:bg-white/90 group flex items-center justify-center gap-3 transition-colors"
                >
                  <span className="font-medium">Start a Project</span>
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-black/10 transition-transform duration-500 group-hover:translate-x-1 group-hover:scale-110">
                    <ArrowRight size={14} />
                  </span>
                </MagneticButton>
                
                <MagneticButton 
                  href="mailto:hello@delbstudio.com" 
                  className="w-full sm:w-auto px-8 py-4 text-base rounded-full bg-white/5 border border-white/10 text-white hover:bg-white/10 group flex items-center justify-center gap-3 transition-colors"
                >
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/10 transition-transform duration-500 group-hover:-rotate-12 group-hover:scale-110">
                    <Mail size={14} className="text-white" />
                  </span>
                  <span className="font-medium">hello@delbstudio.com</span>
                </MagneticButton>
              </div>
            </div>
            
          </div>
        </motion.div>
      </div>
    </section>
  );
}
