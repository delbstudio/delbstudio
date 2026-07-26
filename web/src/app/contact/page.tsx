import type { Metadata } from "next";
import { ContactBentoSection } from "@/components/sections/ContactBentoSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { CtaSection } from "@/components/sections/CtaSection";
import { faqItems } from "@/data/faq";
import { breadcrumbJsonLd, faqJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Tell DELB Studio about your project — email hello@delbstudio.com or send a brief and we'll reply within a business day.",
};

export default function ContactPage() {
  return (
    <>
      <JsonLd data={faqJsonLd(faqItems)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ])}
      />
      <div className="h-12 md:h-16" aria-hidden />
      <ContactBentoSection />
      <FaqSection />
      <CtaSection headingLevel="h2" />
    </>
  );
}
