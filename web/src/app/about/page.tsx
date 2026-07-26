import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd } from "@/lib/seo";

// New Elite Sections
import { CinematicAboutHero } from "@/components/sections/about/CinematicAboutHero";
import { GaplessDNABento } from "@/components/sections/about/GaplessDNABento";
import { PinnedPhilosophy } from "@/components/sections/about/PinnedPhilosophy";
import { CtaSection } from "@/components/sections/CtaSection";

export const metadata: Metadata = {
  title: "About",
  description:
    "DELB Studio is a founder-led creative technology studio handling design, development, and marketing under one roof.",
};

export default function AboutPage() {
  return (
    <main className="overflow-x-hidden w-full max-w-full bg-background selection:bg-white/20 selection:text-white">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ])}
      />
      
      {/* 1. Attention: Cinematic Hero */}
      <CinematicAboutHero />

      {/* 2. Interest: The DNA Bento (Core Values + Principles) */}
      <GaplessDNABento />

      {/* 3. Desire: Pinned Scroll Philosophy & Founder */}
      <PinnedPhilosophy />

      {/* 4. Action: Massive CTA */}
      <CtaSection />
    </main>
  );
}
