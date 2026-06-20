import type { Metadata, Viewport } from "next";
import { Manrope, Inter } from "next/font/google";
import "./globals.css";
import siteConfig from "@/config/site.config.json";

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
const defaultTitle = `Репетитор по математике онлайн - ЕГЭ, ОГЭ | ${personName}`;
const defaultDescription =
  "Онлайн-репетитор по математике. Подготовка к ЕГЭ профиль и база, ОГЭ. Действующий эксперт ЕГЭ, призёр Всероссийской олимпиады. Мини-группы и индивидуально.";

export const metadata: Metadata = {
  title: {
    template: `%s | ${personName} - репетитор по математике`,
    default: defaultTitle,
  },
  description: defaultDescription,
  metadataBase: siteConfig.brand.site_url
    ? new URL(siteConfig.brand.site_url)
    : undefined,
  openGraph: {
    type: "website",
    locale: "ru_RU",
    siteName: `${personName} - репетитор по математике`,
    title: defaultTitle,
    description: defaultDescription,
    images: [
      {
        url: siteConfig.images.og_default,
        width: 1200,
        height: 630,
        alt: `${personName} - репетитор по математике`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description: defaultDescription,
    images: [
      {
        url: siteConfig.images.twitter_default,
        alt: `${personName} - репетитор по математике`,
      },
    ],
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
  ...(siteConfig.search_engines.yandex_verification && {
    other: {
      "yandex-verification": siteConfig.search_engines.yandex_verification,
    },
  }),
  ...(siteConfig.search_engines.google_verification && {
    verification: {
      google: siteConfig.search_engines.google_verification,
    },
  }),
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
    <html
      lang="ru"
      className={`${manrope.variable} ${inter.variable} h-full`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground antialiased font-body">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-brand-primary focus:text-white focus:rounded focus:outline-none"
        >
          Перейти к содержимому
        </a>
        {children}
      </body>
    </html>
  );
}
