import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type MarqueeRowProps = {
  children: ReactNode;
  className?: string;
  reverse?: boolean;
};

export function MarqueeRow({ children, className, reverse }: MarqueeRowProps) {
  return (
    <div className={cn("relative overflow-hidden", className)}>
      <div
        className={cn(
          "flex w-max animate-marquee gap-16",
          reverse && "[animation-direction:reverse]",
        )}
      >
        <div className="flex shrink-0 items-center gap-16">{children}</div>
        <div className="flex shrink-0 items-center gap-16" aria-hidden>
          {children}
        </div>
      </div>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-background to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-background to-transparent" />
    </div>
  );
}
