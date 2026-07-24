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
        "max-w-2xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      <span className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-foreground-subtle">
        <span className="h-1.5 w-1.5 rounded-full bg-gradient-accent" />
        {eyebrow}
      </span>
      <RevealText
        as={headingLevel}
        className={cn(
          "mt-4 font-display font-medium leading-[1.05] tracking-tight",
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
            "mt-5 leading-relaxed text-foreground-muted",
            headingLevel === "h1" ? "text-lg" : "text-base",
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
