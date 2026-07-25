import { HeroSection } from "@/components/sections/HeroSection";
import { HomeValueProp } from "@/components/sections/home/HomeValueProp";
import { HomeServicesGrid } from "@/components/sections/home/HomeServicesGrid";
import { HomeProofTeaser } from "@/components/sections/home/HomeProofTeaser";
import { HomeFounderTrust } from "@/components/sections/home/HomeFounderTrust";
import { CtaSection } from "@/components/sections/CtaSection";

export default function Home() {
  return (
    <>
      <HeroSection />
      <HomeValueProp />
      <HomeServicesGrid />
      <HomeProofTeaser />
      <HomeFounderTrust />
      <CtaSection />
    </>
  );
}
