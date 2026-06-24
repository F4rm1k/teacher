import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  siteConfig,
  clientData,
  TELEGRAM_URL,
  TELEGRAM_USERNAME,
  AVITO_URL,
} from "@/lib/site";
import ContactCTA from "@/components/contact/ContactCTA";
import PersonSchema from "@/components/seo/PersonSchema";
import FAQSchema from "@/components/seo/FAQSchema";
import JsonLd from "@/components/seo/JsonLd";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import FAQAccordion from "@/components/ui/FAQAccordion";

const SITE_URL = siteConfig.brand.site_url ?? "https://example.com";

export const metadata: Metadata = {
  title: {
    absolute: "Репетитор по математике ЕГЭ онлайн | Эксперт ЕГЭ | Артём Чернов",
  },
  description:
    "Онлайн-репетитор по математике: подготовка к ЕГЭ профиль и ЕГЭ база. ЕГЭ-2026: средний балл 86,8. Действующий эксперт ЕГЭ. Пробный урок бесплатно.",
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    title: "Репетитор по математике ЕГЭ онлайн | Эксперт ЕГЭ | Артём Чернов",
    description:
      "За карьеру подготовил 300+ учеников. ЕГЭ-2026: средний балл 86,8, 2 стобалльника. Действующий эксперт ЕГЭ. Мини-группы 3-5 человек.",
    url: SITE_URL,
    siteName: "Артём Чернов - репетитор по математике",
    locale: "ru_RU",
    type: "website",
    images: [
      {
        url: `${SITE_URL}/opengraph-image`,
        width: 1200,
        height: 630,
        alt: "Артём Чернов - репетитор по математике ЕГЭ онлайн",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Репетитор по математике ЕГЭ онлайн | Эксперт ЕГЭ | Артём Чернов",
    description:
      "За карьеру подготовил 300+ учеников. ЕГЭ-2026: средний балл 86,8. Действующий эксперт ЕГЭ. Пробный урок бесплатно.",
    images: [
      {
        url: `${SITE_URL}/opengraph-image`,
        alt: "Артём Чернов - репетитор по математике ЕГЭ онлайн",
      },
    ],
  },
};

const faqItems = [
  {
    question: "Как проходит онлайн-урок? Что нужно из оборудования?",
    answer:
      "Занятия проходят на онлайн-доске. У каждого ученика своё место на доске - можно рисовать, решать задачи и объяснять прямо в браузере. Преподаватель видит работу каждого в режиме реального времени. Потребуются: ноутбук или компьютер, мышка и микрофон.",
  },
  {
    question: "Чем мини-группа отличается от индивидуальных занятий?",
    answer:
      "В мини-группе 3-5 человек у каждого ученика свой холст на онлайн-доске. Домашние задания проверяются индивидуально, прогресс отслеживается персонально. По качеству сопровождения формат не уступает индивидуальным занятиям. Главное отличие - цена: 1660 руб. за 60 мин против 5000 руб. за 60 мин.",
  },
  {
    question: "Как понять, подойдёт ли формат моему ребёнку?",
    answer:
      "На бесплатном пробном уроке мы разберём одну тему, оценим уровень знаний и обсудим цели. Никаких обязательств нет. Если формат не подойдёт - просто не продолжаем, без давления.",
  },
  {
    question: "Что будет на бесплатном пробном уроке?",
    answer:
      "Разберём одну тему из программы, оценим текущий уровень знаний и наметим план подготовки. Обсудим формат работы и все условия занятий. Пробный урок бесплатный, без обязательств.",
  },
  {
    question: "Как оплачиваются занятия?",
    answer:
      "Оплата картой. Договор по запросу. Условия переносов и отмен обсуждаются на пробном уроке. Цена одинакова для ЕГЭ профиль и ЕГЭ база: мини-группа 1660 руб./60 мин, индивидуально 5000 руб./60 мин.",
  },
];

const orgSchema = {
  "@context": "https://schema.org",
  "@type": ["EducationalOrganization", "LocalBusiness"],
  name: "Артём Чернов - репетитор по математике",
  url: SITE_URL,
  description:
    "Онлайн-занятия по математике: ЕГЭ профиль и ЕГЭ база, 10-11 классы. Мини-группы 3-5 человек и индивидуально.",
  areaServed: {
    "@type": "Country",
    name: "Россия",
  },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Подготовка к ЕГЭ по математике",
    itemListElement: [
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Мини-группа 3-5 человек: ЕГЭ профиль, ЕГЭ база",
        },
        price: "1660",
        priceCurrency: "RUB",
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Индивидуальные занятия: ЕГЭ профиль, ЕГЭ база",
        },
        price: "5000",
        priceCurrency: "RUB",
      },
    ],
  },
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "customer service",
    availableLanguage: "Russian",
    url: TELEGRAM_URL,
  },
  sameAs: siteConfig.social.sameAs.filter(Boolean),
};

const trustStats = [
  {
    value: String(clientData.results.students_last_season_count),
    label: "учеников сдавали ЕГЭ-2026",
  },
  {
    value: String(clientData.results.average_score_last_season),
    label: "средний балл",
  },
  {
    value: String(clientData.results.ege_80_plus_count),
    label: "человек набрали 80 и более баллов",
  },
  {
    value: String(clientData.results.ege_100_count),
    label: "стобалльника",
  },
];

const uspItems = [
  {
    title: "Мини-группы 3-5 человек",
    text: "У каждого свой холст на онлайн-доске. Преподаватель видит решение каждого ученика в реальном времени и сразу исправляет ошибки.",
  },
  {
    title: "Эксперт ЕГЭ изнутри",
    text: "Я проверяю реальные экзаменационные работы и знаю критерии оценивания: за что снимают баллы и как этого избежать.",
  },
  {
    title: "Прозрачный контроль прогресса",
    text: "Записи всех занятий, таблица прогресса по каждому из 19 заданий профильного ЕГЭ, еженедельные отчёты для родителей.",
  },
  {
    title: "Бесплатный пробный урок",
    text: "Познакомимся, разберём одну тему и вы решите, подходит ли формат вашему ребёнку. Без обязательств.",
  },
];

const howItWorksItems = [
  {
    step: "01",
    title: "Формат урока",
    text: "Онлайн, 2 раза в неделю. Длительность занятия: 60, 90 или 120 минут. Онлайн-доска: у каждого ученика свой холст. Преподаватель видит решения всех в реальном времени.",
  },
  {
    step: "02",
    title: "Домашнее задание",
    text: "Задаю ДЗ после урока. Проверяю его до следующего занятия лично - каждому ученику. Разбираем ошибки в начале следующего урока.",
  },
  {
    step: "03",
    title: "Контроль прогресса",
    text: "Таблица прогресса по всем 19 заданиям ЕГЭ. Записи всех уроков - можно пересмотреть. Еженедельный отчёт родителям: на каком уровне ребёнок прямо сейчас.",
  },
];

const directions = [
  {
    href: "/ege/profil",
    title: "ЕГЭ профильный",
    desc: "Профильная математика для поступления в вузы. 10-11 классы. Разбор всех 19 заданий. Основная специализация Артёма.",
    badge: "Основное направление",
  },
  {
    href: "/ege/baza",
    title: "ЕГЭ базовый",
    desc: "Базовая математика для тех, кому нужно надёжно сдать экзамен и сосредоточиться на профильных предметах. 10-11 классы.",
    badge: null,
  },
];

export default function HomePage() {
  const universities = clientData.results.universities_admitted_to;
  const videoLong = clientData.results.video_testimonials.long_version_url;
  const videoShort = clientData.results.video_testimonials.short_version_url;

  return (
    <>
      <PersonSchema />
      <FAQSchema items={faqItems} />
      <JsonLd data={orgSchema} />
      <Header />
      <main id="main-content">

        {/* HERO */}
        <section className="bg-brand-surface py-16 md:py-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8" data-animate>
            <div className="grid md:grid-cols-2 gap-10 items-center">
              <div className="order-2 md:order-1">
                <h1 className="font-heading font-bold text-3xl md:text-4xl lg:text-5xl text-brand-dark leading-tight mb-4">
                  Репетитор по математике онлайн: подготовка к ЕГЭ
                </h1>
                <p className="font-body text-lg text-brand-text-muted mb-6 leading-relaxed">
                  Меня зовут Артём. Я действующий эксперт ЕГЭ по математике
                  и репетитор с 2020 года. Провожу онлайн-занятия по
                  профильной и базовой математике для учеников 10-11 классов -
                  в мини-группах 3-5 человек или индивидуально, по всей России.{" "}
                  ЕГЭ-2026: 56 учеников, средний балл 86,8.
                </p>
                <div className="flex flex-col sm:flex-row gap-3">
                  <ContactCTA
                    label="Записаться на пробный урок"
                    message="Здравствуйте! Хочу записаться на пробный урок по математике."
                    size="lg"
                  />
                  <Link
                    href="/otzyvy"
                    className="inline-flex items-center justify-center px-8 py-4 text-lg font-body font-medium rounded-lg border border-brand-border text-brand-text hover:bg-white transition-colors"
                  >
                    Отзывы учеников
                  </Link>
                </div>
                <p className="mt-3 text-sm text-brand-text-muted font-body">
                  Пробный урок бесплатный. Без давления и без обязательств.
                </p>
              </div>
              <div className="order-1 md:order-2 flex justify-center">
                <div className="relative w-64 h-80 md:w-80 md:h-96 rounded-2xl overflow-hidden shadow-lg">
                  <Image
                    src={siteConfig.images.hero_main}
                    alt="Артём Чернов, репетитор по математике для подготовки к ЕГЭ онлайн"
                    fill
                    sizes="(max-width: 768px) 256px, 320px"
                    className="object-cover object-top"
                    priority
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* TRUST STRIP */}
        <section className="bg-brand-dark py-8" aria-label="Результаты учеников ЕГЭ-2026">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8" data-animate>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
              {trustStats.map((stat) => (
                <div key={stat.label}>
                  <p className="font-heading font-bold text-3xl md:text-4xl text-brand-success mb-1">
                    {stat.value}
                  </p>
                  <p className="font-body text-sm text-white/70">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CREDENTIALS */}
        <section className="py-14 md:py-16 bg-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8" data-animate>
            <div className="grid md:grid-cols-2 gap-10 items-center">
              <div>
                <h2 className="font-heading font-bold text-2xl md:text-3xl text-brand-dark mb-6">
                  Кто такой Артём и почему стоит доверять
                </h2>
                <ul className="space-y-4 font-body text-brand-text-muted text-base leading-relaxed">
                  <li className="flex gap-3">
                    <span className="text-brand-accent text-xl shrink-0 leading-none mt-0.5">✓</span>
                    <span>
                      <strong className="text-brand-dark">Действующий эксперт ЕГЭ</strong> по
                      математике - проверяю реальные экзаменационные работы и знаю
                      критерии оценивания изнутри.
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-brand-accent text-xl shrink-0 leading-none mt-0.5">✓</span>
                    <span>
                      <strong className="text-brand-dark">Сам сдавал профильную математику</strong>{" "}
                      дважды - на 100 и на 98 баллов. Знаю каждое задание на практике.
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-brand-accent text-xl shrink-0 leading-none mt-0.5">✓</span>
                    <span>
                      <strong className="text-brand-dark">Призёр Всероссийской олимпиады</strong>{" "}
                      по математике 2020 года.
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-brand-accent text-xl shrink-0 leading-none mt-0.5">✓</span>
                    <span>
                      <strong className="text-brand-dark">
                        {clientData.credentials.years_teaching_total} лет преподаю
                      </strong>{" "}
                      математику, репетиторствую с 2020 года. За карьеру -{" "}
                      {clientData.results.students_total_career} учеников.
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-brand-accent text-xl shrink-0 leading-none mt-0.5">✓</span>
                    <span>
                      Профессиональная переподготовка{" "}
                      <strong className="text-brand-dark">«Учитель математики»</strong> и программа{" "}
                      <strong className="text-brand-dark">«Подготовка экспертов ЕГЭ»</strong>.
                    </span>
                  </li>
                </ul>
                <div className="mt-6">
                  <Link
                    href="/o-repetitore"
                    className="text-brand-primary font-body font-medium hover:underline"
                  >
                    Подробнее об Артёме и его методике
                  </Link>
                </div>
              </div>
              <div className="flex justify-center">
                <div className="relative w-64 h-72 md:w-72 md:h-80 rounded-2xl overflow-hidden shadow-md">
                  <Image
                    src={siteConfig.images.portrait_thinking}
                    alt="Артём Чернов, действующий эксперт ЕГЭ по математике"
                    fill
                    sizes="(max-width: 768px) 256px, 288px"
                    className="object-cover object-top"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* USP */}
        <section className="py-14 md:py-16 bg-brand-surface">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8" data-animate>
            <h2 className="font-heading font-bold text-2xl md:text-3xl text-brand-dark text-center mb-10">
              Почему выбирают занятия с Артёмом
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {uspItems.map((usp) => (
                <div
                  key={usp.title}
                  className="bg-white rounded-xl p-6 border border-brand-border"
                >
                  <h3 className="font-heading font-bold text-lg text-brand-dark mb-2">
                    {usp.title}
                  </h3>
                  <p className="font-body text-brand-text-muted text-sm leading-relaxed">
                    {usp.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* HOW LESSONS WORK */}
        <section className="py-14 md:py-16 bg-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8" data-animate>
            <h2 className="font-heading font-bold text-2xl md:text-3xl text-brand-dark text-center mb-10">
              Как проходит подготовка к ЕГЭ по математике
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              {howItWorksItems.map((item) => (
                <div key={item.step} className="flex gap-4">
                  <div className="shrink-0">
                    <span className="font-heading font-bold text-3xl text-brand-accent opacity-50">
                      {item.step}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-heading font-bold text-lg text-brand-dark mb-2">
                      {item.title}
                    </h3>
                    <p className="font-body text-brand-text-muted text-sm leading-relaxed">
                      {item.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FORMATS & PRICING */}
        <section className="py-14 md:py-16 bg-brand-surface" id="tseny">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8" data-animate>
            <h2 className="font-heading font-bold text-2xl md:text-3xl text-brand-dark text-center mb-10">
              Форматы занятий и цены
            </h2>
            <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto">
              <div className="bg-white rounded-xl p-8 border-2 border-brand-primary">
                <p className="font-heading font-bold text-xl text-brand-dark mb-1">
                  Мини-группа 3-5 человек
                </p>
                <p className="font-body text-sm text-brand-text-muted mb-4">
                  Основной формат Артёма
                </p>
                <p className="font-heading font-bold text-3xl text-brand-primary mb-5">
                  1 660{" "}
                  <span className="text-base font-body font-normal text-brand-text-muted">
                    руб. / 60 мин
                  </span>
                </p>
                <ul className="space-y-2 text-sm text-brand-text-muted font-body">
                  <li>✓ Свой холст на онлайн-доске у каждого</li>
                  <li>✓ Индивидуальная проверка домашних заданий</li>
                  <li>✓ Записи всех занятий</li>
                  <li>✓ Таблица прогресса по 19 заданиям</li>
                  <li>✓ Отчёты для родителей</li>
                </ul>
              </div>
              <div className="bg-white rounded-xl p-8 border border-brand-border">
                <p className="font-heading font-bold text-xl text-brand-dark mb-1">
                  Индивидуально
                </p>
                <p className="font-body text-sm text-brand-text-muted mb-4">
                  Максимальный фокус на ученике
                </p>
                <p className="font-heading font-bold text-3xl text-brand-dark mb-5">
                  5 000{" "}
                  <span className="text-base font-body font-normal text-brand-text-muted">
                    руб. / 60 мин
                  </span>
                </p>
                <ul className="space-y-2 text-sm text-brand-text-muted font-body">
                  <li>✓ Персональный темп работы</li>
                  <li>✓ Индивидуальная проверка домашних заданий</li>
                  <li>✓ Записи всех занятий</li>
                  <li>✓ Таблица прогресса по 19 заданиям</li>
                  <li>✓ Отчёты для родителей</li>
                </ul>
              </div>
            </div>
            <p className="text-center mt-6 text-brand-text-muted font-body text-sm">
              Цена одинакова для ЕГЭ профиль и ЕГЭ база.{" "}
              <Link href="/tseny" className="text-brand-primary hover:underline font-medium">
                Подробнее о ценах и условиях
              </Link>
            </p>
          </div>
        </section>

        {/* DIRECTIONS */}
        <section className="py-14 md:py-16 bg-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8" data-animate>
            <h2 className="font-heading font-bold text-2xl md:text-3xl text-brand-dark text-center mb-4">
              Направления подготовки
            </h2>
            <p className="text-center text-brand-text-muted font-body mb-10 max-w-2xl mx-auto text-base">
              Работаю с учениками 10-11 классов онлайн по всей России, в том
              числе с учениками из Москвы и других крупных городов.
            </p>
            <div className="grid md:grid-cols-2 gap-6 max-w-2xl mx-auto">
              {directions.map((dir) => (
                <Link
                  key={dir.href}
                  href={dir.href}
                  className="relative block rounded-xl border border-brand-border p-6 hover:border-brand-primary hover:shadow-sm transition-all group"
                >
                  {dir.badge && (
                    <span className="absolute -top-3 left-5 bg-white border border-brand-accent/40 text-brand-accent text-xs font-body font-medium px-3 py-1 rounded-full">
                      {dir.badge}
                    </span>
                  )}
                  <h3 className="font-heading font-bold text-lg text-brand-dark mb-2 group-hover:text-brand-primary transition-colors">
                    {dir.title}
                  </h3>
                  <p className="font-body text-sm text-brand-text-muted leading-relaxed">
                    {dir.desc}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* REVIEWS */}
        <section className="py-14 md:py-16 bg-brand-surface">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8" data-animate>
            <h2 className="font-heading font-bold text-2xl md:text-3xl text-brand-dark text-center mb-4">
              Отзывы учеников и родителей
            </h2>
            <p className="text-center text-brand-text-muted font-body mb-8 max-w-xl mx-auto">
              Видео-отзывы родителей о подготовке к ЕГЭ по математике.
            </p>
            <div className="grid md:grid-cols-2 gap-6 max-w-2xl mx-auto">
              <a
                href={videoLong}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 bg-white rounded-xl p-6 border border-brand-border hover:border-brand-primary hover:shadow-sm transition-all"
                aria-label="Смотреть длинную версию видео-отзывов родителей на Яндекс.Диске"
              >
                <div className="w-12 h-12 bg-brand-surface rounded-full flex items-center justify-center shrink-0">
                  <svg
                    className="w-6 h-6 text-brand-primary"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </div>
                <div>
                  <p className="font-heading font-bold text-brand-dark text-sm">
                    Видео-отзывы родителей
                  </p>
                  <p className="font-body text-xs text-brand-text-muted mt-0.5">
                    Длинная версия - развёрнутые комментарии
                  </p>
                </div>
              </a>
              <a
                href={videoShort}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 bg-white rounded-xl p-6 border border-brand-border hover:border-brand-primary hover:shadow-sm transition-all"
                aria-label="Смотреть короткую версию видео-отзывов родителей на Яндекс.Диске"
              >
                <div className="w-12 h-12 bg-brand-surface rounded-full flex items-center justify-center shrink-0">
                  <svg
                    className="w-6 h-6 text-brand-primary"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </div>
                <div>
                  <p className="font-heading font-bold text-brand-dark text-sm">
                    Видео-отзывы родителей
                  </p>
                  <p className="font-body text-xs text-brand-text-muted mt-0.5">
                    Короткая версия - главные впечатления
                  </p>
                </div>
              </a>
            </div>
            <div className="text-center mt-5 space-y-2">
              {AVITO_URL && (
                <p>
                  <a
                    href={AVITO_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-brand-primary font-body text-sm font-medium hover:underline"
                  >
                    Текстовые отзывы в профиле на Авито
                  </a>
                </p>
              )}
              <p>
                <Link
                  href="/otzyvy"
                  className="text-brand-text-muted font-body text-sm hover:text-brand-primary transition-colors"
                >
                  Раздел «Отзывы» на этом сайте
                </Link>
              </p>
            </div>
          </div>
        </section>

        {/* GRADUATES */}
        <section className="py-12 bg-white border-t border-brand-border">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center" data-animate>
            <h2 className="font-heading font-bold text-xl md:text-2xl text-brand-dark mb-6">
              Ученики поступили в
            </h2>
            <div className="flex flex-wrap justify-center gap-x-8 gap-y-3 items-baseline">
              {universities.map((uni) => (
                <span
                  key={uni}
                  className="font-heading font-bold text-brand-primary text-lg md:text-xl"
                >
                  {uni}
                </span>
              ))}
              <span className="font-body text-brand-text-muted text-base">
                и другие ведущие вузы России
              </span>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-14 md:py-16 bg-brand-surface" id="faq">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8" data-animate>
            <h2 className="font-heading font-bold text-2xl md:text-3xl text-brand-dark text-center mb-10">
              Частые вопросы об онлайн-занятиях
            </h2>
            <FAQAccordion items={faqItems} bgWhite />
            <p className="text-center mt-8">
              <Link
                href="/voprosy"
                className="text-brand-primary font-body font-medium hover:underline"
              >
                Все вопросы и ответы
              </Link>
            </p>
          </div>
        </section>

        {/* FINAL CTA */}
        <section className="py-16 md:py-20 bg-brand-dark text-white">
          <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center" data-animate>
            <h2 className="font-heading font-bold text-2xl md:text-3xl mb-4">
              Первый шаг - бесплатный пробный урок
            </h2>
            <p className="font-body text-white/70 text-lg mb-8 leading-relaxed">
              Напишите в Telegram: познакомимся, разберём одну тему и вы
              решите, подходит ли формат вашему ребёнку. Без давления
              и без обязательств.
            </p>
            <ContactCTA
              label="Написать в Telegram"
              message="Здравствуйте! Хочу записаться на пробный урок по математике."
              size="lg"
            />
            <div className="mt-10 pt-8 border-t border-white/10">
              <p className="text-white/50 text-sm font-body mb-4">
                Готовим к экзаменам:
              </p>
              <div className="flex flex-wrap justify-center gap-x-6 gap-y-2">
                <Link
                  href="/ege/profil"
                  className="text-white/70 hover:text-white text-sm font-body hover:underline transition-colors"
                >
                  ЕГЭ профильный
                </Link>
                <span className="text-white/20" aria-hidden="true">•</span>
                <Link
                  href="/ege/baza"
                  className="text-white/70 hover:text-white text-sm font-body hover:underline transition-colors"
                >
                  ЕГЭ базовый
                </Link>
                <span className="text-white/20" aria-hidden="true">•</span>
                <Link
                  href="/probnyj-urok"
                  className="text-white/70 hover:text-white text-sm font-body hover:underline transition-colors"
                >
                  Пробный урок
                </Link>
              </div>
            </div>
          </div>
        </section>

      </main>
      <Footer />
    </>
  );
}
