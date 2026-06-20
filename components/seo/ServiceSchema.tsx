import JsonLd from "./JsonLd";
import siteConfig from "@/config/site.config.json";

interface ServiceSchemaProps {
  name: string;
  description: string;
  url: string;
  price?: string;
  priceCurrency?: string;
}

export default function ServiceSchema({
  name,
  description,
  url,
  price,
  priceCurrency = "RUB",
}: ServiceSchemaProps) {
  const siteUrl = siteConfig.brand.site_url ?? "https://example.com";

  const data: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    url: `${siteUrl}${url}`,
    provider: {
      "@type": "Person",
      name: siteConfig.brand.person_full_name,
      url: siteUrl,
    },
    areaServed: {
      "@type": "Country",
      name: "Россия",
    },
    serviceType: "Образовательные услуги",
    availableChannel: {
      "@type": "ServiceChannel",
      serviceType: "Онлайн",
    },
  };

  if (price) {
    data.offers = {
      "@type": "Offer",
      price,
      priceCurrency,
      availability: "https://schema.org/InStock",
    };
  }

  return <JsonLd data={data} />;
}
