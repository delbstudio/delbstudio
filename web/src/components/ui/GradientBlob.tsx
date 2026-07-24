import { cn } from "@/lib/cn";

type GradientBlobProps = {
  className?: string;
};

export function GradientBlob({ className }: GradientBlobProps) {
  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none absolute rounded-full opacity-40 blur-[120px] animate-float",
        className,
      )}
      style={{
        background:
          "conic-gradient(from 180deg, var(--color-blue), var(--color-cyan), var(--color-indigo), var(--color-blue))",
      }}
    />
  );
}
