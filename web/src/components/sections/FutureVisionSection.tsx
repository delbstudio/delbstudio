"use client";

import { motion } from "framer-motion";
import { GradientBlob } from "@/components/ui/GradientBlob";
import { viewportOnce } from "@/lib/motion";

const customEasing = [0.32, 0.72, 0, 1];

export function FutureVisionSection() {
  return (
    <section className="relative overflow-hidden py-32 md:py-48">
      <GradientBlob className="left-1/2 top-1/2 h-[800px] w-[800px] -translate-x-1/2 -translate-y-1/2 opacity-30" />
      <div className="absolute inset-0 z-0 bg-[url('/noise.png')] opacity-[0.03] pointer-events-none mix-blend-overlay" />
      
      <div className="relative mx-auto max-w-[1400px] px-6 text-center z-10">
        <div className="flex justify-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.2em] text-foreground-subtle shadow-[inset_0_1px_1px_rgba(255,255,255,0.05)] backdrop-blur-md">
            Looking Ahead
          </span>
        </div>
        
        <motion.p
          initial={{ opacity: 0, y: 40, filter: "blur(12px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={viewportOnce}
          transition={{ duration: 1, ease: customEasing }}
          className="mt-12 mx-auto max-w-4xl font-display text-3xl leading-[1.3] tracking-tight sm:text-4xl lg:text-5xl"
        >
          We're not trying to become a big agency. We're trying to stay
          small enough that every project still gets senior attention, and
          good enough that the work speaks for itself before we do.
        </motion.p>
        
        <motion.p
          initial={{ opacity: 0, y: 40, filter: "blur(12px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={viewportOnce}
          transition={{ duration: 1, delay: 0.2, ease: customEasing }}
          className="mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-foreground-muted sm:text-xl"
        >
          As DELB grows, it'll be by adding people who raise the bar, not
          by taking on more than we can do properly. That's what "the
          next standard" means to us — not a bigger studio, a better one.
        </motion.p>
      </div>
    </section>
  );
}
