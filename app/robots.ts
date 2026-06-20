import type { MetadataRoute } from "next";
import siteConfig from "@/config/site.config.json";

export const dynamic = "force-static";

const siteUrl = siteConfig.brand.site_url ?? "https://example.com";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/"],
      },
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
