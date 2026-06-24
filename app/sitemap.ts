import type { MetadataRoute } from "next";
import siteConfig from "@/config/site.config.json";

export const dynamic = "force-static";

const siteUrl = siteConfig.brand.site_url ?? "https://example.com";

const staticRoutes: Array<{
  url: string;
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
  priority: number;
}> = [
  { url: "/", changeFrequency: "monthly", priority: 1.0 },
  { url: "/ege/profil", changeFrequency: "monthly", priority: 0.9 },
  { url: "/ege/baza", changeFrequency: "monthly", priority: 0.9 },
  { url: "/o-repetitore", changeFrequency: "monthly", priority: 0.8 },
  { url: "/tseny", changeFrequency: "monthly", priority: 0.8 },
  { url: "/otzyvy", changeFrequency: "monthly", priority: 0.8 },
  { url: "/kejsy", changeFrequency: "monthly", priority: 0.8 },
  { url: "/voprosy", changeFrequency: "monthly", priority: 0.7 },
  { url: "/kontakty", changeFrequency: "yearly", priority: 0.6 },
  { url: "/probnyj-urok", changeFrequency: "monthly", priority: 0.9 },
  { url: "/ege/zadaniya", changeFrequency: "monthly", priority: 0.8 },
  { url: "/ege/zadaniya-baza", changeFrequency: "monthly", priority: 0.8 },
  { url: "/ege/temy", changeFrequency: "monthly", priority: 0.8 },
  { url: "/blog", changeFrequency: "weekly", priority: 0.7 },
  { url: "/materialy", changeFrequency: "monthly", priority: 0.7 },
  { url: "/ege/zadaniya/11", changeFrequency: "monthly", priority: 0.7 },
  { url: "/ege/zadaniya/13", changeFrequency: "monthly", priority: 0.7 },
  { url: "/blog/skolko-ballov-ege-matematika-profil", changeFrequency: "monthly", priority: 0.7 },
  { url: "/ege/temy/metod-ratsionalizatsii", changeFrequency: "monthly", priority: 0.7 },
  { url: "/ege/temy/metod-intervalov", changeFrequency: "monthly", priority: 0.7 },
  { url: "/ege/temy/proizvodnaya", changeFrequency: "monthly", priority: 0.7 },
  { url: "/ege/zadaniya/16", changeFrequency: "monthly", priority: 0.7 },
  { url: "/ege/zadaniya/19", changeFrequency: "monthly", priority: 0.7 },
  { url: "/ege/temy/logarifmy", changeFrequency: "monthly", priority: 0.7 },
  { url: "/ege/temy/trigonometriya", changeFrequency: "monthly", priority: 0.7 },
  { url: "/ege/zadaniya/1", changeFrequency: "monthly", priority: 0.7 },
  { url: "/ege/zadaniya/2", changeFrequency: "monthly", priority: 0.7 },
  { url: "/ege/zadaniya/3", changeFrequency: "monthly", priority: 0.7 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return staticRoutes.map(({ url, changeFrequency, priority }) => ({
    url: `${siteUrl}${url}`,
    lastModified: now,
    changeFrequency,
    priority,
  }));
}
