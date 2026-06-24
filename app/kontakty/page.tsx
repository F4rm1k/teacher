import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Script from "next/script";
import { siteConfig, clientData } from "@/lib/site";
import ContactCTA from "@/components/contact/ContactCTA";
import FAQSchema from "@/components/seo/FAQSchema";
import BreadcrumbSchema from "@/components/seo/BreadcrumbSchema";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import FAQAccordion from "@/components/ui/FAQAccordion";

const SITE_URL = siteConfig.brand.site_url ?? "https://example.com";
const PAGE_URL = `${SITE_URL}/kontakty`;

export const metadata: Metadata = {
  title: {
    absolute:
      "Контакты репетитора по математике Артёма Чернова | Записаться",
  },
  description:
    "Связаться с репетитором по математике Артёмом Черновым: Telegram @l4gh7. Напишите - и договоримся о пробном уроке ЕГЭ. Артём отвечает в течение дня.",
  alternates: {
    canonical: PAGE_URL,
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Связаться с репетитором по математике Артёмом Черновым",
    description:
      "Единственный канал записи - Telegram @l4gh7. Пишите прямо сейчас: обсудим цели, формат и начнём с бесплатного пробного урока по математике ЕГЭ.",
    url: PAGE_URL,
    siteName: "Артём Чернов - репетитор по математике",
    locale: "ru_RU",
    type: "website",
    images: [
      {
        url: `${SITE_URL}/opengraph-image`,
        width: 1200,
        height: 630,
        alt: "Артём Чернов - репетитор по математике, контакты для записи",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Связаться с репетитором по математике Артёмом Черновым",
    description:
      "Telegram @l4gh7 - пишите прямо сейчас. Бесплатный пробный урок, действующий эксперт ЕГЭ.",
    images: [
      {
        url: `${SITE_URL}/opengraph-image`,
        alt: "Артём Чернов - репетитор по математике, контакты для записи",
      },
    ],
  },
  other: {
    "theme-color": siteConfig.brand.colors.primary,
  },
};

const faqItems = [
  {
    question: "Как долго ждать ответа после сообщения в Telegram?",
    answer:
      "Артём отвечает, как правило, в тот же день. Если написали вечером или в выходной - ответ придёт утром следующего дня.",
  },
  {
    question: "Что написать в первом сообщении?",
    answer:
      "Достаточно сообщить: в каком классе ученик (10 или 11), какой уровень ЕГЭ интересует (профиль или база) и примерный целевой балл. Артём ответит и предложит время для пробного урока.",
  },
  {
    question: "Пробный урок ни к чему не обязывает?",
    answer:
      "Верно. Первый урок бесплатный и ни к чему не обязывает. Если формат, подход и расписание подошли - договариваемся о регулярных занятиях. Если нет - спасибо за знакомство, без каких-либо условий.",
  },
  {
    question: "Принимаете ли учеников из регионов, не только из Москвы?",
    answer:
      "Да, все занятия проходят онлайн. Ученики из любой точки России могут заниматься - без ограничений по городу.",
  },
];

export default function KontaktyPage() {
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: clientData.brand.person_full_name,
    jobTitle: "Репетитор по математике, действующий эксперт ЕГЭ",
    url: SITE_URL,
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "Запись на занятия",
      url: siteConfig.contact.telegram_url,
      availableLanguage: "Russian",
    },
    sameAs: siteConfig.social.sameAs,
  };

  return (
    <>
      <Script
        id="person-contact-ld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />
      <FAQSchema items={faqItems} />
      <BreadcrumbSchema
        items={[
          { name: "Главная", href: "/" },
          { name: "Контакты", href: "/kontakty" },
        ]}
      />
      <Header />
      <main id="main-content">

        {/* Hero */}
        <section className="bg-brand-surface py-12 md:py-16">
          <div
            className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8"
            data-animate
          >
            <nav aria-label="Путь к странице" className="mb-6">
              <ol className="flex flex-wrap items-center gap-1.5 text-sm text-brand-text-muted">
                <li>
                  <Link
                    href="/"
                    className="hover:text-brand-primary transition-colors"
                  >
                    Главная
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li
                  className="text-brand-primary font-medium"
                  aria-current="page"
                >
                  Контакты
                </li>
              </ol>
            </nav>
            <h1 className="font-heading font-bold text-3xl md:text-4xl text-brand-dark mb-4 leading-tight">
              Связаться с репетитором по математике Артёмом Черновым
            </h1>
            <p className="text-brand-text-muted text-lg leading-relaxed mb-8">
              Артём принимает новых учеников на подготовку к ЕГЭ по
              математике: профильный и базовый уровень, 10-11 класс. Единственный
              канал записи - Telegram. Пишите напрямую, договариваемся в чате.
            </p>
            <ContactCTA
              label="Написать в Telegram"
              message="Здравствуйте! Хочу записаться на занятия по математике."
              size="lg"
            />
          </div>
        </section>

        {/* Trust bar */}
        <section className="border-y border-brand-border bg-white py-5">
          <div
            className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8"
            data-animate
          >
            <ul className="flex flex-wrap justify-center gap-x-8 gap-y-3 text-sm text-brand-text-muted">
              {[
                "Действующий эксперт ЕГЭ по математике",
                "6 лет, 300+ учеников",
                "Средний балл ЕГЭ-2026: 86,8",
                "Пробный урок бесплатно",
              ].map((text) => (
                <li key={text} className="flex items-center gap-2">
                  <svg
                    className="text-brand-success shrink-0"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M20 6L9 17l-5-5" />
                  </svg>
                  {text}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Main contact block */}
        <section className="py-12 md:py-16 bg-white">
          <div
            className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8"
            data-animate
          >
            <h2 className="font-heading font-bold text-2xl md:text-3xl text-brand-dark mb-6 text-center">
              Написать в Telegram
            </h2>
            <div className="bg-brand-surface rounded-2xl border border-brand-border p-8 md:p-10 text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-[#229ED9]/10 mb-5">
                <svg
                  width="32"
                  height="32"
                  viewBox="0 0 24 24"
                  fill="#229ED9"
                  aria-hidden="true"
                >
                  <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.894 8.221-1.97 9.28c-.145.658-.537.818-1.084.508l-3-2.21-1.447 1.394c-.16.16-.295.295-.605.295l.213-3.053 5.56-5.023c.242-.213-.054-.333-.373-.12L7.16 13.67l-2.965-.924c-.645-.204-.657-.645.136-.953l11.57-4.461c.537-.194 1.006.131.993.889z" />
                </svg>
              </div>
              <p className="text-brand-text-muted mb-1 text-sm font-medium uppercase tracking-wide">
                Telegram
              </p>
              <a
                href={siteConfig.contact.telegram_url}
                target="_blank"
                rel="noopener noreferrer"
                className="font-heading font-bold text-2xl md:text-3xl text-brand-primary hover:underline block mb-6"
                aria-label="Написать репетитору в Telegram @l4gh7"
              >
                @l4gh7
              </a>
              <ContactCTA
                label="Написать в Telegram"
                message="Здравствуйте! Хочу записаться на занятия по математике."
                size="lg"
              />
              <p className="text-brand-text-muted text-sm mt-4">
                Артём отвечает в течение дня
              </p>
            </div>
          </div>
        </section>

        {/* What to write */}
        <section className="py-12 md:py-14 bg-brand-surface">
          <div
            className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8"
            data-animate
          >
            <h2 className="font-heading font-bold text-2xl md:text-3xl text-brand-dark mb-8">
              Что написать в первом сообщении
            </h2>
            <ol className="space-y-5">
              {[
                {
                  num: "1",
                  title: "Класс",
                  text: "В каком классе ученик: 10 или 11.",
                },
                {
                  num: "2",
                  title: "Уровень ЕГЭ",
                  text: "Профильная или базовая математика.",
                },
                {
                  num: "3",
                  title: "Цель",
                  text: "Целевой балл или конкретный вуз, куда планирует поступить ученик.",
                },
                {
                  num: "4",
                  title: "Удобное время",
                  text: "Когда удобно провести пробный урок - можно уточнить уже в переписке.",
                },
              ].map((item) => (
                <li key={item.num} className="flex gap-4 items-start">
                  <span className="shrink-0 w-9 h-9 rounded-full bg-brand-primary text-white text-sm font-bold flex items-center justify-center mt-0.5">
                    {item.num}
                  </span>
                  <div>
                    <p className="font-heading font-semibold text-brand-dark mb-0.5">
                      {item.title}
                    </p>
                    <p className="text-brand-text-muted leading-relaxed text-sm">
                      {item.text}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
            <p className="mt-8 text-sm text-brand-text-muted bg-white rounded-xl border border-brand-border p-4">
              Не знаете с чего начать? Напишите просто: «Здравствуйте, интересует
              подготовка к ЕГЭ по математике». Артём задаст нужные вопросы сам.
            </p>
          </div>
        </section>

        {/* Trial lesson highlight */}
        <section className="py-12 md:py-14 bg-white">
          <div
            className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8"
            data-animate
          >
            <h2 className="font-heading font-bold text-2xl md:text-3xl text-brand-dark mb-6">
              Первый урок - бесплатно
            </h2>
            <div className="bg-[#FFF4EB] border border-brand-accent/30 rounded-2xl p-6 md:p-8">
              <p className="text-brand-text-muted leading-relaxed mb-5">
                Пробный урок нужен для знакомства: Артём разбирает текущий
                уровень ученика по математике, обсуждает с родителями цели и
                формат, предлагает расписание. После пробного ученик и родитель
                принимают решение сами - никакого давления.
              </p>
              <ul className="space-y-2.5 text-sm text-brand-text-muted mb-6">
                {[
                  "Разбор текущего уровня знаний по математике",
                  "Обсуждение цели: профиль или база, целевой балл, вуз",
                  "Выбор формата: индивидуально или мини-группа 3-5 человек",
                  "Согласование расписания и условий занятий",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <svg
                      className="text-brand-success shrink-0 mt-0.5"
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M20 6L9 17l-5-5" />
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>
              <ContactCTA
                label="Записаться на пробный урок"
                message="Здравствуйте! Хочу записаться на бесплатный пробный урок по математике."
                size="md"
              />
            </div>
          </div>
        </section>

        {/* Avito block */}
        <section className="py-12 md:py-14 bg-brand-surface">
          <div
            className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8"
            data-animate
          >
            <h2 className="font-heading font-bold text-2xl md:text-3xl text-brand-dark mb-4">
              Отзывы на Авито
            </h2>
            <p className="text-brand-text-muted leading-relaxed mb-6">
              Текстовые отзывы родителей и учеников о занятиях по математике
              собраны в профиле на Авито. Там же можно посмотреть историю
              объявлений и оценки от реальных клиентов.
            </p>
            <a
              href={siteConfig.social.avito ?? "#"}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-brand-border bg-white text-brand-text-muted hover:text-brand-primary hover:border-brand-primary transition-colors font-medium text-sm"
              aria-label="Открыть профиль Артёма Чернова на Авито"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6" />
                <polyline points="15 3 21 3 21 9" />
                <line x1="10" y1="14" x2="21" y2="3" />
              </svg>
              Посмотреть профиль на Авито
            </a>
            <p className="text-sm text-brand-text-muted mt-4">
              Для записи на занятия - только Telegram. Авито служит площадкой
              для чтения отзывов, новые заявки через него не принимаются.
            </p>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-14 md:py-16 bg-white" id="faq">
          <div
            className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8"
            data-animate
          >
            <h2 className="font-heading font-bold text-2xl md:text-3xl text-brand-dark text-center mb-10">
              Частые вопросы
            </h2>
            <FAQAccordion items={faqItems} bgWhite={false} />
          </div>
        </section>

        {/* About Artёm card */}
        <section className="py-12 md:py-14 bg-brand-surface">
          <div
            className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8"
            data-animate
          >
            <div className="bg-white rounded-2xl border border-brand-border p-6 md:p-8 flex flex-col sm:flex-row gap-6 items-start">
              <Image
                src={siteConfig.images.portrait_formal}
                alt="Артём Чернов - репетитор по математике ЕГЭ онлайн"
                width={96}
                height={96}
                className="rounded-xl object-cover shrink-0"
                priority
              />
              <div>
                <p className="font-heading font-bold text-xl text-brand-dark mb-1">
                  {clientData.brand.person_full_name}
                </p>
                <p className="text-brand-accent font-medium text-sm mb-3">
                  Действующий эксперт ЕГЭ по математике
                </p>
                <p className="text-brand-text-muted text-sm leading-relaxed mb-4">
                  6 лет подготовки к ЕГЭ. Сам сдал профильную математику на
                  100 и 98 баллов. Призёр Всероссийской олимпиады по математике
                  (2020). ЕГЭ-2026: 56 учеников, средний балл 86,8.
                </p>
                <div className="flex flex-wrap gap-4 text-sm">
                  <Link
                    href="/o-repetitore"
                    className="text-brand-primary hover:underline font-medium"
                  >
                    Подробнее об Артёме
                  </Link>
                  <Link
                    href="/otzyvy"
                    className="text-brand-primary hover:underline font-medium"
                  >
                    Видеоотзывы родителей
                  </Link>
                  <Link
                    href="/kejsy"
                    className="text-brand-primary hover:underline font-medium"
                  >
                    Результаты учеников
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="py-14 md:py-16 bg-brand-dark text-white">
          <div
            className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
            data-animate
          >
            <h2 className="font-heading font-bold text-2xl md:text-3xl mb-4">
              Готовы начать подготовку к ЕГЭ?
            </h2>
            <p className="text-white/70 text-lg leading-relaxed mb-8">
              Напишите в Telegram прямо сейчас. Первый урок бесплатный и ни к
              чему не обязывает. Артём ответит и предложит удобное время.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <ContactCTA
                label="Написать в Telegram"
                message="Здравствуйте! Хочу записаться на занятия по математике ЕГЭ."
                size="lg"
                variant="primary"
              />
              <Link
                href="/ege/profil"
                className="inline-flex items-center justify-center px-8 py-4 text-lg font-body font-medium rounded-lg border border-white/30 text-white hover:bg-white/10 transition-colors focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-brand-dark"
              >
                Подготовка к ЕГЭ профиль
              </Link>
            </div>
          </div>
        </section>

      </main>
      <Footer />
    </>
  );
}
