"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "./SectionHeading";
import { technologyGroups } from "@/data/technologies";
import { viewportOnce } from "@/lib/motion";

const customEasing = [0.16, 1, 0.3, 1];

export function TechNetworkSection() {
  return (
    <section className="relative py-32 md:py-48 overflow-hidden">
      
      {/* Background Ambience */}
      <div className="absolute inset-0 bg-background pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-[1200px] h-[800px] bg-accent-blue/5 rounded-full blur-[150px] pointer-events-none mix-blend-screen" />

      <div className="mx-auto max-w-[1400px] px-6 relative z-10">
        <SectionHeading
          eyebrow="Tech Network"
          title="Engineered for performance."
          description="We do not bloat projects with unnecessary dependencies. Every tool in our stack is chosen for speed, reliability, and scale."
        />

        <div className="mt-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {technologyGroups.map((group, i) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 40, filter: "blur(12px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              viewport={viewportOnce}
              transition={{ duration: 1, delay: 0.1 * i, ease: customEasing }}
              className="group relative rounded-[2.5rem] bg-white/[0.03] p-1.5 ring-1 ring-white/10 overflow-hidden"
            >
              {/* Glowing Hover Effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-accent-blue/0 via-accent-blue/0 to-accent-blue/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
              
              <div className="relative flex h-full flex-col rounded-[calc(2.5rem-0.375rem)] bg-black/60 p-8 sm:p-10 shadow-[inset_0_1px_1px_rgba(255,255,255,0.15)] backdrop-blur-2xl overflow-hidden">
                
                {/* Node Network Visual Background */}
                <div className="absolute -top-24 -right-24 w-64 h-64 opacity-[0.03] group-hover:opacity-[0.08] transition-opacity duration-700 pointer-events-none">
                  <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="20" cy="20" r="4" fill="white" />
                    <circle cx="80" cy="30" r="6" fill="white" />
                    <circle cx="50" cy="80" r="5" fill="white" />
                    <circle cx="10" cy="70" r="3" fill="white" />
                    <line x1="20" y1="20" x2="80" y2="30" stroke="white" strokeWidth="1" />
                    <line x1="80" y1="30" x2="50" y2="80" stroke="white" strokeWidth="1" />
                    <line x1="50" y1="80" x2="10" y2="70" stroke="white" strokeWidth="1" />
                    <line x1="10" y1="70" x2="20" y2="20" stroke="white" strokeWidth="1" />
                  </svg>
                </div>

                <div className="flex items-center justify-between border-b border-white/10 pb-6 mb-8 relative z-10">
                  <h3 className="font-mono text-sm uppercase tracking-[0.2em] text-white">
                    {group.title}
                  </h3>
                  <div className="h-2 w-2 rounded-full bg-white/20 group-hover:bg-accent-cyan group-hover:shadow-[0_0_10px_rgba(34,211,238,0.8)] transition-all duration-500" />
                </div>
                
                <ul className="flex flex-wrap gap-3 relative z-10 mt-auto">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-foreground-muted shadow-[inset_0_1px_1px_rgba(255,255,255,0.05)] transition-all duration-300 hover:bg-white/10 hover:text-white hover:border-white/20 cursor-default"
                    >
                      {item}
                    </li>
                  ))}
                </ul>

              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
