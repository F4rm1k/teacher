import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { siteConfig, clientData, casesData } from "@/lib/site";
import ContactCTA from "@/components/contact/ContactCTA";
import JsonLd from "@/components/seo/JsonLd";
import BreadcrumbSchema from "@/components/seo/BreadcrumbSchema";
import FAQSchema from "@/components/seo/FAQSchema";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import FAQAccordion from "@/components/ui/FAQAccordion";

const SITE_URL = siteConfig.brand.site_url ?? "https://example.com";
const PAGE_URL = `${SITE_URL}/kejsy`;

export const metadata: Metadata = {
  title: "Результаты учеников ЕГЭ по математике | Кейсы | Артём Чернов",
  description:
    "Результаты учеников репетитора по математике ЕГЭ: из 27 до 88 (МГУ), из 60 до 98 (ВШЭ). ЕГЭ-2026: средний 86,8 у 56 учеников. Пробный урок в Telegram.",
  alternates: { canonical: PAGE_URL },
  robots: { index: true, follow: true },
  openGraph: {
    title: "Результаты учеников ЕГЭ по математике | Артём Чернов",
    description:
      "Реальные кейсы: Соня - 88 и МГУ, Никита - 98 и ВШЭ на бюджет, Антон - 92 и РАНХиГС. ЕГЭ-2026: 56 учеников, средний балл 86,8.",
    url: PAGE_URL,
    siteName: "Артём Чернов - репетитор по математике",
    locale: "ru_RU",
    type: "website",
    images: [
      {
        url: `${SITE_URL}/opengraph-image`,
        width: 1200,
        height: 630,
        alt: "Результаты учеников Артёма Чернова на ЕГЭ по математике: средний балл 86,8",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Результаты учеников ЕГЭ по математике | Артём Чернов",
    description:
      "Реальные кейсы: из 27 до 88 (МГУ), из 60 до 98 (ВШЭ), из 52 до 92 (РАНХиГС). ЕГЭ-2026: средний балл 86,8.",
    images: [
      {
        url: `${SITE_URL}/opengraph-image`,
        alt: "Результаты учеников Артёма Чернова на ЕГЭ по математике",
      },
    ],
  },
  other: { "theme-color": siteConfig.brand.colors.primary },
};

// WebP images converted from PHOTO/client/ via npm run convert-photos
const CASE_IMAGES: Record<string, string> = {
  case_001: "/images/client/case-sonya-result.webp",
  case_002: "/images/client/case-nikita-result.webp",
  case_003: "/images/client/case-anton-portrait.webp",
};

const CASE_ALT: Record<string, string> = {
  case_001:
    "Результат ЕГЭ по математике: 88 баллов. Кейс Сони Рубецкой, поступившей в МГУ на экономический факультет",
  case_002:
    "Результат ЕГЭ по математике: 98 баллов. Кейс Никиты, поступившего в НИУ ВШЭ на бюджет",
  case_003:
    "Антон - ученик Артёма Чернова: 92 балла на ЕГЭ по профильной математике, поступил в РАНХиГС",
};

const CASE_SECONDARY_RESULT: Record<string, string | null> = {
  case_001: null,
  case_002: null,
  case_003: null,
};

const CASE_H3: Record<string, string> = {
  case_001:
    "Соня Рубецкая: с 27 до 88 баллов по профильной математике, МГУ",
  case_002: "Никита: с 60 до 98 баллов, НИУ ВШЭ на бюджет",
  case_003:
    "Антон: с 40 до 92 баллов, РАНХиГС, Прикладная информатика",
};

const casesSchemaData = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Подготовка к ЕГЭ по профильной математике",
  url: PAGE_URL,
  provider: {
    "@type": "Person",
    name: clientData.brand.person_full_name,
    jobTitle: "Репетитор по математике, действующий эксперт ЕГЭ",
    url: `${SITE_URL}/o-repetitore`,
  },
  review: casesData.cases
    .filter((c) => c.consent_signed)
    .map((c) => ({
      "@type": "Review",
      author: { "@type": "Person", name: c.name },
      reviewBody: c.results_after[0],
      reviewRating: {
        "@type": "Rating",
        ratingValue: "5",
        bestRating: "5",
        worstRating: "1",
      },
    })),
};

const ege2026Stats = [
  {
    value: clientData.results.students_last_season_count.toString(),
    label: "учеников сдавали ЕГЭ-2026",
  },
  {
    value: clientData.results.average_score_last_season
      .toString()
      .replace(".", ","),
    label: "средний балл по потоку",
  },
  {
    value: clientData.results.ege_90_plus_count.toString(),
    label: "человек набрали 90 и выше",
  },
  {
    value: clientData.results.ege_100_count.toString(),
    label: "стобалльника",
  },
];

const methodPoints = [
  {
    title: "Подготовка от конкретных пробелов, а не по программе",
    text: "Артём сначала выясняет, какие задания ученик стабильно теряет на пробниках. Дальше работа идёт точечно: не «пройдём всё с начала», а «закроем конкретные бреши в первой и второй части».",
  },
  {
    title: "Домашнее задание проверяется до урока",
    text: "Не раз в неделю на занятии, а каждый раз перед уроком. Артём видит реальные ошибки - и занятие начинается с их разбора, а не с теории, которую ученик уже понял.",
  },
  {
    title: "Таблица прогресса по каждому из 19 заданий",
    text: "Родители и ученик в любой момент видят: какое задание отработано, какое ещё нет. Не ощущение «занимаемся», а конкретная картина: задание 11 - 80%, задание 18 - 40%.",
  },
  {
    title: "Знание критериев проверки изнутри",
    text: "Артём - действующий эксперт ЕГЭ по математике. Он проверяет реальные работы на экзамене и знает, за что снимают баллы во второй части. Это влияет на то, как ученики оформляют решения.",
  },
];

const faqItems = [
  {
    question: "Все кейсы на этой странице реальные?",
    answer:
      "Да. Каждый кейс опубликован с письменного согласия ученика или его родителей. Артём сам собирает согласия: ученик узнаёт об этом ещё на пробном занятии. Имена и баллы не изменены. По запросу Артём может предоставить скриншоты официальных результатов ЕГЭ.",
  },
  {
    question: "Гарантирует ли Артём определённый балл?",
    answer:
      "Нет, и это честная позиция. Любая публичная гарантия конкретного балла - это маркетинговый ход. Что даёт Артём: систему подготовки, еженедельные отчёты родителям, таблицу прогресса по каждому из 19 заданий и знание критериев оценивания изнутри (он действующий эксперт ЕГЭ). Средний балл учеников ЕГЭ-2026 - 86,8. Это честный ориентир, не обещание.",
  },
  {
    question: "Как ученики с низким стартовым баллом достигли 90 и выше?",
    answer:
      "Общее в этих историях: не хватало не способностей, а системы. Артём строит подготовку от конкретных пробелов: сначала стабилизирует первую часть (12 заданий), потом переходит к сложным задачам второй части. Домашние задания проверяются до урока - это даёт постоянную обратную связь и убирает учёбу без понимания.",
  },
  {
    question: "Как записаться на занятия к Артёму?",
    answer:
      "Напишите в Telegram @l4gh7. Первым будет бесплатный пробный урок: Артём познакомится с уровнем ученика, разберёт одну тему и предложит план подготовки. После пробного - без давления: вы сами решите, подходит ли формат.",
  },
];

function CheckIcon() {
  return (
    <svg
      className="w-4 h-4 text-brand-primary shrink-0 mt-0.5"
      viewBox="0 0 20 20"
      fill="currentColor"
      aria-hidden="true"
    >
      <path
        fillRule="evenodd"
        d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
        clipRule="evenodd"
      />
    </svg>
  );
}

function CheckIconSuccess() {
  return (
    <svg
      className="w-4 h-4 text-brand-success shrink-0"
      viewBox="0 0 20 20"
      fill="currentColor"
      aria-hidden="true"
    >
      <path
        fillRule="evenodd"
        d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
        clipRule="evenodd"
      />
    </svg>
  );
}

function ArrowRightIcon() {
  return (
    <svg
      className="w-4 h-4 text-brand-text-muted shrink-0"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M13 7l5 5m0 0l-5 5m5-5H6"
      />
    </svg>
  );
}

export default function CasesPage() {
  const cases = casesData.cases.filter((c) => c.consent_signed);
  const universities = clientData.results.universities_admitted_to;

  return (
    <>
      <JsonLd data={casesSchemaData} />
      <FAQSchema items={faqItems} />
      <BreadcrumbSchema
        items={[
          { name: "Главная", href: "/" },
          { name: "Кейсы учеников", href: "/kejsy" },
        ]}
      />
      <Header />
      <main id="main-content">

        {/* BREADCRUMB */}
        <nav
          aria-label="Навигация по сайту"
          className="bg-brand-surface border-b border-brand-border"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
            <ol className="flex items-center gap-2 text-sm font-body text-brand-text-muted flex-wrap">
              <li>
                <Link
                  href="/"
                  className="hover:text-brand-primary transition-colors"
                >
                  Главная
                </Link>
              </li>
              <li aria-hidden="true" className="text-brand-border">
                /
              </li>
              <li className="text-brand-dark font-medium">Кейсы учеников</li>
            </ol>
          </div>
        </nav>

        {/* HERO */}
        <section className="bg-brand-surface py-14 md:py-20">
          <div
            className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8"
            data-animate
          >
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 bg-brand-primary/10 text-brand-primary rounded-full px-4 py-1.5 text-sm font-body font-medium mb-6">
                <CheckIcon />
                ЕГЭ-2026: 56 учеников, средний балл 86,8
              </div>
              <h1 className="font-heading font-bold text-3xl md:text-4xl lg:text-5xl text-brand-dark leading-tight mb-5">
                Результаты учеников ЕГЭ по математике: 3 реальных кейса
              </h1>
              <p className="font-body text-lg text-brand-text-muted mb-8 leading-relaxed">
                Три истории учеников Артёма Чернова: с какими проблемами
                пришли, что изменилось в процессе подготовки к профильной
                математике и куда поступили. Все результаты реальные,
                опубликованы с согласия учеников.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <ContactCTA
                  label="Записаться на пробный урок"
                  message="Здравствуйте! Хочу записаться на пробный урок по математике ЕГЭ."
                  size="lg"
                />
                <Link
                  href="/otzyvy"
                  className="inline-flex items-center justify-center px-8 py-4 text-lg font-body font-medium rounded-lg border border-brand-border text-brand-text hover:bg-white transition-colors"
                >
                  Читать отзывы
                </Link>
              </div>
              <p className="mt-3 text-sm text-brand-text-muted font-body">
                Пробный урок бесплатный. Без давления и обязательств.
              </p>
            </div>
          </div>
        </section>

        {/* STATS */}
        <section className="py-12 md:py-16 bg-brand-dark text-white">
          <div
            className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8"
            data-animate
          >
            <h2 className="font-heading font-bold text-2xl md:text-3xl text-center mb-3">
              Итоги сезона ЕГЭ-2026: цифры по всему потоку
            </h2>
            <p className="text-center text-white/60 font-body mb-10 max-w-xl mx-auto">
              Все 56 учеников сдавали профильный и базовый ЕГЭ по математике в
              2026 году.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center mb-8">
              {ege2026Stats.map((stat) => (
                <div key={stat.label}>
                  <p className="font-heading font-bold text-4xl md:text-5xl text-brand-success mb-1">
                    {stat.value}
                  </p>
                  <p className="font-body text-sm text-white/60">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
            <div className="border-t border-white/10 pt-6 text-center">
              <p className="font-body text-white/50 text-sm mb-3">
                Ученики поступили в:
              </p>
              <div className="flex flex-wrap justify-center gap-x-8 gap-y-2">
                {universities.map((uni) => (
                  <span
                    key={uni}
                    className="font-heading font-bold text-white text-lg"
                  >
                    {uni}
                  </span>
                ))}
                <span className="font-body text-white/40 text-base">
                  и другие ведущие вузы
                </span>
              </div>
              <p className="mt-4 text-xs text-white/30 font-body max-w-md mx-auto">
                Минимальный балл среди учеников ЕГЭ-2026 - 64 балла. За 6 лет
                подготовлено 300+ учеников.
              </p>
            </div>
          </div>
        </section>

        {/* CASES */}
        <section className="py-14 md:py-16 bg-white">
          <div
            className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8"
            data-animate
          >
            <h2 className="font-heading font-bold text-2xl md:text-3xl text-brand-dark text-center mb-3">
              Три случая: как строилась подготовка к ЕГЭ по профильной математике
            </h2>
            <p className="text-center text-brand-text-muted font-body mb-12 max-w-2xl mx-auto">
              Разные стартовые уровни, разные проблемы - один итог: поступление
              туда, куда хотели.
            </p>
            <div className="grid md:grid-cols-3 gap-6">
              {cases.map((caseItem) => {
                const imgSrc = CASE_IMAGES[caseItem.id];
                const imgAlt = CASE_ALT[caseItem.id];
                const h3Text = CASE_H3[caseItem.id];
                const universityDisplay = `${caseItem.university}${
                  caseItem.faculty ? ` (${caseItem.faculty})` : ""
                }`;

                return (
                  <article
                    key={caseItem.id}
                    className="flex flex-col bg-brand-surface rounded-2xl border border-brand-border overflow-hidden hover:border-brand-primary/40 hover:shadow-md transition-all"
                  >
                    {imgSrc && (
                      <div className="relative w-full aspect-[4/3] bg-brand-dark">
                        <Image
                          src={imgSrc}
                          alt={imgAlt}
                          fill
                          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 33vw, 400px"
                          className="object-contain"
                        />
                      </div>
                    )}
                    <div className="flex flex-col flex-grow p-6">
                      {/* Score badge */}
                      <div className="flex items-center gap-2 flex-wrap mb-4">
                        <span className="text-xs font-body text-brand-text-muted bg-white rounded-full px-2.5 py-1 border border-brand-border">
                          {caseItem.score_initial_label
                            .replace(" на пробниках", "")
                            .replace(" балла на пробниках", "")
                            .replace(" баллов на пробниках", "")
                            .replace("около ", "~")}
                        </span>
                        <ArrowRightIcon />
                        <span className="text-xs font-heading font-bold text-white bg-brand-primary rounded-full px-2.5 py-1">
                          {caseItem.score_final} баллов ЕГЭ
                        </span>
                      </div>

                      {/* H3 */}
                      <h3 className="font-heading font-bold text-lg text-brand-dark mb-4 leading-snug">
                        {h3Text}
                      </h3>

                      {/* Problem */}
                      <div className="mb-3">
                        <p className="text-xs font-body font-semibold text-brand-text-muted uppercase tracking-wide mb-1">
                          До занятий:
                        </p>
                        <p className="font-body text-sm text-brand-text-muted leading-relaxed">
                          {caseItem.issues_before[0]}
                        </p>
                      </div>

                      {/* Result */}
                      <div className="mb-4 bg-brand-surface-accent rounded-xl p-4">
                        <p className="text-xs font-body font-semibold text-brand-accent uppercase tracking-wide mb-1">
                          Результат:
                        </p>
                        <p className="font-body text-sm text-brand-text leading-relaxed">
                          {caseItem.results_after[0]}
                        </p>
                      </div>

                      {/* University */}
                      <div className="mt-auto flex items-start gap-2">
                        <CheckIconSuccess />
                        <span className="font-body text-sm font-medium text-brand-dark">
                          {universityDisplay}
                        </span>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* METHOD */}
        <section className="py-14 md:py-16 bg-brand-surface">
          <div
            className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8"
            data-animate
          >
            <h2 className="font-heading font-bold text-2xl md:text-3xl text-brand-dark text-center mb-3">
              Что стоит за этими результатами по ЕГЭ
            </h2>
            <p className="text-center text-brand-text-muted font-body mb-10 max-w-2xl mx-auto">
              Три разных ученика, три разные истории - но в каждой есть общий
              знаменатель.
            </p>
            <div className="grid sm:grid-cols-2 gap-5">
              {methodPoints.map((item) => (
                <div
                  key={item.title}
                  className="bg-white rounded-xl p-6 border border-brand-border"
                >
                  <p className="font-heading font-bold text-brand-dark mb-2">
                    {item.title}
                  </p>
                  <p className="font-body text-sm text-brand-text-muted leading-relaxed">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* TRUST / ABOUT */}
        <section className="py-14 md:py-16 bg-white">
          <div
            className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8"
            data-animate
          >
            <h2 className="font-heading font-bold text-2xl md:text-3xl text-brand-dark text-center mb-10">
              Артём Чернов: действующий эксперт ЕГЭ, 6 лет в репетиторстве
            </h2>
            <div className="flex flex-col md:flex-row gap-8 items-center">
              <div className="shrink-0">
                <div className="relative w-48 h-56 md:w-52 md:h-64 rounded-2xl overflow-hidden shadow-md">
                  <Image
                    src={siteConfig.images.portrait_smiling}
                    alt="Артём Чернов - репетитор по математике ЕГЭ, действующий эксперт ЕГЭ"
                    fill
                    sizes="208px"
                    className="object-cover object-top"
                    priority
                  />
                </div>
              </div>
              <div>
                <ul className="space-y-3 font-body text-brand-text-muted mb-6">
                  <li className="flex items-start gap-2">
                    <CheckIcon />
                    Действующий эксперт ЕГЭ по математике: проверяет реальные
                    экзаменационные работы
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckIcon />
                    Сам сдавал профильную математику на 100 и 98 баллов
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckIcon />
                    Призёр Всероссийской олимпиады по математике (2020)
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckIcon />
                    6 лет репетиторства, 300+ учеников. ЕГЭ-2026: 56 учеников,
                    средний балл 86,8
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckIcon />
                    Мини-группы 3-5 человек, у каждого своё место на онлайн-доске
                  </li>
                </ul>
                <Link
                  href="/o-repetitore"
                  className="inline-flex items-center gap-2 text-brand-primary font-body font-medium text-sm hover:underline"
                >
                  Подробнее об Артёме и его методике
                  <svg
                    className="w-4 h-4"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z"
                      clipRule="evenodd"
                    />
                  </svg>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-14 md:py-16 bg-brand-surface" id="faq">
          <div
            className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8"
            data-animate
          >
            <h2 className="font-heading font-bold text-2xl md:text-3xl text-brand-dark text-center mb-10">
              Частые вопросы о кейсах и результатах
            </h2>
            <FAQAccordion items={faqItems} bgWhite />
          </div>
        </section>

        {/* LINKS */}
        <section className="py-14 md:py-16 bg-white">
          <div
            className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8"
            data-animate
          >
            <h2 className="font-heading font-bold text-2xl md:text-3xl text-brand-dark text-center mb-10">
              Подготовка к ЕГЭ по профильной математике с Артёмом
            </h2>
            <div className="grid md:grid-cols-3 gap-4">
              <Link
                href="/ege/profil"
                className="group flex flex-col bg-brand-surface rounded-xl p-5 border border-brand-border hover:border-brand-primary hover:shadow-sm transition-all"
              >
                <p className="font-heading font-bold text-brand-dark mb-2 group-hover:text-brand-primary transition-colors">
                  ЕГЭ: профильная математика
                </p>
                <p className="font-body text-sm text-brand-text-muted leading-relaxed flex-grow">
                  Программа, форматы занятий и цены. Средний балл учеников в
                  2026 году - 86,8.
                </p>
                <p className="mt-3 text-xs text-brand-primary font-body font-medium">
                  Подробнее о курсе
                </p>
              </Link>
              <Link
                href="/tseny"
                className="group flex flex-col bg-brand-surface rounded-xl p-5 border border-brand-border hover:border-brand-primary hover:shadow-sm transition-all"
              >
                <p className="font-heading font-bold text-brand-dark mb-2 group-hover:text-brand-primary transition-colors">
                  Стоимость занятий
                </p>
                <p className="font-body text-sm text-brand-text-muted leading-relaxed flex-grow">
                  Индивидуально 5 000 руб./60 мин. В мини-группе 1 660
                  руб./60 мин.
                </p>
                <p className="mt-3 text-xs text-brand-primary font-body font-medium">
                  Смотреть цены
                </p>
              </Link>
              <Link
                href="/otzyvy"
                className="group flex flex-col bg-brand-surface rounded-xl p-5 border border-brand-border hover:border-brand-primary hover:shadow-sm transition-all"
              >
                <p className="font-heading font-bold text-brand-dark mb-2 group-hover:text-brand-primary transition-colors">
                  Отзывы учеников и родителей
                </p>
                <p className="font-body text-sm text-brand-text-muted leading-relaxed flex-grow">
                  Видеоотзывы родителей и текстовые отзывы на Profi.ru и Авито.
                </p>
                <p className="mt-3 text-xs text-brand-primary font-body font-medium">
                  Смотреть отзывы
                </p>
              </Link>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 md:py-20 bg-brand-dark text-white">
          <div
            className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
            data-animate
          >
            <h2 className="font-heading font-bold text-2xl md:text-3xl mb-4">
              Записаться на бесплатный пробный урок
            </h2>
            <p className="font-body text-white/70 text-lg mb-8 leading-relaxed">
              Разберём одну тему, Артём оценит уровень и предложит план
              подготовки к ЕГЭ по профильной математике. Пробный урок
              бесплатный, без обязательств.
            </p>
            <ContactCTA
              label="Написать в Telegram"
              message="Здравствуйте! Хочу узнать подробнее о занятиях по математике ЕГЭ."
              size="lg"
            />
            <p className="mt-4 text-sm text-white/40 font-body">
              Артём отвечает в Telegram - @l4gh7
            </p>
          </div>
        </section>

      </main>
      <Footer />
    </>
  );
}
