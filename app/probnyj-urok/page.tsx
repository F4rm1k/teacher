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
const PAGE_URL = `${SITE_URL}/probnyj-urok`;

export const metadata: Metadata = {
  title: {
    absolute:
      "Бесплатный пробный урок по математике | Записаться | Артём Чернов",
  },
  description:
    "Первый пробный урок бесплатный. Разбираем текущий уровень, цели по ЕГЭ и формат занятий - всё обсуждается на месте. Записаться в Telegram @l4gh7.",
  alternates: {
    canonical: PAGE_URL,
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Бесплатный пробный урок по математике - без обязательств",
    description:
      "Первый урок с Артёмом бесплатный. Разбираем уровень знаний, цели ЕГЭ, выбираем формат. Ни к чему не обязывает. Запишитесь через Telegram @l4gh7.",
    url: PAGE_URL,
    siteName: "Артём Чернов - репетитор по математике",
    locale: "ru_RU",
    type: "website",
    images: [
      {
        url: `${SITE_URL}/opengraph-image`,
        width: 1200,
        height: 630,
        alt: "Артём Чернов - репетитор по математике, бесплатный пробный урок",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Бесплатный пробный урок по математике - без обязательств",
    description:
      "Первый урок с Артёмом бесплатный. Разбираем уровень знаний, цели ЕГЭ, выбираем формат. Ни к чему не обязывает. Запишитесь через Telegram @l4gh7.",
    images: [
      {
        url: `${SITE_URL}/opengraph-image`,
        alt: "Артём Чернов - репетитор по математике, бесплатный пробный урок",
      },
    ],
  },
  other: {
    "theme-color": siteConfig.brand.colors.primary,
  },
};

const faqItems = [
  {
    question: "Что такое пробный урок и сколько он стоит?",
    answer:
      "Первый пробный урок - бесплатный. На нём знакомимся, разбираем текущий уровень знаний ученика, обсуждаем цели (профиль или база, целевой балл), выбираем формат (индивидуально или в группе) и согласовываем расписание.",
  },
  {
    question: "Что происходит на пробном уроке?",
    answer:
      "Артём даёт несколько задач, чтобы понять стартовый уровень, объясняет, по какому плану будет строиться подготовка, и отвечает на все вопросы - по программе, по формату занятий, по условиям оплаты и переносов. Пробный урок ни к чему не обязывает: если что-то не подошло, просто не продолжаем.",
  },
  {
    question: "Нужно ли что-то готовить к пробному уроку?",
    answer:
      "Специальной подготовки не нужно. Достаточно ноутбука или компьютера с браузером и стабильным интернетом. Артём пришлёт ссылку на онлайн-доску перед занятием. Можно взять школьную тетрадь с последними работами по математике - чтобы разобрать реальные ошибки.",
  },
  {
    question: "Как долго длится пробный урок?",
    answer:
      "Пробное занятие длится около 30 минут. Этого достаточно, чтобы познакомиться, оценить уровень и ответить на главные вопросы. Регулярные занятия - 60 минут (стандарт), длительность ученик выбирает сам.",
  },
];

export default function ProbnyjUrokPage() {
  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Пробный урок по математике для подготовки к ЕГЭ",
    description:
      "Бесплатное первое занятие: диагностика уровня знаний, обсуждение целей по ЕГЭ, выбор формата обучения (индивидуально или мини-группа), согласование расписания.",
    provider: {
      "@type": "Person",
      name: clientData.brand.person_full_name,
      url: SITE_URL,
      jobTitle: "Репетитор по математике, действующий эксперт ЕГЭ",
    },
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "RUB",
      availability: "https://schema.org/InStock",
      description: "Первый пробный урок бесплатно, без обязательств",
    },
    serviceType: "Подготовка к ЕГЭ по математике",
    areaServed: {
      "@type": "Country",
      name: "Россия",
    },
  };

  return (
    <>
      <Script
        id="service-trial-ld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />
      <FAQSchema items={faqItems} />
      <BreadcrumbSchema
        items={[
          { name: "Главная", href: "/" },
          { name: "Пробный урок", href: "/probnyj-urok" },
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
                  Пробный урок
                </li>
              </ol>
            </nav>
            <h1 className="font-heading font-bold text-3xl md:text-4xl text-brand-dark mb-4 leading-tight">
              Бесплатный пробный урок по математике: как проходит и как
              записаться
            </h1>
            <p className="text-brand-text-muted text-lg leading-relaxed mb-8">
              Первое занятие с Артёмом - бесплатное и ни к чему не обязывает.
              За 30 минут разберём текущий уровень знаний, обсудим цели по ЕГЭ,
              выберем формат (индивидуально или мини-группа) и договоримся о
              расписании. Если что-то не подошло - просто не продолжаем, без
              условий.
            </p>
            <ContactCTA
              label="Записаться на пробный урок"
              message="Здравствуйте! Хочу записаться на бесплатный пробный урок по математике."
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
                "Первое занятие бесплатно",
                "Действующий эксперт ЕГЭ",
                "56 учеников в сезоне, средний балл 86,8",
                "Ответ в Telegram в течение дня",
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

        {/* Что обсуждается */}
        <section className="py-14 md:py-16 bg-white">
          <div
            className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8"
            data-animate
          >
            <h2 className="font-heading font-bold text-2xl md:text-3xl text-brand-dark mb-8">
              Что обсуждается на пробном уроке
            </h2>
            <div className="grid gap-6 sm:grid-cols-2">
              {[
                {
                  title: "Текущий уровень знаний",
                  body: "Артём даёт несколько задач разной сложности, чтобы понять, с каких тем начинать подготовку и где пробелы. Это не экзамен - это диагностика.",
                },
                {
                  title: "Цели по ЕГЭ",
                  body: "Какой уровень нужен - профиль или база? Какой целевой балл? В какой вуз поступает ученик? Исходя из целей строится план подготовки.",
                },
                {
                  title: "Формат и расписание",
                  body: "Выбираем: индивидуальные занятия (5 000 руб./60 мин.) или мини-группа 3-5 человек (1 660 руб./60 мин.). Договариваемся о днях и времени.",
                },
                {
                  title: "Условия работы",
                  body: "Объясняем правила переносов и отмен занятий, порядок оплаты, как устроена проверка домашних заданий и отчёты для родителей.",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="rounded-xl border border-brand-border bg-brand-surface p-6"
                >
                  <div className="flex items-start gap-3 mb-3">
                    <span className="mt-0.5 shrink-0">
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="text-brand-accent"
                        aria-hidden="true"
                      >
                        <circle cx="12" cy="12" r="10" />
                        <path d="M12 8v4l3 3" />
                      </svg>
                    </span>
                    <h3 className="font-heading font-semibold text-brand-dark text-lg">
                      {item.title}
                    </h3>
                  </div>
                  <p className="text-brand-text-muted leading-relaxed text-sm">
                    {item.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Как проходит технически */}
        <section className="py-14 md:py-16 bg-brand-surface">
          <div
            className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8"
            data-animate
          >
            <h2 className="font-heading font-bold text-2xl md:text-3xl text-brand-dark mb-6">
              Что нужно для пробного урока
            </h2>
            <p className="text-brand-text-muted leading-relaxed mb-6">
              Занятия проходят онлайн: видеосвязь плюс интерактивная доска.
              Специального оборудования не нужно.
            </p>
            <ul className="space-y-4">
              {[
                {
                  title: "Ноутбук или компьютер",
                  desc: "Занятие в браузере, без установки программ. Планшет тоже подойдёт, но на компьютере удобнее работать на онлайн-доске.",
                },
                {
                  title: "Стабильный интернет",
                  desc: "Достаточно обычного домашнего или мобильного соединения. Ссылку на онлайн-доску Артём пришлёт за 15-30 минут до урока.",
                },
                {
                  title: "Микрофон",
                  desc: "Встроенный микрофон ноутбука подходит. Камера не обязательна - это личный выбор ученика.",
                },
              ].map((item) => (
                <li
                  key={item.title}
                  className="flex items-start gap-4 rounded-xl bg-white border border-brand-border p-5"
                >
                  <svg
                    className="mt-0.5 shrink-0 text-brand-success"
                    width="20"
                    height="20"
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
                  <div>
                    <p className="font-semibold text-brand-dark mb-0.5">
                      {item.title}
                    </p>
                    <p className="text-brand-text-muted text-sm leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Кто проводит урок */}
        <section className="py-14 md:py-16 bg-white">
          <div
            className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8"
            data-animate
          >
            <h2 className="font-heading font-bold text-2xl md:text-3xl text-brand-dark mb-8">
              Кто проводит пробный урок
            </h2>
            <div className="flex flex-col sm:flex-row gap-8 items-start">
              <div className="shrink-0">
                <Image
                  src={siteConfig.images.portrait_thinking}
                  alt="Артём Чернов - репетитор по математике, действующий эксперт ЕГЭ"
                  width={180}
                  height={180}
                  className="rounded-2xl object-cover w-44 h-44"
                  priority
                />
              </div>
              <div>
                <p className="font-heading font-bold text-xl text-brand-dark mb-1">
                  {clientData.brand.person_full_name}
                </p>
                <p className="text-brand-accent font-medium mb-4">
                  Репетитор по математике, действующий эксперт ЕГЭ
                </p>
                <ul className="space-y-2 text-brand-text-muted text-sm leading-relaxed">
                  <li className="flex items-start gap-2">
                    <svg
                      className="mt-0.5 shrink-0 text-brand-success"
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
                    Действующий эксперт ЕГЭ по математике - проверяет
                    экзаменационные работы и знает критерии изнутри
                  </li>
                  <li className="flex items-start gap-2">
                    <svg
                      className="mt-0.5 shrink-0 text-brand-success"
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
                    Сам сдавал профильную математику на 100 и 98 баллов
                  </li>
                  <li className="flex items-start gap-2">
                    <svg
                      className="mt-0.5 shrink-0 text-brand-success"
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
                    Призёр Всероссийской олимпиады по математике (2020)
                  </li>
                  <li className="flex items-start gap-2">
                    <svg
                      className="mt-0.5 shrink-0 text-brand-success"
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
                    6 лет преподавания, более 300 учеников
                  </li>
                </ul>
                <Link
                  href="/o-repetitore"
                  className="inline-flex items-center gap-1.5 mt-5 text-brand-primary font-medium hover:underline text-sm"
                >
                  Подробнее об Артёме
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Цифры ЕГЭ-2026 */}
        <section className="bg-brand-dark py-12 md:py-14">
          <div
            className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8"
            data-animate
          >
            <p className="text-white/70 text-sm uppercase tracking-widest text-center mb-8 font-medium">
              Результаты учеников за ЕГЭ-2026
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 text-center">
              {[
                { num: "56", label: "учеников в сезоне" },
                { num: "86,8", label: "средний балл" },
                { num: "16", label: "учеников набрали 90+" },
                { num: "2", label: "стобалльника" },
              ].map((item) => (
                <div key={item.label}>
                  <p className="font-heading font-bold text-3xl md:text-4xl text-brand-accent mb-1">
                    {item.num}
                  </p>
                  <p className="text-white/70 text-sm leading-snug">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>
            <p className="text-white/50 text-xs text-center mt-8">
              Выпускники поступили в МГУ, НИУ ВШЭ, МГТУ им. Баумана и другие
              ведущие вузы
            </p>
          </div>
        </section>

        {/* Как выбрать формат */}
        <section className="py-14 md:py-16 bg-brand-surface">
          <div
            className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8"
            data-animate
          >
            <h2 className="font-heading font-bold text-2xl md:text-3xl text-brand-dark mb-4">
              Как выбрать формат занятий после пробного урока
            </h2>
            <p className="text-brand-text-muted leading-relaxed mb-8">
              На пробном уроке обсудим, какой вариант подходит лучше. Вот
              основное различие.
            </p>
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="rounded-xl border-2 border-brand-border bg-white p-6">
                <p className="font-heading font-bold text-brand-dark text-lg mb-1">
                  Индивидуально
                </p>
                <p className="text-brand-primary font-semibold text-xl mb-4">
                  5 000 руб./60 мин.
                </p>
                <ul className="space-y-2 text-brand-text-muted text-sm">
                  <li className="flex items-start gap-2">
                    <svg
                      className="mt-0.5 shrink-0 text-brand-success"
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M20 6L9 17l-5-5" />
                    </svg>
                    Программа полностью под ученика
                  </li>
                  <li className="flex items-start gap-2">
                    <svg
                      className="mt-0.5 shrink-0 text-brand-success"
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M20 6L9 17l-5-5" />
                    </svg>
                    Удобен при нестандартном расписании
                  </li>
                  <li className="flex items-start gap-2">
                    <svg
                      className="mt-0.5 shrink-0 text-brand-success"
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M20 6L9 17l-5-5" />
                    </svg>
                    Глубокий разбор каждой ошибки
                  </li>
                </ul>
              </div>
              <div className="rounded-xl border-2 border-brand-primary bg-white p-6">
                <div className="flex items-start justify-between mb-1">
                  <p className="font-heading font-bold text-brand-dark text-lg">
                    Мини-группа 3-5 чел.
                  </p>
                  <span className="text-xs bg-brand-primary text-white rounded px-2 py-0.5 font-medium shrink-0 ml-2">
                    Основной формат
                  </span>
                </div>
                <p className="text-brand-primary font-semibold text-xl mb-4">
                  1 660 руб./60 мин.
                </p>
                <ul className="space-y-2 text-brand-text-muted text-sm">
                  <li className="flex items-start gap-2">
                    <svg
                      className="mt-0.5 shrink-0 text-brand-success"
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M20 6L9 17l-5-5" />
                    </svg>
                    У каждого свой холст на онлайн-доске
                  </li>
                  <li className="flex items-start gap-2">
                    <svg
                      className="mt-0.5 shrink-0 text-brand-success"
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M20 6L9 17l-5-5" />
                    </svg>
                    Артём проверяет каждого участника
                  </li>
                  <li className="flex items-start gap-2">
                    <svg
                      className="mt-0.5 shrink-0 text-brand-success"
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M20 6L9 17l-5-5" />
                    </svg>
                    Качество разбора не снижается из-за малого состава
                  </li>
                </ul>
              </div>
            </div>
            <p className="mt-5 text-sm text-brand-text-muted">
              Подробнее о ценах и что входит в стоимость -{" "}
              <Link
                href="/tseny"
                className="text-brand-primary hover:underline font-medium"
              >
                страница «Стоимость занятий»
              </Link>
              .
            </p>
          </div>
        </section>

        {/* Как записаться */}
        <section className="py-14 md:py-16 bg-white">
          <div
            className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8"
            data-animate
          >
            <h2 className="font-heading font-bold text-2xl md:text-3xl text-brand-dark mb-8">
              Как записаться на пробный урок
            </h2>
            <ol className="space-y-6">
              {[
                {
                  step: "1",
                  title: "Напишите в Telegram",
                  body: "Единственный канал записи - Telegram @l4gh7. Напишите кратко: класс ученика, какой уровень ЕГЭ (профиль или база) и примерный целевой балл.",
                },
                {
                  step: "2",
                  title: "Артём ответит в течение дня",
                  body: "В рабочие дни ответ приходит в тот же день. Если написали вечером или в выходной - ответ будет утром следующего рабочего дня.",
                },
                {
                  step: "3",
                  title: "Договоритесь о времени и проведите урок",
                  body: "Выбираете удобный день и время, получаете ссылку на онлайн-доску. Всё. Пробный урок не требует предоплаты и ни к чему не обязывает.",
                },
              ].map((item) => (
                <li key={item.step} className="flex items-start gap-5">
                  <span className="shrink-0 w-9 h-9 rounded-full bg-brand-primary text-white font-heading font-bold flex items-center justify-center text-sm">
                    {item.step}
                  </span>
                  <div>
                    <p className="font-semibold text-brand-dark mb-1">
                      {item.title}
                    </p>
                    <p className="text-brand-text-muted text-sm leading-relaxed">
                      {item.body}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
            <div className="mt-10">
              <ContactCTA
                label="Написать в Telegram"
                message="Здравствуйте! Хочу записаться на бесплатный пробный урок по математике."
                size="lg"
              />
            </div>
          </div>
        </section>

        {/* Результаты: кейсы */}
        <section className="py-12 md:py-14 bg-brand-surface">
          <div
            className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8"
            data-animate
          >
            <h2 className="font-heading font-bold text-2xl md:text-3xl text-brand-dark mb-3">
              Что было до пробного - и что стало после курса
            </h2>
            <p className="text-brand-text-muted leading-relaxed mb-6">
              Ученики начинают с разного уровня. Пробный урок - первый шаг к
              конкретному результату.
            </p>
            <div className="grid gap-4 sm:grid-cols-3 mb-6">
              {[
                {
                  name: "Соня",
                  result: "88 баллов",
                  univ: "Поступила в МГУ",
                },
                {
                  name: "Никита",
                  result: "98 баллов",
                  univ: "Поступил в НИУ ВШЭ",
                },
                {
                  name: "Антон",
                  result: "92 балла",
                  univ: "Поступил в РАНХиГС",
                },
              ].map((c) => (
                <div
                  key={c.name}
                  className="rounded-xl border border-brand-border bg-white p-5 text-center"
                >
                  <p className="font-heading font-bold text-brand-dark text-lg mb-0.5">
                    {c.name}
                  </p>
                  <p className="text-brand-primary font-bold text-2xl mb-1">
                    {c.result}
                  </p>
                  <p className="text-brand-text-muted text-sm">{c.univ}</p>
                </div>
              ))}
            </div>
            <Link
              href="/kejsy"
              className="inline-flex items-center gap-1.5 text-brand-primary font-medium hover:underline text-sm"
            >
              Читать полные кейсы учеников
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-14 md:py-16 bg-white" id="faq">
          <div
            className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8"
            data-animate
          >
            <h2 className="font-heading font-bold text-2xl md:text-3xl text-brand-dark text-center mb-10">
              Частые вопросы о пробном уроке
            </h2>
            <FAQAccordion items={faqItems} bgWhite={false} />
            <p className="mt-8 text-sm text-brand-text-muted text-center">
              Другие вопросы о подготовке к ЕГЭ по математике -{" "}
              <Link
                href="/voprosy"
                className="text-brand-primary hover:underline font-medium"
              >
                раздел FAQ
              </Link>
              .
            </p>
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="py-14 md:py-16 bg-brand-primary">
          <div
            className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
            data-animate
          >
            <h2 className="font-heading font-bold text-2xl md:text-3xl text-white mb-4">
              Попробуйте бесплатно - потом решите
            </h2>
            <p className="text-white/80 text-lg leading-relaxed mb-8">
              Пробный урок не требует предоплаты и ни к чему не обязывает.
              Напишите в Telegram: договоримся о времени и познакомимся.
            </p>
            <ContactCTA
              label="Записаться на пробный урок"
              message="Здравствуйте! Хочу записаться на бесплатный пробный урок по математике."
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-brand-primary"
            />
            <p className="mt-5 text-white/60 text-sm">
              Также смотрите:{" "}
              <Link
                href="/ege/profil"
                className="text-white/80 hover:text-white underline"
              >
                подготовка к ЕГЭ профильный уровень
              </Link>
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
