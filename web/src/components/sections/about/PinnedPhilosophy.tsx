"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { viewportOnce } from "@/lib/motion";

const customEasing = [0.32, 0.72, 0, 1];

export function PinnedPhilosophy() {
  return (
    <section className="relative z-20 bg-background py-24">
      <div className="mx-auto max-w-[1400px] px-6">
        
        {/* BIG HEADER */}
        <div className="max-w-4xl mb-12">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-[10px] font-medium uppercase tracking-[0.2em] text-foreground-subtle shadow-[inset_0_1px_1px_rgba(255,255,255,0.05)] backdrop-blur-md mb-6">
            Why DELB Exists
          </span>
          <h2 className="font-display text-5xl sm:text-6xl lg:text-7xl font-medium tracking-tight text-white leading-[1.1]">
            The Philosophy.
          </h2>
        </div>

        {/* High-Density Philosophy Bento */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Founder Image Card */}
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewportOnce}
            transition={{ duration: 1, ease: customEasing }}
            className="lg:col-span-5 relative rounded-[2rem] overflow-hidden min-h-[500px] lg:min-h-full border border-white/10 group"
          >
            <Image 
              src="/founder.png" 
              alt="Dharsan Thangarasu - Founder of DELB Studio"
              fill
              className="object-cover object-center transition-transform duration-1000 group-hover:scale-105"
              sizes="(max-width: 1024px) 100vw, 40vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
            <div className="absolute bottom-8 left-8 right-8">
              <h4 className="text-white font-display text-3xl font-medium tracking-tight">Dharsan Thangarasu</h4>
              <p className="text-accent-cyan font-medium text-sm mt-2 uppercase tracking-[0.2em]">Founder & Creative Engineer</p>
            </div>
          </motion.div>

          {/* Text Content Container */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            
            {/* Quote Card */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={viewportOnce}
              transition={{ duration: 1, delay: 0.1, ease: customEasing }}
              className="bg-white/[0.03] border border-white/5 rounded-[2rem] p-8 sm:p-12 relative overflow-hidden"
            >
              <div className="absolute -right-12 -top-12 text-[150px] text-white/[0.02] font-display select-none leading-none">"</div>
              <p className="font-display text-2xl sm:text-3xl lg:text-4xl leading-[1.3] text-white relative z-10 tracking-tight">
                I got tired of watching good businesses ship mediocre work because their designer, developer, and marketer were never in the same room. <span className="text-foreground-muted">DELB is the fix — one team that owns the whole thing.</span>
              </p>
            </motion.div>

            {/* Principles Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={viewportOnce}
                transition={{ duration: 1, delay: 0.2, ease: customEasing }}
                className="bg-black/50 border border-white/5 rounded-[2rem] p-8 shadow-[inset_0_1px_1px_rgba(255,255,255,0.05)] backdrop-blur-md"
              >
                <h3 className="font-display text-2xl font-medium text-white mb-4">Intentional Capacity</h3>
                <p className="text-base leading-relaxed text-foreground-muted">
                  We purposefully limit our capacity to one or two active client engagements. This guarantees the founder is directly writing code, reviewing designs, and architecting your project.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={viewportOnce}
                transition={{ duration: 1, delay: 0.3, ease: customEasing }}
                className="bg-accent-blue/10 border border-accent-blue/20 rounded-[2rem] p-8 shadow-[inset_0_1px_1px_rgba(59,130,246,0.1)] backdrop-blur-md relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-accent-blue/10 to-transparent pointer-events-none" />
                <div className="relative z-10">
                  <h3 className="font-display text-2xl font-medium text-white mb-4">A Better Studio</h3>
                  <p className="text-base leading-relaxed text-foreground-muted">
                    We're not trying to become a massive agency with bloated overhead. We stay small enough for senior attention, and good enough that the work speaks for itself.
                  </p>
                </div>
              </motion.div>

            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

