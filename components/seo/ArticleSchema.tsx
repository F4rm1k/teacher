import JsonLd from "./JsonLd";
import siteConfig from "@/config/site.config.json";

interface ArticleSchemaProps {
  title: string;
  description: string;
  url: string;
  datePublished: string;
  dateModified?: string;
  imageUrl?: string;
}

export default function ArticleSchema({
  title,
  description,
  url,
  datePublished,
  dateModified,
  imageUrl,
}: ArticleSchemaProps) {
  const siteUrl = siteConfig.brand.site_url ?? "https://example.com";

  const data: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description,
    url: `${siteUrl}${url}`,
    datePublished,
    dateModified: dateModified ?? datePublished,
    author: {
      "@type": "Person",
      name: siteConfig.brand.person_full_name,
      url: siteUrl,
    },
    publisher: {
      "@type": "Person",
      name: siteConfig.brand.person_full_name,
      url: siteUrl,
    },
  };

  if (imageUrl) {
    data.image = {
      "@type": "ImageObject",
      url: imageUrl.startsWith("http") ? imageUrl : `${siteUrl}${imageUrl}`,
    };
  }

  return <JsonLd data={data} />;
}
