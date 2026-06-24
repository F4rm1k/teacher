import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  siteConfig,
  clientData,
  servicesData,
  TELEGRAM_USERNAME,
} from "@/lib/site";
import ContactCTA from "@/components/contact/ContactCTA";
import JsonLd from "@/components/seo/JsonLd";
import FAQSchema from "@/components/seo/FAQSchema";
import BreadcrumbSchema from "@/components/seo/BreadcrumbSchema";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import FAQAccordion from "@/components/ui/FAQAccordion";

const SITE_URL = siteConfig.brand.site_url ?? "https://example.com";
const PAGE_URL = `${SITE_URL}/tseny`;

export const metadata: Metadata = {
  title: {
    absolute: "Сколько стоит репетитор по математике | Цены | Артём Чернов",
  },
  description:
    "Стоимость занятий репетитора по математике ЕГЭ онлайн: 5000 руб./60 мин. индивидуально, 1660 руб./60 мин. в мини-группе. Пробный урок бесплатно.",
  alternates: {
    canonical: PAGE_URL,
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Цены на занятия по математике ЕГЭ | Артём Чернов",
    description:
      "Индивидуально 5000 руб./60 мин., мини-группа 3-5 человек 1660 руб./60 мин. Действующий эксперт ЕГЭ, средний балл учеников 86,8 за ЕГЭ-2026. Пробный урок бесплатно.",
    url: PAGE_URL,
    siteName: "Артём Чернов - репетитор по математике",
    locale: "ru_RU",
    type: "website",
    images: [
      {
        url: `${SITE_URL}/opengraph-image`,
        width: 1200,
        height: 630,
        alt: "Артём Чернов - стоимость занятий с репетитором по математике",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Цены на занятия по математике ЕГЭ | Артём Чернов",
    description:
      "Индивидуально 5000 руб./60 мин., мини-группа 1660 руб./60 мин. Средний балл учеников 86,8. Пробный урок бесплатно.",
    images: [
      {
        url: `${SITE_URL}/opengraph-image`,
        alt: "Артём Чернов - стоимость занятий с репетитором по математике",
      },
    ],
  },
  other: {
    "theme-color": siteConfig.brand.colors.primary,
  },
};

const faqItems = [
  {
    question: "Сколько стоит занятие с репетитором по математике?",
    answer:
      "Индивидуальное занятие - 5 000 руб./60 мин. Занятие в мини-группе 3-5 человек - 1 660 руб./60 мин. Цена одинакова для профильного и базового ЕГЭ. Стандартная длительность - 60 минут; при желании можно выбрать 90 или 120 мин.",
  },
  {
    question: "Есть ли скидки, пакеты или абонемент?",
    answer:
      "Скидок за абонемент нет. Занятия оплачиваются по факту, картой. Договор составляется по запросу. Условия переносов и отмен занятий обсуждаются на пробном уроке.",
  },
  {
    question: "Чем обоснована стоимость занятий выше средней по рынку?",
    answer:
      "Артём - действующий эксперт ЕГЭ по математике, который сам сдавал профильный экзамен на 100 и 98 баллов. Средний балл 56 учеников на ЕГЭ-2026 - 86,8. В стоимость включены: проверка домашних заданий до урока, записи всех занятий, таблица прогресса по каждому заданию, отчёты родителям.",
  },
  {
    question: "Как проходит пробный урок и сколько он стоит?",
    answer:
      "Пробный урок бесплатный. Разбираем одну тему, оцениваем текущий уровень и намечаем план подготовки. Обсуждаем формат, условия и сроки. Никаких обязательств: если формат не подойдёт, просто не продолжаем. Запись через Telegram @" +
      TELEGRAM_USERNAME +
      ".",
  },
];

const pricingSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Подготовка к ЕГЭ по математике онлайн",
  description:
    "Онлайн-занятия по профильной и базовой математике ЕГЭ с действующим экспертом ЕГЭ. Форматы: индивидуально и мини-группа 3-5 человек.",
  url: PAGE_URL,
  provider: {
    "@type": "Person",
    name: clientData.brand.person_full_name,
    url: SITE_URL,
    jobTitle: "Репетитор по математике, действующий эксперт ЕГЭ",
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
  offers: [
    {
      "@type": "Offer",
      name: "Индивидуальное занятие по математике ЕГЭ",
      description:
        "Индивидуальное онлайн-занятие по математике. Включает: онлайн-доску, проверку домашних заданий до урока, запись занятия, таблицу прогресса, отчёты родителям.",
      price: "5000",
      priceCurrency: "RUB",
      priceSpecification: {
        "@type": "PriceSpecification",
        price: "5000",
        priceCurrency: "RUB",
        unitText: "60 минут",
      },
      availability: "https://schema.org/InStock",
    },
    {
      "@type": "Offer",
      name: "Занятие в мини-группе 3-5 человек по математике ЕГЭ",
      description:
        "Онлайн-занятие по математике в мини-группе 3-5 человек. У каждого ученика свой холст на онлайн-доске.",
      price: "1660",
      priceCurrency: "RUB",
      priceSpecification: {
        "@type": "PriceSpecification",
        price: "1660",
        priceCurrency: "RUB",
        unitText: "60 минут",
      },
      availability: "https://schema.org/InStock",
    },
    {
      "@type": "Offer",
      name: "Пробный урок",
      description:
        "Бесплатный пробный урок по математике перед стартом занятий.",
      price: "0",
      priceCurrency: "RUB",
      availability: "https://schema.org/InStock",
    },
  ],
};

export default function TsenyPage() {
  const telegramMessage =
    "Здравствуйте! Интересует запись на пробный урок по математике.";

  const profileIndividual = servicesData.services.find(
    (s) => s.id === "ege-profile-individual"
  );
  const profileGroup = servicesData.services.find(
    (s) => s.id === "ege-profile-group"
  );

  const priceIndividual =
    profileIndividual && "price_per_60min_rub" in profileIndividual
      ? (profileIndividual.price_per_60min_rub as number)
      : 5000;
  const priceGroup =
    profileGroup && "price_per_60min_rub" in profileGroup
      ? (profileGroup.price_per_60min_rub as number)
      : 1660;

  const individualIncludes = profileIndividual?.what_included ?? [];
  const groupIncludes = profileGroup?.what_included ?? [];

  const avgScore = clientData.results.average_score_last_season
    .toString()
    .replace(".", ",");
  const studentsLast = clientData.results.students_last_season_count;
  const students90plus = clientData.results.ege_90_plus_count;
  const yearsTeaching = clientData.credentials.years_teaching_total;

  return (
    <>
      <JsonLd data={pricingSchema} />
      <FAQSchema items={faqItems} />
      <BreadcrumbSchema
        items={[
          { name: "Главная", href: "/" },
          { name: "Цены", href: "/tseny" },
        ]}
      />
      <Header />
      <main id="main-content" className="flex-1">
        {/* Breadcrumbs */}
        <nav
          aria-label="Breadcrumb"
          className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-2"
        >
          <ol className="flex items-center gap-2 text-sm text-brand-text-muted">
            <li>
              <Link
                href="/"
                className="hover:text-brand-primary transition-colors"
              >
                Главная
              </Link>
            </li>
            <li aria-hidden="true" className="text-brand-border select-none">
              /
            </li>
            <li className="text-brand-text font-medium" aria-current="page">
              Цены
            </li>
          </ol>
        </nav>

        {/* Hero */}
        <section className="bg-brand-dark text-white py-16 sm:py-20">
          <div
            className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8"
            data-animate
          >
            <div className="max-w-3xl">
              <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight mb-6">
                Стоимость занятий с репетитором по математике
              </h1>
              <p className="text-white/80 text-lg sm:text-xl leading-relaxed mb-8">
                Занятия по математике проходят онлайн. Стоимость часа занятий
                с репетитором по математике ЕГЭ зависит от формата:
                индивидуально -{" "}
                {priceIndividual.toLocaleString("ru-RU")} руб./60 мин., в
                мини-группе 3-5 человек -{" "}
                {priceGroup.toLocaleString("ru-RU")} руб./60 мин. Цена
                одинакова для профильного и базового ЕГЭ. Первый пробный урок
                бесплатный.
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-10">
                {[
                  {
                    value: `${priceGroup.toLocaleString("ru-RU")} руб.`,
                    label: "за занятие в группе /60 мин.",
                  },
                  {
                    value: `${priceIndividual.toLocaleString("ru-RU")} руб.`,
                    label: "индивидуально /60 мин.",
                  },
                  {
                    value: avgScore,
                    label: "средний балл ЕГЭ-2026 у учеников",
                  },
                  {
                    value: `${yearsTeaching} лет`,
                    label: "преподаёт математику",
                  },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="bg-white/10 rounded-xl p-4 text-center"
                  >
                    <p className="font-heading text-2xl font-extrabold text-brand-accent">
                      {stat.value}
                    </p>
                    <p className="text-white/70 text-xs mt-1 leading-tight">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <ContactCTA
                  label="Записаться на пробный урок"
                  message={telegramMessage}
                  size="lg"
                />
                <Link
                  href="/o-repetitore"
                  className="inline-flex items-center justify-center gap-2 font-body font-medium rounded-lg border border-white/30 text-white hover:bg-white/10 transition-colors px-8 py-4 text-lg"
                >
                  Об Артёме
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Тарифы */}
        <section className="py-14 md:py-16 bg-white" id="tarify">
          <div
            className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8"
            data-animate
          >
            <h2 className="font-heading font-bold text-2xl md:text-3xl text-brand-dark text-center mb-4">
              Тарифы и цены за занятие
            </h2>
            <p className="text-brand-text-muted text-center mb-10 max-w-2xl mx-auto">
              Два формата с разным уровнем цены. По глубине сопровождения оба
              формата идентичны: домашние задания проверяются индивидуально,
              записи есть у каждого.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
              {/* Индивидуально */}
              <div className="rounded-2xl border-2 border-brand-border p-8 flex flex-col bg-white">
                <div className="mb-6">
                  <p className="font-heading font-bold text-xl text-brand-dark mb-1">
                    Индивидуально
                  </p>
                  <p className="text-brand-text-muted text-sm">
                    Занятие один на один с преподавателем
                  </p>
                </div>
                <div className="mb-6">
                  <span className="font-heading font-extrabold text-4xl text-brand-primary">
                    {priceIndividual.toLocaleString("ru-RU")}
                  </span>
                  <span className="text-brand-text-muted ml-2">
                    руб./60 мин.
                  </span>
                </div>
                <ul className="space-y-2.5 mb-8 flex-1">
                  {individualIncludes.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-brand-text"
                    >
                      <svg
                        aria-hidden="true"
                        className="w-4 h-4 text-brand-success mt-0.5 shrink-0"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth="2.5"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                      {item}
                    </li>
                  ))}
                </ul>
                <ContactCTA
                  label="Записаться"
                  message="Здравствуйте! Интересует индивидуальное занятие по математике."
                  variant="outline"
                />
              </div>

              {/* Мини-группа */}
              <div className="rounded-2xl border-2 border-brand-primary bg-brand-surface-accent p-8 flex flex-col relative">
                <div className="absolute -top-3.5 left-6">
                  <span className="bg-brand-accent text-white text-xs font-body font-medium px-3 py-1 rounded-full">
                    Основной формат
                  </span>
                </div>
                <div className="mb-6">
                  <p className="font-heading font-bold text-xl text-brand-dark mb-1">
                    Мини-группа 3-5 человек
                  </p>
                  <p className="text-brand-text-muted text-sm">
                    Основной формат занятий Артёма
                  </p>
                </div>
                <div className="mb-6">
                  <span className="font-heading font-extrabold text-4xl text-brand-primary">
                    {priceGroup.toLocaleString("ru-RU")}
                  </span>
                  <span className="text-brand-text-muted ml-2">
                    руб./60 мин.
                  </span>
                </div>
                <ul className="space-y-2.5 mb-8 flex-1">
                  {groupIncludes.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-brand-text"
                    >
                      <svg
                        aria-hidden="true"
                        className="w-4 h-4 text-brand-success mt-0.5 shrink-0"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth="2.5"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                      {item}
                    </li>
                  ))}
                </ul>
                <ContactCTA
                  label="Записаться в группу"
                  message="Здравствуйте! Интересует занятие в мини-группе по математике."
                />
              </div>
            </div>

            {/* Пробный урок */}
            <div className="max-w-4xl mx-auto mt-6 bg-green-50 border border-green-200 rounded-2xl p-6 flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center shrink-0">
                <svg
                  aria-hidden="true"
                  className="w-6 h-6 text-green-700"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
              <div>
                <p className="font-heading font-bold text-green-800 text-base">
                  Первый пробный урок - бесплатно
                </p>
                <p className="text-green-700 text-sm mt-0.5">
                  Разбираем одну тему, оцениваем уровень, намечаем план. Без
                  обязательств.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Что входит в стоимость */}
        <section className="py-14 md:py-16 bg-brand-surface">
          <div
            className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8"
            data-animate
          >
            <h2 className="font-heading font-bold text-2xl md:text-3xl text-brand-dark text-center mb-4">
              Что входит в стоимость занятия
            </h2>
            <p className="text-brand-text-muted text-center mb-10 max-w-2xl mx-auto">
              Цена - это не просто час времени преподавателя. В неё входит
              полное сопровождение между занятиями.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-5xl mx-auto">
              {[
                {
                  title: "Занятие на онлайн-доске",
                  text: "У каждого ученика свой холст. Решаете задачи прямо в браузере, преподаватель видит работу каждого в реальном времени.",
                  iconPath:
                    "M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z",
                },
                {
                  title: "Проверка ДЗ до урока",
                  text: "Домашнее задание проверяется заранее. На уроке разбираются только задачи с ошибками и вопросами.",
                  iconPath:
                    "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4",
                },
                {
                  title: "Запись каждого урока",
                  text: "Все занятия записываются. Можно пересмотреть объяснение перед пробниками или в период итогового повторения.",
                  iconPath:
                    "M15 10l4.553-2.069A1 1 0 0121 8.871v6.258a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z",
                },
                {
                  title: "Таблица прогресса",
                  text: "По каждому из 19 заданий профильного ЕГЭ ведётся отдельный счётчик. Видно, что отработано, а где ещё нужна работа.",
                  iconPath:
                    "M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z",
                },
                {
                  title: "Отчёты для родителей",
                  text: "Регулярные отчёты: что прошли, насколько вырос балл, что планируем дальше. Прозрачный контроль без дополнительных звонков.",
                  iconPath:
                    "M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z",
                },
                {
                  title: "Вопросы между занятиями",
                  text: "Застряли на домашнем задании или что-то непонятно после урока - можно задать вопрос практически в любое время.",
                  iconPath:
                    "M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="bg-white rounded-2xl p-6 border border-brand-border"
                >
                  <div className="w-10 h-10 bg-brand-surface rounded-xl flex items-center justify-center mb-4">
                    <svg
                      aria-hidden="true"
                      className="w-5 h-5 text-brand-primary"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d={item.iconPath}
                      />
                    </svg>
                  </div>
                  <h3 className="font-heading font-bold text-brand-dark text-base mb-2">
                    {item.title}
                  </h3>
                  <p className="text-brand-text-muted text-sm leading-relaxed">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Из чего складывается цена */}
        <section className="py-14 md:py-16 bg-white">
          <div
            className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8"
            data-animate
          >
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center max-w-5xl mx-auto">
              <div>
                <h2 className="font-heading font-bold text-2xl md:text-3xl text-brand-dark mb-6">
                  Из чего складывается стоимость занятий
                </h2>
                <p className="text-brand-text-muted leading-relaxed mb-5">
                  Стоимость репетитора по математике выше средней по рынку, и
                  это объяснимо. Артём - действующий эксперт ЕГЭ по математике:
                  проверяет реальные экзаменационные работы и знает изнутри, как
                  оценивается каждое задание второй части.
                </p>
                <p className="text-brand-text-muted leading-relaxed mb-6">
                  Сам сдавал профильную математику на 100 и 98 баллов.
                  ЕГЭ-2026: {studentsLast} учеников, средний балл {avgScore}.{" "}
                  {students90plus} набрали 90 и выше.
                </p>
                <ul className="space-y-3">
                  {[
                    "Действующий эксперт ЕГЭ по математике",
                    `${yearsTeaching} лет преподаёт математику, с 2020 года`,
                    "Призёр Всероссийской олимпиады по математике (2020)",
                    "Сдавал профильную математику на 100 и 98 баллов",
                    "Авторская методика на понимание, без зубрёжки",
                  ].map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-3 text-brand-text text-sm"
                    >
                      <svg
                        aria-hidden="true"
                        className="w-5 h-5 text-brand-accent mt-0.5 shrink-0"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                          clipRule="evenodd"
                        />
                      </svg>
                      {point}
                    </li>
                  ))}
                </ul>
                <p className="text-brand-text-muted text-sm mt-6">
                  Подробнее об образовании и методике -{" "}
                  <Link
                    href="/o-repetitore"
                    className="text-brand-primary hover:underline font-medium"
                  >
                    на странице об Артёме
                  </Link>
                  .
                </p>
              </div>
              <div className="flex justify-center lg:justify-end">
                <Image
                  src={siteConfig.images.portrait_working_laptop}
                  alt="Артём Чернов - репетитор по математике ЕГЭ, действующий эксперт"
                  width={400}
                  height={500}
                  className="rounded-2xl object-cover w-full max-w-sm"
                  sizes="(max-width: 1024px) 100vw, 400px"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Как выбрать формат */}
        <section className="py-14 md:py-16 bg-brand-surface">
          <div
            className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8"
            data-animate
          >
            <h2 className="font-heading font-bold text-2xl md:text-3xl text-brand-dark text-center mb-4">
              Индивидуально или в группе: как выбрать
            </h2>
            <p className="text-brand-text-muted text-center mb-10 max-w-2xl mx-auto">
              По глубине сопровождения форматы практически одинаковые. Главное
              отличие - цена и атмосфера занятия.
            </p>
            <div className="max-w-3xl mx-auto">
              <div className="overflow-x-auto rounded-2xl border border-brand-border">
                <table className="w-full text-sm border-collapse">
                  <thead>
                    <tr className="bg-brand-dark text-white">
                      <th className="text-left px-5 py-4 font-heading font-bold">
                        Параметр
                      </th>
                      <th className="text-center px-5 py-4 font-heading font-bold">
                        Индивидуально
                      </th>
                      <th className="text-center px-5 py-4 font-heading font-bold">
                        Мини-группа
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      {
                        param: "Цена за 60 мин.",
                        individual: `${priceIndividual.toLocaleString("ru-RU")} руб.`,
                        group: `${priceGroup.toLocaleString("ru-RU")} руб.`,
                      },
                      {
                        param: "Размер группы",
                        individual: "1 ученик",
                        group: "3-5 учеников",
                      },
                      {
                        param: "Онлайн-доска",
                        individual: "Свой холст",
                        group: "Свой холст у каждого",
                      },
                      {
                        param: "Проверка домашних заданий",
                        individual: "Индивидуально",
                        group: "Для каждого ученика",
                      },
                      {
                        param: "Запись занятий",
                        individual: "Есть",
                        group: "Есть",
                      },
                      {
                        param: "Таблица прогресса",
                        individual: "Есть",
                        group: "Есть",
                      },
                      {
                        param: "Отчёты родителям",
                        individual: "Есть",
                        group: "Есть",
                      },
                      {
                        param: "Темп занятия",
                        individual: "Под одного ученика",
                        group: "Под группу в целом",
                      },
                    ].map((row, i) => (
                      <tr
                        key={row.param}
                        className={
                          i % 2 === 0 ? "bg-white" : "bg-brand-surface"
                        }
                      >
                        <td className="px-5 py-3.5 font-medium text-brand-dark border-t border-brand-border">
                          {row.param}
                        </td>
                        <td className="px-5 py-3.5 text-center text-brand-text-muted border-t border-brand-border">
                          {row.individual}
                        </td>
                        <td className="px-5 py-3.5 text-center text-brand-primary font-medium border-t border-brand-border">
                          {row.group}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-brand-text-muted text-sm mt-6 text-center">
                Не можете определиться? Обсудите формат на{" "}
                <Link
                  href="/probnyj-urok"
                  className="text-brand-primary hover:underline font-medium"
                >
                  бесплатном пробном уроке
                </Link>
                .
              </p>
            </div>
          </div>
        </section>

        {/* Сколько стоит полный курс */}
        <section className="py-14 md:py-16 bg-white">
          <div
            className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8"
            data-animate
          >
            <h2 className="font-heading font-bold text-2xl md:text-3xl text-brand-dark text-center mb-4">
              Сколько стоит полный курс подготовки к ЕГЭ
            </h2>
            <p className="text-brand-text-muted text-center mb-10 max-w-2xl mx-auto">
              Стандартный курс - 2 занятия в неделю в течение учебного года.
              Расчёт примерный: реальная длительность зависит от уровня ученика
              и целевого балла.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto">
              <div className="bg-brand-surface rounded-2xl p-8 border border-brand-border">
                <p className="font-heading font-bold text-lg text-brand-dark mb-4">
                  Мини-группа (11 класс, 1 год)
                </p>
                <div className="space-y-3 text-sm text-brand-text-muted">
                  <div className="flex justify-between">
                    <span>Занятий в неделю</span>
                    <span className="font-medium text-brand-text">2</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Недель в учебном году</span>
                    <span className="font-medium text-brand-text">~36</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Занятий итого</span>
                    <span className="font-medium text-brand-text">~72</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Цена за занятие</span>
                    <span className="font-medium text-brand-text">
                      {priceGroup.toLocaleString("ru-RU")} руб.
                    </span>
                  </div>
                  <div className="border-t border-brand-border pt-3 flex justify-between">
                    <span className="font-heading font-bold text-brand-dark">
                      Итого за год
                    </span>
                    <span className="font-heading font-bold text-brand-primary text-lg">
                      ~{(priceGroup * 72).toLocaleString("ru-RU")} руб.
                    </span>
                  </div>
                </div>
              </div>
              <div className="bg-brand-surface rounded-2xl p-8 border border-brand-border">
                <p className="font-heading font-bold text-lg text-brand-dark mb-4">
                  Индивидуально (11 класс, 1 год)
                </p>
                <div className="space-y-3 text-sm text-brand-text-muted">
                  <div className="flex justify-between">
                    <span>Занятий в неделю</span>
                    <span className="font-medium text-brand-text">2</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Недель в учебном году</span>
                    <span className="font-medium text-brand-text">~36</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Занятий итого</span>
                    <span className="font-medium text-brand-text">~72</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Цена за занятие</span>
                    <span className="font-medium text-brand-text">
                      {priceIndividual.toLocaleString("ru-RU")} руб.
                    </span>
                  </div>
                  <div className="border-t border-brand-border pt-3 flex justify-between">
                    <span className="font-heading font-bold text-brand-dark">
                      Итого за год
                    </span>
                    <span className="font-heading font-bold text-brand-primary text-lg">
                      ~{(priceIndividual * 72).toLocaleString("ru-RU")} руб.
                    </span>
                  </div>
                </div>
              </div>
            </div>
            <p className="text-brand-text-muted text-xs text-center mt-6 max-w-2xl mx-auto">
              Расчёт приблизительный. Конкретное количество занятий зависит от
              текущего уровня, целевого балла и выбранной интенсивности. На
              пробном уроке составляем индивидуальный план.
            </p>
          </div>
        </section>

        {/* Условия оплаты */}
        <section className="py-14 md:py-16 bg-brand-surface">
          <div
            className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8"
            data-animate
          >
            <h2 className="font-heading font-bold text-2xl md:text-3xl text-brand-dark text-center mb-10">
              Условия оплаты и занятий
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 max-w-5xl mx-auto">
              {[
                {
                  title: "Оплата",
                  text: "Только картой. Оплата по факту проведённых занятий.",
                  iconPath:
                    "M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z",
                },
                {
                  title: "Договор",
                  text: "Составляется по запросу. Условия обговариваются на пробном уроке.",
                  iconPath:
                    "M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z",
                },
                {
                  title: "Переносы и отмены",
                  text: "Условия переносов и отмен занятий обсуждаются на первом уроке.",
                  iconPath:
                    "M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z",
                },
                {
                  title: "Правовой статус",
                  text: "Артём работает как самозанятый. Оказывает услуги физическим лицам.",
                  iconPath:
                    "M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="bg-white rounded-2xl p-6 border border-brand-border text-center"
                >
                  <div className="w-12 h-12 bg-brand-surface rounded-xl flex items-center justify-center mx-auto mb-4">
                    <svg
                      aria-hidden="true"
                      className="w-6 h-6 text-brand-primary"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d={item.iconPath}
                      />
                    </svg>
                  </div>
                  <h3 className="font-heading font-bold text-brand-dark text-sm mb-2">
                    {item.title}
                  </h3>
                  <p className="text-brand-text-muted text-sm leading-relaxed">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-14 md:py-16 bg-white" id="faq">
          <div
            className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8"
            data-animate
          >
            <h2 className="font-heading font-bold text-2xl md:text-3xl text-brand-dark text-center mb-10">
              Часто задаваемые вопросы о стоимости
            </h2>
            <FAQAccordion items={faqItems} bgWhite={false} />
          </div>
        </section>

        {/* CTA финальная */}
        <section className="py-16 bg-brand-dark text-white">
          <div
            className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
            data-animate
          >
            <h2 className="font-heading font-extrabold text-2xl sm:text-3xl mb-4">
              Запишитесь на бесплатный пробный урок
            </h2>
            <p className="text-white/80 text-lg mb-8 max-w-2xl mx-auto">
              Разберём одну тему, оценим уровень подготовки и подберём
              оптимальный формат занятий. Никаких обязательств.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <ContactCTA
                label="Написать в Telegram"
                message={telegramMessage}
                size="lg"
              />
              <Link
                href="/ege/profil"
                className="inline-flex items-center justify-center gap-2 font-body font-medium rounded-lg border border-white/30 text-white hover:bg-white/10 transition-colors px-8 py-4 text-lg"
              >
                О подготовке к ЕГЭ профиль
              </Link>
            </div>
            <p className="text-white/50 text-sm mt-6">
              Telegram:{" "}
              <a
                href={`https://t.me/${TELEGRAM_USERNAME}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/70 hover:text-white transition-colors"
              >
                @{TELEGRAM_USERNAME}
              </a>
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
