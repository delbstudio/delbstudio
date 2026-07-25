import { RevealText } from "@/components/ui/RevealText";
import { cn } from "@/lib/cn";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
  headingLevel?: "h1" | "h2";
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className,
  headingLevel = "h2",
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "max-w-3xl",
        align === "center" && "mx-auto text-center flex flex-col items-center",
        className,
      )}
    >
      <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.2em] text-foreground-subtle shadow-[inset_0_1px_1px_rgba(255,255,255,0.05)] backdrop-blur-md">
        <span className="h-1.5 w-1.5 rounded-full bg-gradient-accent" />
        {eyebrow}
      </span>
      <RevealText
        as={headingLevel}
        className={cn(
          "mt-6 font-display font-medium leading-[1.05] tracking-tight",
          headingLevel === "h1"
            ? "text-display-lg text-glow-blue"
            : "text-display-md",
          align === "center" && "justify-center",
        )}
      >
        {title}
      </RevealText>
      {description && (
        <p
          className={cn(
            "mt-6 leading-relaxed text-foreground-muted",
            headingLevel === "h1" ? "text-xl sm:text-2xl" : "text-lg",
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
