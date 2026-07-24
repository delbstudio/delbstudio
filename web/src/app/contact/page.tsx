import type { Metadata } from "next";
import { ContactFormSection } from "@/components/sections/ContactFormSection";
import { ContactExpectationsSection } from "@/components/sections/ContactExpectationsSection";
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
      <div className="h-24 md:h-32" aria-hidden />
      <ContactFormSection />
      <ContactExpectationsSection />
      <FaqSection />
      <CtaSection headingLevel="h2" />
    </>
  );
}
