"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { fadeUp, viewportOnce } from "@/lib/motion";

export function HomeFounderTrust() {
  return (
    <section className="relative py-24 sm:py-32 bg-background border-t border-white/5">
      <div className="mx-auto max-w-[1200px] px-6">
        
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.5fr] gap-12 lg:gap-24 items-center">
          
          {/* Founder Image */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            variants={fadeUp}
            className="w-full max-w-sm mx-auto lg:mx-0 relative aspect-[3/4] rounded-3xl overflow-hidden bg-white/[0.02] border border-white/10"
          >
            <Image 
              src="/founder.png"
              alt="Dharsan Thangarasu - Founder of DELB Studio"
              fill
              className="object-cover grayscale hover:grayscale-0 transition-all duration-700"
              sizes="(max-width: 1024px) 100vw, 33vw"
            />
          </motion.div>

          {/* Letter / Quote */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            variants={fadeUp}
            transition={{ delay: 0.1 }}
            className="flex flex-col"
          >
            <div className="mb-8">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/5 px-4 py-1.5 text-xs font-mono uppercase tracking-widest text-foreground-subtle border border-white/10">
                Direct Accountability
              </span>
            </div>
            
            <h2 className="font-display text-3xl sm:text-4xl text-white leading-tight mb-8">
              "We don't use account managers. You work directly with the people building your product."
            </h2>
            
            <div className="space-y-6 text-lg text-foreground-muted leading-relaxed mb-12">
              <p>
                Too many projects fail not because the ideas are bad, but because they are handed off to disjointed teams that never speak to one another.
              </p>
              <p>
                At DELB, I oversee every project from the initial sketch to the final deployed codebase. We guarantee absolute focus, speed, and zero translation loss.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-8 border-t border-white/10 pt-8">
              <div>
                <p className="font-display text-xl text-white">Dharsan Thangarasu</p>
                <p className="text-sm font-mono uppercase tracking-widest text-foreground-subtle mt-1">Founder, DELB Studio</p>
              </div>
              
              <Link href="/about" className="group flex items-center gap-2 text-sm font-medium uppercase tracking-widest text-white hover:text-accent-cyan transition-colors sm:ml-auto">
                Read our story
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}
