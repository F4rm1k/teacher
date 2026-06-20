import JsonLd from "./JsonLd";
import siteConfig from "@/config/site.config.json";

export default function PersonSchema() {
  const data = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: siteConfig.brand.person_full_name,
    jobTitle: "Репетитор по математике",
    url: siteConfig.brand.site_url ?? undefined,
    sameAs: siteConfig.social.sameAs.filter(Boolean),
    knowsAbout: [
      "Математика",
      "ЕГЭ по математике",
      "ОГЭ по математике",
      "Подготовка к экзаменам",
    ],
    hasCredential: [
      {
        "@type": "EducationalOccupationalCredential",
        name: "Учитель математики",
        credentialCategory: "degree",
        recognizedBy: {
          "@type": "Organization",
          name: "ЧОУ ДПО Академия ПК и ПП",
        },
      },
      {
        "@type": "EducationalOccupationalCredential",
        name: "Подготовка экспертов по проверке экзаменационных работ ЕГЭ по математике",
        credentialCategory: "certificate",
        recognizedBy: {
          "@type": "Organization",
          name: "ЧОУ ДПО Академия ПК и ПП",
        },
      },
    ],
  };

  return <JsonLd data={data} />;
}
