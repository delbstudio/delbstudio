import type { Metadata } from "next";
import { PortfolioIntroSection } from "@/components/sections/PortfolioIntroSection";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Work",
  description:
    "DELB Studio is early-stage — here's what a project with us actually involves while our public case studies are still being built.",
};

export default function PortfolioPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Work", path: "/portfolio" },
        ])}
      />
      <div className="h-24 md:h-32" aria-hidden />
      <PortfolioIntroSection />
    </>
  );
}
