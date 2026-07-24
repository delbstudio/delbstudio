import { HeroSection } from "@/components/sections/HeroSection";
import { TechStackBanner } from "@/components/sections/TechStackBanner";
import { StudioIntroSection } from "@/components/sections/StudioIntroSection";
import { ProblemSolutionSection } from "@/components/sections/ProblemSolutionSection";
import { ServicesOverviewSection } from "@/components/sections/ServicesOverviewSection";
import { ProcessPreviewSection } from "@/components/sections/ProcessPreviewSection";
import { WorkPreviewSection } from "@/components/sections/WorkPreviewSection";
import { FounderPreviewSection } from "@/components/sections/FounderPreviewSection";
import { FaqPreviewSection } from "@/components/sections/FaqPreviewSection";
import { CtaSection } from "@/components/sections/CtaSection";

export default function Home() {
  return (
    <>
      <HeroSection />
      <TechStackBanner />
      <StudioIntroSection />
      <ProblemSolutionSection />
      <ServicesOverviewSection />
      <ProcessPreviewSection />
      <WorkPreviewSection />
      <FounderPreviewSection />
      <FaqPreviewSection />
      <CtaSection />
    </>
  );
}
