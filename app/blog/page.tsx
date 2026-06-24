import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import React from "react";
import {
  siteConfig,
  clientData,
  getTelegramCTAUrl,
  TELEGRAM_USERNAME,
} from "@/lib/site";
import BreadcrumbSchema from "@/components/seo/BreadcrumbSchema";
import FAQSchema from "@/components/seo/FAQSchema";
import JsonLd from "@/components/seo/JsonLd";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import FAQAccordion from "@/components/ui/FAQAccordion";

const SITE_URL = siteConfig.brand.site_url ?? "https://example.com";
const PAGE_URL = `${SITE_URL}/blog`;

export const metadata: Metadata = {
  title: {
    absolute:
      "Блог о ЕГЭ по математике: советы, разборы, стратегии | Артём Чернов",
  },
  description:
    "Блог репетитора Артёма Чернова о ЕГЭ по математике: планирование, шкала баллов, разборы тем и советы родителям. Пробный первый урок бесплатен.",
  alternates: {
    canonical: PAGE_URL,
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Блог о ЕГЭ по математике: советы, разборы, стратегии",
    description:
      "Репетитор и действующий эксперт ЕГЭ Артём Чернов о подготовке к профильной и базовой математике. Шкала баллов, план на год, стратегия второй части. Пробный урок бесплатен.",
    url: PAGE_URL,
    siteName: "Артём Чернов - репетитор по математике",
    locale: "ru_RU",
    type: "website",
    images: [
      {
        url: `${SITE_URL}/opengraph-image`,
        width: 1200,
        height: 630,
        alt: "Артём Чернов - блог репетитора о подготовке к ЕГЭ по математике",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Блог о ЕГЭ по математике: советы, разборы, стратегии",
    description:
      "Репетитор и эксперт ЕГЭ Артём Чернов о подготовке к профильной математике. Шкала баллов, план, стратегия второй части. Пробный урок бесплатен.",
    images: [
      {
        url: `${SITE_URL}/opengraph-image`,
        alt: "Артём Чернов - блог репетитора о подготовке к ЕГЭ по математике",
      },
    ],
  },
  other: {
    "theme-color": siteConfig.brand.colors.primary,
  },
};

const telegramMessage =
  "Здравствуйте, хочу записаться на пробный урок по подготовке к ЕГЭ по математике";

interface ArticlePreview {
  title: string;
  description: string;
  category: string;
  href?: string;
}

const articlePreviews: ArticlePreview[] = [
  {
    title: "Сколько баллов нужно на ЕГЭ по профильной математике",
    description:
      "Минимальный порог для аттестата, средние баллы для поступления в МГУ, ВШЭ, Бауманку. Как рассчитать целевой балл и выстроить подготовку от него.",
    category: "Баллы и шкала",
    href: "/blog/skolko-ballov-ege-matematika-profil",
  },
  {
    title: "Демоверсия ЕГЭ по математике 2026: разбор и что изменилось",
    description:
      "Что нового в демонстрационном варианте ФИПИ 2026. Изменения в заданиях 4-5, ссылки на официальные документы.",
    category: "Структура ЕГЭ",
  },
  {
    title: "Шкала перевода баллов ЕГЭ по математике: первичные и вторичные",
    description:
      "Как 32 первичных балла превращаются в 100 тестовых. Таблица перевода и что нужно решить для достижения нужного результата.",
    category: "Баллы и шкала",
  },
  {
    title: "Минимальный балл ЕГЭ по математике: для аттестата и для вуза",
    description:
      "27 баллов для получения аттестата, 40 баллов для подачи документов в вуз. Разница и что делать, если результат ниже порога.",
    category: "Баллы и шкала",
  },
  {
    title: "Вторая часть ЕГЭ по математике: стратегия и порядок решения",
    description:
      "Не разбор конкретных задач, а тактика: с чего начинать, сколько времени на каждое задание, как получать частичные баллы.",
    category: "Стратегия",
  },
  {
    title: "Профильная математика ЕГЭ с нуля: реально ли подготовиться за год",
    description:
      "Честный ответ: зависит от стартового уровня и целевого балла. Что реально за учебный год при занятиях 2 раза в неделю.",
    category: "Стратегия",
  },
  {
    title: "План подготовки к ЕГЭ по математике на учебный год",
    description:
      "Помесячный план сентябрь - май с приоритетами по темам. Что разбирать в первую очередь, как расставить задания по сложности.",
    category: "Стратегия",
  },
  {
    title: "Если ребёнок не понимает математику: что делать родителю",
    description:
      "Причины математических пробелов, как их диагностировать и какие варианты помощи работают. Без давления и срочных выводов.",
    category: "Советы родителям",
  },
];

interface Category {
  name: string;
  description: string;
  count: number;
  icon: React.ReactNode;
}

const categories: Category[] = [
  {
    name: "Баллы и шкала",
    description:
      "Сколько нужно набрать для вуза, как устроен перевод баллов, минимальные пороги",
    count: 3,
    icon: (
      <svg
        aria-hidden="true"
        className="w-10 h-10 text-brand-primary"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
      </svg>
    ),
  },
  {
    name: "Стратегия подготовки",
    description:
      "С чего начать, как распределить темы по месяцам, как готовиться с нуля",
    count: 4,
    icon: (
      <svg
        aria-hidden="true"
        className="w-10 h-10 text-brand-primary"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
        <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
      </svg>
    ),
  },
  {
    name: "Структура ЕГЭ",
    description:
      "Формат экзамена, что изменилось в 2026, разбор демоверсии ФИПИ",
    count: 2,
    icon: (
      <svg
        aria-hidden="true"
        className="w-10 h-10 text-brand-primary"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
        <line x1="3" y1="9" x2="21" y2="9" />
        <line x1="9" y1="3" x2="9" y2="21" />
      </svg>
    ),
  },
  {
    name: "Советы родителям",
    description:
      "Как помочь ребёнку с математикой, что делать если нет прогресса",
    count: 2,
    icon: (
      <svg
        aria-hidden="true"
        className="w-10 h-10 text-brand-primary"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
  },
];

interface ExistingResource {
  href: string;
  title: string;
  description: string;
}

const existingResources: ExistingResource[] = [
  {
    href: "/ege/zadaniya",
    title: "Разборы всех 19 заданий профильного ЕГЭ",
    description:
      "Темы, баллы, уровень сложности и что проверяет каждое задание. Стратегия по целевому баллу.",
  },
  {
    href: "/ege/temy",
    title: "Темы профильного ЕГЭ по математике",
    description:
      "Логарифмы, тригонометрия, параметры, стереометрия - полный список тем с разборами и теорией.",
  },
  {
    href: "/voprosy",
    title: "Частые вопросы о подготовке к ЕГЭ",
    description:
      "Ответы на типичные вопросы родителей и учеников: формат занятий, цены, результаты.",
  },
  {
    href: "/kejsy",
    title: "Реальные результаты учеников ЕГЭ-2026",
    description:
      "Кейсы с реальными баллами учеников. Средний балл выпускников Артёма за 2026 год - 86,8.",
  },
];

const faqItems = [
  {
    question: "Чем профильный ЕГЭ по математике отличается от базового?",
    answer:
      "Профильный ЕГЭ - для поступления в технические и экономические специальности. 19 заданий, максимум 32 первичных балла, результат в 100-балльной шкале. Базовый ЕГЭ - для получения аттестата, 21 задание, оценивается по 5-балльной шкале. Артём ведёт оба уровня: для профильного - мини-группы и индивидуально, для базового - отдельный курс.",
  },
  {
    question: "С какого класса начинать подготовку к ЕГЭ по математике?",
    answer:
      "Большинство учеников Артёма начинают в 10-м или 11-м классе. Оба варианта дают результат: среди учеников ЕГЭ-2026 есть и те, кто готовился год, и те, кто - полтора года. 10-й класс даёт больше времени на понимание сложных тем, 11-й класс - возможен при дисциплинированной работе. Конкретные сроки обсуждаются на пробном уроке после диагностики уровня.",
  },
  {
    question: "Как записаться на пробный урок?",
    answer:
      "Написать Артёму в Telegram @l4gh7. Пробный урок бесплатный: Артём оценивает текущий уровень, разбирает 2-3 сложных задания и предлагает план подготовки. Дальше вы сами решаете, продолжать ли занятия.",
  },
  {
    question: "Можно ли задать вопрос напрямую без записи на урок?",
    answer:
      "Да. Вопросы по материалу из статей и по подготовке к ЕГЭ можно задать в Telegram @l4gh7. Если вопрос требует разбора конкретной задачи, удобнее обсудить на пробном уроке.",
  },
];

const collectionPageSchema = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "Блог о ЕГЭ по математике: советы, разборы, стратегии",
  description:
    "Статьи Артёма Чернова о подготовке к профильному и базовому ЕГЭ по математике. Шкала баллов, план подготовки, стратегия второй части, советы родителям.",
  url: PAGE_URL,
  author: {
    "@type": "Person",
    name: "Чернов Артём Сергеевич",
    url: `${SITE_URL}/o-repetitore`,
  },
};

const teachingYears =
  new Date().getFullYear() - clientData.credentials.tutoring_since_year;

export default function BlogPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Главная", href: "/" },
          { name: "Блог", href: "/blog" },
        ]}
      />
      <FAQSchema items={faqItems} />
      <JsonLd data={collectionPageSchema} />
      <Header />
      <main id="main-content">

        {/* Hero */}
        <section className="bg-brand-dark text-white py-14 sm:py-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8" data-animate>
            <nav aria-label="Навигация по разделам" className="mb-6 text-sm text-white/50">
              <ol className="flex flex-wrap items-center gap-1">
                <li>
                  <Link href="/" className="hover:text-white/80 transition-colors">
                    Главная
                  </Link>
                </li>
                <li aria-hidden="true" className="text-white/30">/</li>
                <li className="text-white/80">Блог</li>
              </ol>
            </nav>

            <h1 className="font-heading font-bold text-3xl sm:text-4xl lg:text-5xl leading-tight mb-6 max-w-4xl">
              Блог репетитора по математике: подготовка к ЕГЭ
            </h1>
            <p className="text-white/80 text-lg leading-relaxed max-w-3xl mb-8">
              Здесь Артём Чернов - репетитор и действующий эксперт ЕГЭ по математике - пишет
              про подготовку к профильному и базовому ЕГЭ. Про шкалу баллов, план на учебный
              год, стратегию второй части и советы для родителей. Только то, что реально нужно
              для результата.
            </p>

            <div className="flex flex-wrap gap-6 mb-10">
              {[
                { value: `${teachingYears}+`, label: "лет преподавания" },
                { value: "300+", label: "учеников за карьеру" },
                { value: "86,8", label: "средний балл ЕГЭ-2026" },
              ].map((stat) => (
                <div key={stat.label} className="flex flex-col">
                  <span className="font-heading font-bold text-2xl text-brand-accent">
                    {stat.value}
                  </span>
                  <span className="text-white/60 text-sm">{stat.label}</span>
                </div>
              ))}
            </div>

            <a
              href={getTelegramCTAUrl(telegramMessage)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Записаться на пробный урок - Telegram @${TELEGRAM_USERNAME}`}
              className="inline-flex items-center justify-center gap-2 font-body font-medium rounded-lg transition-colors px-7 py-3.5 text-base bg-brand-accent text-white hover:bg-brand-accent-dark focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-brand-dark"
            >
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.894 8.221-1.97 9.28c-.145.658-.537.818-1.084.508l-3-2.21-1.447 1.394c-.16.16-.295.295-.605.295l.213-3.053 5.56-5.023c.242-.213-.054-.333-.373-.12L7.16 13.67l-2.965-.924c-.645-.204-.657-.645.136-.953l11.57-4.461c.537-.194 1.006.131.993.889z" />
              </svg>
              Записаться на пробный урок
            </a>
          </div>
        </section>

        {/* Section 1: Categories */}
        <section className="py-14 sm:py-16 bg-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8" data-animate>
            <h2 className="font-heading font-bold text-2xl sm:text-3xl text-brand-dark mb-3">
              Темы блога о подготовке к ЕГЭ по математике
            </h2>
            <p className="text-brand-text-muted text-base leading-relaxed mb-8 max-w-3xl">
              Статьи разделены по темам. Выбирайте ту, которая актуальна сейчас.
              Первые материалы выходят с сентября 2026 года.
            </p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {categories.map((cat) => (
                <div
                  key={cat.name}
                  className="rounded-2xl border border-brand-border bg-brand-surface p-5 flex flex-col gap-3"
                >
                  <div className="shrink-0">{cat.icon}</div>
                  <div>
                    <p className="font-heading font-bold text-brand-dark text-base mb-1">
                      {cat.name}
                    </p>
                    <p className="text-brand-text-muted text-sm leading-relaxed">
                      {cat.description}
                    </p>
                  </div>
                  <p className="text-xs text-brand-text-muted mt-auto">
                    {cat.count}{" "}
                    {cat.count === 1
                      ? "статья"
                      : cat.count < 5
                        ? "статьи"
                        : "статей"}{" "}
                    - скоро
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Section 2: Upcoming articles */}
        <section className="py-14 sm:py-16 bg-brand-surface">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8" data-animate>
            <h2 className="font-heading font-bold text-2xl sm:text-3xl text-brand-dark mb-3">
              Статьи о подготовке к профильному и базовому ЕГЭ
            </h2>
            <p className="text-brand-text-muted text-base leading-relaxed mb-8 max-w-3xl">
              Ниже - темы запланированных материалов с кратким описанием. Статьи
              публикуются начиная с сентября 2026 года. Анонсы - в Telegram.
            </p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {articlePreviews.map((article) =>
                article.href ? (
                  <Link
                    key={article.title}
                    href={article.href}
                    className="group rounded-2xl border border-brand-border bg-white p-5 flex flex-col gap-3 hover:border-brand-primary hover:shadow-sm transition-all"
                  >
                    <div className="flex items-start justify-between gap-2 flex-wrap">
                      <span className="text-xs font-medium text-brand-primary bg-brand-surface px-2 py-1 rounded-full border border-brand-border shrink-0">
                        {article.category}
                      </span>
                      <span className="text-xs font-medium text-white bg-green-600 px-2 py-1 rounded-full shrink-0">
                        Опубликовано
                      </span>
                    </div>
                    <h3 className="font-heading font-bold text-brand-dark text-sm leading-snug flex-1 group-hover:text-brand-primary transition-colors">
                      {article.title}
                    </h3>
                    <p className="text-brand-text-muted text-xs leading-relaxed">
                      {article.description}
                    </p>
                    <span className="text-brand-primary text-xs font-medium mt-1 group-hover:translate-x-1 transition-transform inline-block">
                      Читать &rarr;
                    </span>
                  </Link>
                ) : (
                  <div
                    key={article.title}
                    className="rounded-2xl border border-brand-border bg-white p-5 flex flex-col gap-3"
                  >
                    <div className="flex items-start justify-between gap-2 flex-wrap">
                      <span className="text-xs font-medium text-brand-primary bg-brand-surface px-2 py-1 rounded-full border border-brand-border shrink-0">
                        {article.category}
                      </span>
                      <span className="text-xs font-medium text-white bg-brand-accent px-2 py-1 rounded-full shrink-0">
                        Скоро
                      </span>
                    </div>
                    <h3 className="font-heading font-bold text-brand-dark text-sm leading-snug flex-1">
                      {article.title}
                    </h3>
                    <p className="text-brand-text-muted text-xs leading-relaxed">
                      {article.description}
                    </p>
                  </div>
                )
              )}
            </div>
            <p className="text-brand-text-muted text-sm mt-8 max-w-3xl leading-relaxed">
              Следить за выходом статей удобно через{" "}
              <a
                href={getTelegramCTAUrl(
                  "Здравствуйте, хочу следить за обновлениями блога"
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="text-brand-primary hover:text-brand-primary-hover font-medium transition-colors"
              >
                Telegram @{TELEGRAM_USERNAME}
              </a>
              . Новые материалы анонсируются там же.
            </p>
          </div>
        </section>

        {/* Section 3: Already on site */}
        <section className="py-14 sm:py-16 bg-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8" data-animate>
            <h2 className="font-heading font-bold text-2xl sm:text-3xl text-brand-dark mb-3">
              Уже доступно на сайте
            </h2>
            <p className="text-brand-text-muted text-base leading-relaxed mb-8 max-w-3xl">
              Пока блог наполняется статьями, здесь собраны разделы с полезными
              материалами для подготовки к{" "}
              <Link
                href="/ege/profil"
                className="text-brand-primary hover:text-brand-primary-hover font-medium transition-colors"
              >
                профильному ЕГЭ по математике
              </Link>
              .
            </p>
            <div className="grid sm:grid-cols-2 gap-4">
              {existingResources.map((resource) => (
                <Link
                  key={resource.href}
                  href={resource.href}
                  className="group rounded-2xl border border-brand-border bg-brand-surface p-5 flex flex-col gap-2 hover:border-brand-primary hover:shadow-sm transition-all"
                >
                  <p className="font-heading font-bold text-brand-dark text-base group-hover:text-brand-primary transition-colors leading-snug">
                    {resource.title}
                  </p>
                  <p className="text-brand-text-muted text-sm leading-relaxed">
                    {resource.description}
                  </p>
                  <span className="text-brand-primary text-xs font-medium mt-1 group-hover:translate-x-1 transition-transform inline-block">
                    Перейти &rarr;
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Section 4: About author (E-E-A-T) */}
        <section className="py-14 sm:py-16 bg-brand-surface">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8" data-animate>
            <h2 className="font-heading font-bold text-2xl sm:text-3xl text-brand-dark mb-8">
              Об авторе блога
            </h2>
            <div className="flex flex-col sm:flex-row gap-8 items-start">
              <div className="shrink-0">
                <Image
                  src={siteConfig.images.portrait_smiling}
                  alt="Артём Чернов - репетитор по математике и действующий эксперт ЕГЭ, автор блога"
                  width={240}
                  height={280}
                  priority
                  className="rounded-2xl object-cover w-full sm:w-[240px]"
                  sizes="(max-width: 640px) 100vw, 240px"
                />
              </div>
              <div className="max-w-2xl">
                <p className="font-heading text-xl font-bold text-brand-dark mb-0.5">
                  Артём Чернов
                </p>
                <p className="text-brand-text-muted text-sm mb-6">
                  Репетитор по математике. Действующий эксперт ЕГЭ. Репетиторствует с 2020 года.
                </p>
                <ul className="space-y-4">
                  {[
                    {
                      title: "Действующий эксперт ЕГЭ по математике",
                      text: "Артём проверяет экзаменационные работы участников ЕГЭ. Он точно знает, как устроена проверка второй части и за что снимают баллы. В блоге он пишет о том же - только доступным языком.",
                    },
                    {
                      title: "Сдавал ЕГЭ по математике на 100 и 98 баллов",
                      text: "Артём не только преподаёт, но и сам прошёл этот экзамен дважды с максимальным результатом. Это даёт понимание экзамена изнутри, которого нет у тех, кто только учился по учебникам.",
                    },
                    {
                      title: `${teachingYears} лет практики, 300 и более учеников`,
                      text: "За время работы Артём собрал понимание типичных ошибок: что пугает, где теряются баллы, как объяснить сложную тему понятно. Это база для статей в блоге.",
                    },
                    {
                      title: "Средний балл учеников ЕГЭ-2026: 86,8",
                      text: "56 учеников сдавали профильный ЕГЭ в 2026 году. 16 набрали 90 и выше, 2 - 100 баллов. Результаты, а не слова, показывают, что подход работает.",
                    },
                  ].map((item) => (
                    <li key={item.title} className="flex gap-3">
                      <span
                        className="text-brand-accent font-bold text-xl mt-0.5 shrink-0 leading-none"
                        aria-hidden="true"
                      >
                        •
                      </span>
                      <div>
                        <span className="font-medium text-brand-dark text-sm">
                          {item.title}.
                        </span>{" "}
                        <span className="text-brand-text-muted text-sm leading-relaxed">
                          {item.text}
                        </span>
                      </div>
                    </li>
                  ))}
                </ul>
                <div className="mt-6">
                  <Link
                    href="/o-repetitore"
                    className="text-brand-primary hover:text-brand-primary-hover font-medium text-sm transition-colors"
                  >
                    Подробнее об Артёме и его подходе к подготовке &rarr;
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 5: FAQ */}
        <section className="py-14 sm:py-16 bg-white" id="faq">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8" data-animate>
            <h2 className="font-heading font-bold text-2xl sm:text-3xl text-brand-dark text-center mb-10">
              Частые вопросы
            </h2>
            <FAQAccordion items={faqItems} bgWhite={false} />
          </div>
        </section>

        {/* CTA bottom */}
        <section className="py-16 sm:py-20 bg-brand-primary text-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="font-heading text-2xl sm:text-3xl font-bold mb-4">
              Есть вопросы по подготовке к ЕГЭ?
            </h2>
            <p className="text-white/80 text-lg mb-8 max-w-xl mx-auto leading-relaxed">
              Разберём вашу ситуацию на бесплатном пробном уроке: диагностика уровня,
              разбор 2-3 сложных тем, конкретный план подготовки.
            </p>
            <a
              href={getTelegramCTAUrl(telegramMessage)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Записаться на пробный урок - Telegram @${TELEGRAM_USERNAME}`}
              className="inline-flex items-center justify-center gap-2 font-body font-medium rounded-lg transition-colors px-8 py-4 text-lg bg-brand-accent text-white hover:bg-brand-accent-dark focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-brand-primary"
            >
              <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.894 8.221-1.97 9.28c-.145.658-.537.818-1.084.508l-3-2.21-1.447 1.394c-.16.16-.295.295-.605.295l.213-3.053 5.56-5.023c.242-.213-.054-.333-.373-.12L7.16 13.67l-2.965-.924c-.645-.204-.657-.645.136-.953l11.57-4.461c.537-.194 1.006.131.993.889z" />
              </svg>
              Написать в Telegram
            </a>
            <p className="text-white/50 text-sm mt-4">
              Пробный урок бесплатный. Оплата только за регулярные занятия.
            </p>
          </div>
        </section>

      </main>
      <Footer />
    </>
  );
}
