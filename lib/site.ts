import siteConfigRaw from "@/config/site.config.json";
import clientRaw from "@/data/client.json";
import servicesRaw from "@/data/services.json";
import faqRaw from "@/data/faq.json";
import reviewsRaw from "@/data/reviews.json";
import casesRaw from "@/data/cases.json";

export const siteConfig = siteConfigRaw as typeof siteConfigRaw;
export const clientData = clientRaw as typeof clientRaw;
export const servicesData = servicesRaw as typeof servicesRaw;
export const faqData = faqRaw as typeof faqRaw;
export const reviewsData = reviewsRaw as typeof reviewsRaw;
export const casesData = casesRaw as typeof casesRaw;

export const SITE_NAME = `${siteConfig.brand.person_name_short} — репетитор по математике`;
export const TELEGRAM_URL = siteConfig.contact.telegram_url;
export const TELEGRAM_USERNAME = siteConfig.contact.telegram_username;
export const AVITO_URL = siteConfig.social.avito ?? undefined;

export function buildPageTitle(pageTitle: string) {
  return `${pageTitle} | ${siteConfig.brand.person_name_short} - репетитор по математике`;
}

export function getTelegramCTAUrl(message?: string) {
  const text = message ?? siteConfig.contact.cta_messages.telegram_prefill;
  return `https://t.me/${TELEGRAM_USERNAME}?text=${encodeURIComponent(text)}`;
}
