"use client";

import { motion } from "framer-motion";
import { fadeUp, viewportOnce } from "@/lib/motion";

const TECH_ITEMS = [
  "Next.js",
  "React",
  "TypeScript",
  "Tailwind CSS",
  "Framer Motion",
  "Flutter",
  "React Native",
  "Node.js",
  "PostgreSQL",
  "GraphQL",
  "Vercel",
  "AWS",
  "Docker",
  "Python",
];

export function TechStackBanner() {
  // Duplicate items to ensure smooth infinite loop scroll
  const scrollItems = [...TECH_ITEMS, ...TECH_ITEMS, ...TECH_ITEMS];

  return (
    <section className="relative border-t border-b border-white/5 bg-black/40 py-8 backdrop-blur-sm overflow-hidden">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={fadeUp}
          className="flex flex-col items-center gap-4 md:flex-row md:gap-8"
        >
          <span className="shrink-0 text-[10px] font-semibold uppercase tracking-[0.25em] text-foreground-subtle">
            Expertise & Core Stack
          </span>

          <div className="relative w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,white_15%,white_85%,transparent)]">
            <div className="flex w-max gap-12 animate-marquee py-1">
              {scrollItems.map((item, i) => (
                <div
                  key={`${item}-${i}`}
                  className="flex items-center gap-2 text-sm font-medium text-foreground-muted/75 hover:text-foreground transition-colors cursor-default"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-gradient-accent" />
                  {item}
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
