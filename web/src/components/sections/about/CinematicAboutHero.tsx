"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export function CinematicAboutHero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0]);

  return (
    <section
      ref={containerRef}
      className="relative flex min-h-screen items-center justify-center overflow-hidden pt-32"
    >
      <div className="absolute inset-0 z-0 bg-[url('/noise.png')] opacity-[0.04] pointer-events-none mix-blend-overlay" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[800px] w-[800px] rounded-full bg-accent-cyan/10 blur-[120px] pointer-events-none" />

      <motion.div
        style={{ y, opacity }}
        className="relative z-10 mx-auto max-w-[1600px] px-6 text-center w-full"
      >
        <motion.div
          initial={{ opacity: 0, y: 30, filter: "blur(10px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 1.2, ease: [0.32, 0.72, 0, 1] }}
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.2em] text-foreground-subtle shadow-[inset_0_1px_1px_rgba(255,255,255,0.05)] backdrop-blur-md mb-8">
            The Standard
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 50, filter: "blur(20px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 1.5, delay: 0.2, ease: [0.32, 0.72, 0, 1] }}
          className="font-display text-5xl font-medium leading-[1.05] text-foreground sm:text-7xl md:text-8xl lg:text-9xl w-full"
        >
          NOT A BIG AGENCY. <br className="hidden md:block" />
          <span className="text-gradient">A BETTER ONE.</span>
        </motion.h1>
      </motion.div>
    </section>
  );
}
