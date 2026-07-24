import { ArrowRight } from "lucide-react";
import { MagneticButton } from "@/components/ui/MagneticButton";

// Placeholder background footage — swap for DELB Studio's own reel before launch.
// (Sourced from a third-party demo asset; provenance/licensing unconfirmed.)
const HERO_VIDEO_SRC =
  "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260613_180732_a54afbf6-b30d-470e-861f-669871f09f67.mp4";

const capabilities = ["Design", "Development", "Branding", "Digital Solutions"];

export function HeroSection() {
  return (
    <section className="relative h-[100svh] overflow-hidden bg-black">
      <video
        className="absolute inset-0 z-0 h-full w-full object-cover"
        src={HERO_VIDEO_SRC}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        poster="/hero_video_poster.png"
      />

      <div aria-hidden className="absolute inset-0 z-[1] bg-black/20" />

      <div className="absolute inset-0 z-10 flex -mt-[80px] flex-col items-center justify-center px-4 text-center sm:px-6">
        <h1
          className="animate-blur-fade-up font-display text-glow text-[36px] leading-[0.9] tracking-tight text-white md:text-7xl lg:text-[110px]"
          style={{ animationDelay: "200ms" }}
        >
          Creating the Next Standard.
        </h1>

        <p
          className="animate-blur-fade-up mt-5 max-w-xl text-sm text-white/70 md:mt-7 md:text-base"
          style={{ animationDelay: "400ms" }}
        >
          DELB Studio is a creative technology studio — branding, web and
          mobile products, and the software behind them, designed and built
          by one accountable team instead of a chain of vendors.
        </p>

        <div
          className="animate-blur-fade-up mt-6 flex flex-wrap items-center justify-center gap-3 md:mt-9 sm:gap-4"
          style={{ animationDelay: "600ms" }}
        >
          <MagneticButton href="/contact" className="button-glow">
            Start a Project
            <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
          </MagneticButton>
          <MagneticButton href="/services" variant="liquid">
            What We Do
          </MagneticButton>
        </div>

        <div
          className="animate-blur-fade-up mt-8 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-[11px] uppercase tracking-[0.15em] text-white/50 md:mt-11 md:text-xs"
          style={{ animationDelay: "800ms" }}
        >
          {capabilities.map((item, i) => (
            <span key={item} className="flex items-center">
              {i > 0 && <span className="mr-2 text-white/25">/</span>}
              {item}
            </span>
          ))}
        </div>
      </div>

      <div
        aria-hidden
        className="animate-blur-fade-up absolute inset-x-0 bottom-8 z-10 flex flex-col items-center gap-2 text-white/50"
        style={{ animationDelay: "1000ms" }}
      >
        <span className="text-[10px] uppercase tracking-[0.2em]">Scroll</span>
        <span className="h-9 w-px animate-glow-pulse bg-gradient-to-b from-white/60 to-transparent" />
      </div>
    </section>
  );
}
