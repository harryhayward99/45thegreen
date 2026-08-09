import type { MetadataRoute } from "next";
import { site } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/treatments",
    "/treatments/implants",
    "/treatments/cosmetic",
    "/treatments/emergencies",
    "/fees",
    "/team",
    "/reviews",
    "/faq",
    "/contact",
    "/privacy-policy",
    "/accessibility-statement",
  ];

  return routes.map((route) => ({
    url: `${site.url}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.7,
  }));
}
