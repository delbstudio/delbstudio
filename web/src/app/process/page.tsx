import type { Metadata } from "next";
import { ProcessStack } from "@/components/sections/ProcessStack";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Process",
  description:
    "How DELB Studio takes a project from first conversation to launch and beyond — discovery, research, strategy, design, development, testing, and support.",
};

export default function ProcessPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Process", path: "/process" },
        ])}
      />
      <div className="h-12 md:h-16" aria-hidden />
      <ProcessStack />
    </>
  );
}
