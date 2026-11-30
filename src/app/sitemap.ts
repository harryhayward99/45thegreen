import type { MetadataRoute } from "next";
import { headers } from "next/headers";
import { requestOrigin } from "@/lib/request-origin";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const origin = requestOrigin(await headers());
  const routes: { path: string; priority: number; changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"] }[] = [
    { path: "", priority: 1, changeFrequency: "weekly" },
    { path: "/treatments", priority: 0.9, changeFrequency: "monthly" },
    { path: "/treatments/general", priority: 0.8, changeFrequency: "monthly" },
    { path: "/treatments/restorative", priority: 0.8, changeFrequency: "monthly" },
    { path: "/treatments/implants", priority: 0.8, changeFrequency: "monthly" },
    { path: "/treatments/cosmetic", priority: 0.8, changeFrequency: "monthly" },
    { path: "/treatments/family", priority: 0.8, changeFrequency: "monthly" },
    { path: "/treatments/emergencies", priority: 0.8, changeFrequency: "monthly" },
    { path: "/treatments/denplan", priority: 0.8, changeFrequency: "monthly" },
    { path: "/fees", priority: 0.85, changeFrequency: "monthly" },
    { path: "/team", priority: 0.8, changeFrequency: "monthly" },
    { path: "/reviews", priority: 0.7, changeFrequency: "monthly" },
    { path: "/faq", priority: 0.7, changeFrequency: "monthly" },
    { path: "/contact", priority: 0.9, changeFrequency: "monthly" },
    { path: "/privacy-policy", priority: 0.3, changeFrequency: "yearly" },
    { path: "/accessibility-statement", priority: 0.3, changeFrequency: "yearly" },
  ];

  const now = new Date();

  return routes.map((route) => ({
    url: `${origin}${route.path}`,
    lastModified: now,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
