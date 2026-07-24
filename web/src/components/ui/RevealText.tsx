"use client";

import { Fragment } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/cn";
import { EASE_OUT_EXPO, viewportOnce } from "@/lib/motion";

type RevealTextProps = {
  children: string;
  as?: "h1" | "h2" | "h3" | "p";
  className?: string;
  delay?: number;
  wordDelay?: number;
};

export function RevealText({
  children,
  as = "h2",
  className,
  delay = 0,
  wordDelay = 0.045,
}: RevealTextProps) {
  const Tag = motion[as as "h1" | "h2" | "h3" | "p"];
  const words = children.split(" ");

  return (
    <Tag aria-label={children} className={cn("flex flex-wrap", className)}>
      {words.map((word, i) => (
        <Fragment key={`${word}-${i}`}>
          <span aria-hidden className="overflow-hidden">
            <motion.span
              className="inline-block"
              initial={{ y: "110%" }}
              whileInView={{ y: "0%" }}
              viewport={viewportOnce}
              transition={{
                duration: 0.75,
                ease: EASE_OUT_EXPO,
                delay: delay + i * wordDelay,
              }}
            >
              {word}
            </motion.span>
          </span>
          {i < words.length - 1 && " "}
        </Fragment>
      ))}
    </Tag>
  );
}
