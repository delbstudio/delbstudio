import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";

const routes = ["", "/about", "/services", "/process", "/portfolio", "/contact"];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((route) => ({
    url: `${SITE_URL}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: route === "" ? 1 : 0.8,
  }));
}
