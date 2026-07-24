"use client";

import { useRef, type MouseEvent, type ReactNode } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import Link from "next/link";
import { cn } from "@/lib/cn";

type MagneticButtonProps = {
  href?: string;
  children: ReactNode;
  variant?: "primary" | "ghost" | "liquid";
  className?: string;
  onClick?: () => void;
  disabled?: boolean;
};

const MotionLink = motion(Link);

export function MagneticButton({
  href,
  children,
  variant = "primary",
  className,
  onClick,
  disabled,
}: MagneticButtonProps) {
  const ref = useRef<any>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 200, damping: 18, mass: 0.4 });
  const springY = useSpring(y, { stiffness: 200, damping: 18, mass: 0.4 });

  function handleMouseMove(event: MouseEvent<HTMLElement>) {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const relX = event.clientX - rect.left - rect.width / 2;
    const relY = event.clientY - rect.top - rect.height / 2;
    x.set(relX * 0.35);
    y.set(relY * 0.35);
  }

  function handleMouseLeave() {
    x.set(0);
    y.set(0);
  }

  const base =
    "group relative inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-medium tracking-wide transition-colors duration-300 outline-none focus-visible:ring-2 focus-visible:ring-accent-blue focus-visible:ring-offset-4 focus-visible:ring-offset-background";

  const styles =
    variant === "primary"
      ? "bg-foreground text-background hover:bg-white"
      : variant === "liquid"
        ? "liquid-glass text-foreground hover:bg-white/[0.04]"
        : "glass text-foreground hover:border-white/25";

  if (href) {
    return (
      <MotionLink
        ref={ref}
        href={href}
        style={{ x: springX, y: springY }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onClick={onClick}
        className={cn(base, styles, className)}
      >
        {children}
      </MotionLink>
    );
  }

  return (
    <motion.button
      ref={ref}
      type="button"
      disabled={disabled}
      style={{ x: springX, y: springY }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      className={cn(base, styles, className, "disabled:opacity-50 disabled:cursor-not-allowed")}
    >
      {children}
    </motion.button>
  );
}
