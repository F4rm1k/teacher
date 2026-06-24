import type { Metadata, Viewport } from "next";
import { Manrope, Inter } from "next/font/google";
import "./globals.css";
import siteConfig from "@/config/site.config.json";
import SectionAnimator from "@/components/ui/SectionAnimator";

const manrope = Manrope({
  variable: "--font-heading",
  subsets: ["latin", "cyrillic"],
  display: "swap",
  weight: ["700", "800"],
  preload: true,
});

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin", "cyrillic"],
  display: "swap",
  weight: ["400", "500"],
  preload: true,
});

const personName = siteConfig.brand.person_name_short;
const siteUrl = siteConfig.brand.site_url;
const defaultTitle = `Репетитор по математике онлайн: подготовка к ЕГЭ | ${personName}`;
const defaultDescription =
  "Онлайн-репетитор по математике. Подготовка к ЕГЭ профиль и база. Действующий эксперт ЕГЭ, призёр Всероссийской олимпиады. Мини-группы и индивидуально.";

const yandexToken = siteConfig.search_engines.yandex_verification;
const googleToken = siteConfig.search_engines.google_verification;

export const metadata: Metadata = {
  title: {
    template: `%s | ${personName} - репетитор по математике`,
    default: defaultTitle,
  },
  description: defaultDescription,
  ...(siteUrl ? { metadataBase: new URL(siteUrl) } : {}),
  openGraph: {
    type: "website",
    locale: "ru_RU",
    siteName: `${personName} - репетитор по математике`,
    title: defaultTitle,
    description: defaultDescription,
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description: defaultDescription,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  ...(yandexToken
    ? { other: { "yandex-verification": yandexToken } }
    : {}),
  ...(googleToken ? { verification: { google: googleToken } } : {}),
};

export const viewport: Viewport = {
  themeColor: siteConfig.brand.theme_color,
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" className={`${manrope.variable} ${inter.variable} h-full`}>
      <body className="min-h-full flex flex-col bg-background text-foreground antialiased font-body">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-brand-primary focus:text-white focus:rounded focus:outline-none"
        >
          Перейти к содержимому
        </a>
        <SectionAnimator />
        {children}
      </body>
    </html>
  );
}
