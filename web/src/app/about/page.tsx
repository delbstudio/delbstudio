import type { Metadata } from "next";
import { IntroSection } from "@/components/sections/IntroSection";
import { PhilosophySection } from "@/components/sections/PhilosophySection";
import { MissionVisionSection } from "@/components/sections/MissionVisionSection";
import { CoreValuesSection } from "@/components/sections/CoreValuesSection";
import { FounderSection } from "@/components/sections/FounderSection";
import { WorkingPrinciplesSection } from "@/components/sections/WorkingPrinciplesSection";
import { WhyChooseUsSection } from "@/components/sections/WhyChooseUsSection";
import { IndustriesSection } from "@/components/sections/IndustriesSection";
import { FutureVisionSection } from "@/components/sections/FutureVisionSection";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  title: "About",
  description:
    "DELB Studio is a founder-led creative technology studio handling design, development, and marketing under one roof.",
};

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ])}
      />
      <div className="h-24 md:h-32" aria-hidden />
      <IntroSection />
      <PhilosophySection />
      <MissionVisionSection />
      <CoreValuesSection />
      <FounderSection />
      <WorkingPrinciplesSection />
      <WhyChooseUsSection />
      <IndustriesSection />
      <FutureVisionSection />
    </>
  );
}
