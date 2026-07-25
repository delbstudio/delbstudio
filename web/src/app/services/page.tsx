import type { Metadata } from "next";
import { ServiceMatrixSection } from "@/components/sections/ServiceMatrixSection";
import { TechNetworkSection } from "@/components/sections/TechNetworkSection";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd, serviceJsonLd } from "@/lib/seo";
import { serviceCategories } from "@/data/services";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Design, video, website development, mobile apps, software development, and marketing — everything DELB Studio handles under one roof.",
};

export default function ServicesPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
        ])}
      />
      <JsonLd
        data={serviceJsonLd(
          serviceCategories.map((s) => ({
            title: s.title,
            description: s.description,
          })),
        )}
      />
      <div className="h-12 md:h-16" aria-hidden />
      <ServiceMatrixSection />
      <TechNetworkSection />
    </>
  );
}
