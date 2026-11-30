import type { MetadataRoute } from "next";
import { headers } from "next/headers";
import { isPreviewHost, requestOrigin } from "@/lib/request-origin";

export default async function robots(): Promise<MetadataRoute.Robots> {
  const headerList = await headers();
  if (isPreviewHost(headerList)) {
    return {
      rules: {
        userAgent: "*",
        disallow: "/",
      },
    };
  }

  const origin = requestOrigin(headerList);
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: [
        "/header-options",
        "/hero-options",
        "/look-options",
        "/page-directions",
        "/team-options",
        "/treatments-options",
        "/api/",
      ],
    },
    sitemap: `${origin}/sitemap.xml`,
    host: origin,
  };
}
