import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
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
const PAGE_URL = `${SITE_URL}/materialy`;

export const metadata: Metadata = {
  title: {
    absolute:
      "Формулы и шпаргалки для ЕГЭ по математике | Артём Чернов",
  },
  description:
    "Все формулы для профильного и базового ЕГЭ по математике: что выдают в КИМ и что учить наизусть. Справочник по заданиям, составленный экспертом ЕГЭ.",
  alternates: {
    canonical: PAGE_URL,
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Формулы и шпаргалки для ЕГЭ по математике",
    description:
      "Все формулы для профильного и базового ЕГЭ по математике, организованные по заданиям и темам. Что выдают в КИМ, что учить наизусть - от действующего эксперта ЕГЭ Артёма Чернова.",
    url: PAGE_URL,
    siteName: "Артём Чернов - репетитор по математике",
    locale: "ru_RU",
    type: "website",
    images: [
      {
        url: `${SITE_URL}/opengraph-image`,
        width: 1200,
        height: 630,
        alt: "Формулы и шпаргалки для ЕГЭ по математике - справочник от Артёма Чернова",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Формулы и шпаргалки для ЕГЭ по математике",
    description:
      "Все формулы для профильного и базового ЕГЭ: что выдают в КИМ и что учить наизусть. Справочник от эксперта ЕГЭ Артёма Чернова.",
    images: [
      {
        url: `${SITE_URL}/opengraph-image`,
        alt: "Формулы и шпаргалки для ЕГЭ по математике - справочник от Артёма Чернова",
      },
    ],
  },
  other: {
    "theme-color": siteConfig.brand.colors.primary,
  },
};

const telegramMessage =
  "Здравствуйте, хочу разобраться с формулами для ЕГЭ по математике и записаться на пробный урок";

const learningResourceSchema = {
  "@context": "https://schema.org",
  "@type": "LearningResource",
  name: "Формулы и шпаргалки для ЕГЭ по математике",
  description:
    "Все формулы для профильного и базового ЕГЭ по математике, организованные по заданиям и темам. Что выдают в КИМ, что учить наизусть.",
  url: PAGE_URL,
  learningResourceType: "Reference Guide",
  educationalLevel: "Upper Secondary",
  inLanguage: "ru",
  author: {
    "@type": "Person",
    name: "Чернов Артём Сергеевич",
    url: `${SITE_URL}/o-repetitore`,
  },
};

const teachingYears =
  new Date().getFullYear() - clientData.credentials.tutoring_since_year;

// --- Data: формулы профильного ЕГЭ по разделам ---
interface ExamSection {
  tasks: string;
  title: string;
  keyFormulas: string[];
  href: string;
  hrefLabel: string;
}

const profileSections: ExamSection[] = [
  {
    tasks: "Задания 1, 3",
    title: "Планиметрия и геометрия",
    keyFormulas: [
      "Площадь треугольника: S = (1/2) · a · h",
      "Площадь трапеции: S = (a + b) / 2 · h",
      "Теорема Пифагора: a² + b² = c²",
      "Площадь круга: S = π · r²",
    ],
    href: "/ege/zadaniya",
    hrefLabel: "Разборы заданий 1 и 3",
  },
  {
    tasks: "Задание 5",
    title: "Теория вероятностей",
    keyFormulas: [
      "Классическая вероятность: P = m / n",
      "Вероятность суммы: P(A + B) = P(A) + P(B) - P(AB)",
      "Формула Бернулли: P(k) = C(n,k) · p^k · q^(n-k)",
    ],
    href: "/ege/zadaniya",
    hrefLabel: "Задание 5: теория вероятностей",
  },
  {
    tasks: "Задания 6, 13",
    title: "Тригонометрия",
    keyFormulas: [
      "Основное тождество: sin²α + cos²α = 1",
      "sin(α + β) = sinα · cosβ + cosα · sinβ  [в КИМ]",
      "cos(α + β) = cosα · cosβ - sinα · sinβ  [в КИМ]",
      "sin(2α) = 2 sinα · cosα  [в КИМ]",
      "cos(2α) = cos²α - sin²α  [в КИМ]",
    ],
    href: "/ege/temy",
    hrefLabel: "Тригонометрия: все формулы",
  },
  {
    tasks: "Задания 7, 12",
    title: "Степени, логарифмы",
    keyFormulas: [
      "log_a(x · y) = log_a(x) + log_a(y)",
      "log_a(x / y) = log_a(x) - log_a(y)",
      "log_a(x^n) = n · log_a(x)",
      "Формула перехода: log_a(b) = log_c(b) / log_c(a)",
    ],
    href: "/ege/temy",
    hrefLabel: "Логарифмы: теория и примеры",
  },
  {
    tasks: "Задания 8, 15",
    title: "Производные и первообразные",
    keyFormulas: [
      "(sin x)' = cos x",
      "(cos x)' = -sin x",
      "(x^n)' = n · x^(n-1)",
      "(ln x)' = 1/x",
      "(e^x)' = e^x",
    ],
    href: "/ege/temy",
    hrefLabel: "Производные: таблица и правила",
  },
  {
    tasks: "Задания 14, 16, 17",
    title: "Стереометрия",
    keyFormulas: [
      "Объём пирамиды: V = (1/3) · S_осн · h",
      "Объём конуса: V = (1/3) · π · r² · h",
      "Объём шара: V = (4/3) · π · r³",
      "Объём цилиндра: V = π · r² · h",
    ],
    href: "/ege/temy",
    hrefLabel: "Стереометрия: объёмы и площади",
  },
];

// --- Data: формулы векторов ---
const vectorFormulas = [
  {
    name: "Длина вектора",
    formula: "|a| = sqrt(a_x² + a_y² + a_z²)",
  },
  {
    name: "Скалярное произведение",
    formula: "a · b = a_x·b_x + a_y·b_y + a_z·b_z",
  },
  {
    name: "Угол между векторами",
    formula: "cos φ = (a · b) / (|a| · |b|)",
  },
  {
    name: "Перпендикулярность",
    formula: "a ⊥ b  ⟺  a · b = 0",
  },
];

// --- Data: ссылки на темы ---
interface TopicLink {
  href: string;
  title: string;
  note: string;
}

const topicLinks: TopicLink[] = [
  { href: "/ege/temy", title: "Логарифмы", note: "свойства, формулы, уравнения" },
  { href: "/ege/temy", title: "Тригонометрия", note: "формулы, уравнения, единичная окружность" },
  { href: "/ege/temy", title: "Производная", note: "таблица, правила, применение" },
  { href: "/ege/temy", title: "Первообразная и интеграл", note: "таблица, формула Ньютона-Лейбница" },
  { href: "/ege/temy", title: "Стереометрия", note: "объёмы, площади поверхностей" },
  { href: "/ege/temy", title: "Теория вероятностей", note: "классическая, Бернулли, условная" },
  { href: "/ege/temy", title: "Метод рационализации", note: "неравенства, OKZ, знаки" },
  { href: "/ege/temy", title: "Метод интервалов", note: "полиномы, дроби, ОЗН" },
];

// --- FAQ ---
const faqItems = [
  {
    question: "Какие формулы выдают на профильном ЕГЭ по математике?",
    answer:
      "На профильном ЕГЭ в КИМ прилагаются только 4 формулы тригонометрии: синус и косинус суммы углов и синус и косинус двойного угла. Всё остальное - таблица производных, формулы логарифмов, объёмы тел, прогрессии, теория вероятностей - нужно знать наизусть. Поэтому формулы обязательно учат, а не надеются на КИМ.",
  },
  {
    question: "Нужно ли знать все формулы наизусть для ЕГЭ по математике?",
    answer:
      "Для профильного ЕГЭ - да, большую часть. Из КИМ выдаётся только 4 тригонометрические формулы. Для базового ЕГЭ - нет: в КИМ вкладывается полноценный справочник с формулами геометрии и алгебры. На базе можно ориентироваться на справочник, но зная формулы наизусть, решаешь быстрее.",
  },
  {
    question: "Чем формулы профильного ЕГЭ отличаются от базового?",
    answer:
      "На базовом ЕГЭ в КИМ выдаётся полный справочник с большинством нужных формул: площади, объёмы, проценты, прогрессии. На профильном - только 4 тригонометрические формулы. Программа профиля включает производные, первообразные, параметры, метод рационализации - темы, которых нет в базовом уровне.",
  },
  {
    question: "Как работать с формулами при подготовке к ЕГЭ по математике?",
    answer:
      "Недостаточно просто выучить список формул - важно понимать, где и как они применяются. Артём на занятиях разбирает каждую формулу через конкретные задания ЕГЭ: сначала объясняет, откуда она берётся, потом решает типовые задачи, где она нужна. Такой подход помогает не просто запомнить, а использовать формулу на экзамене без сбоев.",
  },
];

export default function MaterialyPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Главная", href: "/" },
          { name: "Материалы", href: "/materialy" },
        ]}
      />
      <FAQSchema items={faqItems} />
      <JsonLd data={learningResourceSchema} />
      <Header />
      <main id="main-content">

        {/* Hero */}
        <section className="bg-brand-dark text-white py-14 sm:py-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8" data-animate>
            <nav aria-label="Навигация по сайту" className="mb-6 text-sm text-white/50">
              <ol className="flex flex-wrap items-center gap-1">
                <li>
                  <Link href="/" className="hover:text-white/80 transition-colors">
                    Главная
                  </Link>
                </li>
                <li aria-hidden="true" className="text-white/30">/</li>
                <li className="text-white/80">Материалы</li>
              </ol>
            </nav>

            <h1 className="font-heading font-bold text-3xl sm:text-4xl lg:text-5xl leading-tight mb-6 max-w-4xl">
              Формулы и шпаргалки для ЕГЭ по математике
            </h1>
            <p className="text-white/80 text-lg leading-relaxed max-w-3xl mb-8">
              Здесь собраны формулы для профильного и базового ЕГЭ по математике,
              организованные по заданиям и темам. Артём Чернов, действующий эксперт ЕГЭ,
              отобрал ключевые формулы по каждому разделу экзамена. Вы увидите, что именно
              выдают в КИМ, что нужно знать наизусть, и найдёте ссылки на разборы тем
              с примерами решений - для{" "}
              <Link
                href="/ege/profil"
                className="text-brand-accent hover:text-brand-accent-dark font-medium transition-colors"
              >
                профильного ЕГЭ
              </Link>{" "}
              и{" "}
              <Link
                href="/ege/baza"
                className="text-brand-accent hover:text-brand-accent-dark font-medium transition-colors"
              >
                базового уровня
              </Link>
              .
            </p>

            <div className="flex flex-wrap gap-6 mb-10">
              {[
                { value: `${teachingYears}+`, label: "лет преподавания" },
                { value: "56", label: "учеников ЕГЭ-2026" },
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
              aria-label={`Записаться на пробный урок по математике - Telegram @${TELEGRAM_USERNAME}`}
              className="inline-flex items-center justify-center gap-2 font-body font-medium rounded-lg transition-colors px-7 py-3.5 text-base bg-brand-accent text-white hover:bg-brand-accent-dark focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-brand-dark"
            >
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.894 8.221-1.97 9.28c-.145.658-.537.818-1.084.508l-3-2.21-1.447 1.394c-.16.16-.295.295-.605.295l.213-3.053 5.56-5.023c.242-.213-.054-.333-.373-.12L7.16 13.67l-2.965-.924c-.645-.204-.657-.645.136-.953l11.57-4.461c.537-.194 1.006.131.993.889z" />
              </svg>
              Записаться на пробный урок
            </a>
          </div>
        </section>

        {/* Section 1: Что выдают в КИМ */}
        <section className="py-14 sm:py-16 bg-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8" data-animate>
            <h2 className="font-heading font-bold text-2xl sm:text-3xl text-brand-dark mb-3">
              Что выдают в КИМ, а что учить наизусть
            </h2>
            <p className="text-brand-text-muted text-base leading-relaxed mb-8 max-w-3xl">
              Самый частый вопрос перед экзаменом: какие формулы дают на ЕГЭ по математике?
              Ответ зависит от уровня - профильного или базового.
            </p>
            <div className="grid sm:grid-cols-2 gap-6">
              {/* Профиль */}
              <div className="rounded-2xl border-2 border-brand-primary bg-brand-surface p-6">
                <p className="font-heading font-bold text-brand-dark text-lg mb-2">
                  Профильный ЕГЭ
                </p>
                <p className="text-brand-text-muted text-sm mb-5 leading-relaxed">
                  В КИМ профильного ЕГЭ прилагаются только 4 тригонометрические формулы.
                  Всё остальное нужно знать наизусть.
                </p>
                <div className="bg-white rounded-xl p-4 border border-brand-border mb-5">
                  <p className="font-medium text-brand-dark text-sm mb-3">
                    4 формулы, которые дают в КИМ:
                  </p>
                  <ul className="space-y-2">
                    {[
                      "sin(α + β) = sinα · cosβ + cosα · sinβ",
                      "cos(α + β) = cosα · cosβ - sinα · sinβ",
                      "sin(2α) = 2 sinα · cosα",
                      "cos(2α) = cos²α - sin²α",
                    ].map((f) => (
                      <li
                        key={f}
                        className="font-mono text-sm text-brand-primary bg-brand-surface rounded-lg px-3 py-2"
                      >
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
                <p className="text-brand-text-muted text-sm leading-relaxed">
                  Производные, логарифмы, прогрессии, объёмы тел, вероятности, векторы -
                  всё это не выдаётся. Учите наизусть.
                </p>
              </div>

              {/* База */}
              <div className="rounded-2xl border-2 border-brand-border bg-brand-surface p-6">
                <p className="font-heading font-bold text-brand-dark text-lg mb-2">
                  Базовый ЕГЭ
                </p>
                <p className="text-brand-text-muted text-sm mb-5 leading-relaxed">
                  На базовом ЕГЭ в КИМ вкладывается полноценный справочник с формулами.
                  Это официальное требование ФИПИ.
                </p>
                <div className="bg-white rounded-xl p-4 border border-brand-border mb-5">
                  <p className="font-medium text-brand-dark text-sm mb-3">
                    В справочнике базового КИМ:
                  </p>
                  <ul className="space-y-2 text-sm text-brand-text-muted">
                    {[
                      "Формулы площадей плоских фигур",
                      "Формулы объёмов тел",
                      "Основные тригонометрические формулы",
                      "Формулы прогрессий",
                      "Основные свойства степеней",
                    ].map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span className="text-brand-success font-bold mt-0.5 shrink-0" aria-hidden="true">+</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <p className="text-brand-text-muted text-sm leading-relaxed">
                  Даже с справочником важно понимать, как применять формулы. На это уходит
                  больше времени, чем кажется.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Section 2: Формулы профильного ЕГЭ по разделам */}
        <section className="py-14 sm:py-16 bg-brand-surface">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8" data-animate>
            <h2 className="font-heading font-bold text-2xl sm:text-3xl text-brand-dark mb-3">
              Формулы профильного ЕГЭ по заданиям
            </h2>
            <p className="text-brand-text-muted text-base leading-relaxed mb-8 max-w-3xl">
              Каждый блок - ключевые формулы для конкретных заданий экзамена.
              Пометка{" "}
              <span className="font-mono text-xs bg-brand-primary text-white px-1.5 py-0.5 rounded">
                в КИМ
              </span>{" "}
              означает, что формула будет на листе у экзаменатора. Остальные - наизусть.
            </p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {profileSections.map((section) => (
                <div
                  key={section.tasks}
                  className="rounded-2xl border border-brand-border bg-white p-5 flex flex-col gap-3"
                >
                  <div className="flex items-start justify-between gap-2 flex-wrap">
                    <span className="text-xs font-medium text-brand-primary bg-brand-surface px-2 py-1 rounded-full border border-brand-border">
                      {section.tasks}
                    </span>
                  </div>
                  <h3 className="font-heading font-bold text-brand-dark text-base leading-snug">
                    {section.title}
                  </h3>
                  <ul className="space-y-1.5 flex-1">
                    {section.keyFormulas.map((f) => (
                      <li
                        key={f}
                        className="font-mono text-xs text-brand-primary bg-brand-surface rounded-lg px-2.5 py-1.5 leading-relaxed"
                      >
                        {f}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={section.href}
                    className="text-brand-primary hover:text-brand-primary-hover text-xs font-medium transition-colors mt-1 inline-block"
                  >
                    {section.hrefLabel} &rarr;
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Section 3: Тригонометрия развёрнуто */}
        <section className="py-14 sm:py-16 bg-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8" data-animate>
            <h2 className="font-heading font-bold text-2xl sm:text-3xl text-brand-dark mb-3">
              Тригонометрические формулы для ЕГЭ по математике
            </h2>
            <p className="text-brand-text-muted text-base leading-relaxed mb-8 max-w-3xl">
              Тригонометрия встречается в заданиях 6, 8 и 13 профильного ЕГЭ.
              Ниже - формулы, которые нужны для решения. Четыре из них выдаются в КИМ,
              остальные учат наизусть.
            </p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {[
                {
                  group: "Основные тождества",
                  inKim: false,
                  formulas: [
                    "sin²α + cos²α = 1",
                    "tgα = sinα / cosα",
                    "ctgα = cosα / sinα",
                    "1 + tg²α = 1 / cos²α",
                  ],
                },
                {
                  group: "Формулы суммы углов",
                  inKim: true,
                  formulas: [
                    "sin(α + β) = sinα cosβ + cosα sinβ",
                    "cos(α + β) = cosα cosβ - sinα sinβ",
                    "sin(α - β) = sinα cosβ - cosα sinβ",
                    "cos(α - β) = cosα cosβ + sinα sinβ",
                  ],
                },
                {
                  group: "Формулы двойного угла",
                  inKim: true,
                  formulas: [
                    "sin(2α) = 2 sinα · cosα",
                    "cos(2α) = cos²α - sin²α",
                    "cos(2α) = 1 - 2sin²α",
                    "cos(2α) = 2cos²α - 1",
                  ],
                },
                {
                  group: "Формулы приведения",
                  inKim: false,
                  formulas: [
                    "sin(π/2 - α) = cosα",
                    "cos(π/2 - α) = sinα",
                    "sin(π - α) = sinα",
                    "cos(π - α) = -cosα",
                  ],
                },
                {
                  group: "Значения в ключевых точках",
                  inKim: false,
                  formulas: [
                    "sin 0° = 0, cos 0° = 1",
                    "sin 30° = 1/2, cos 30° = √3/2",
                    "sin 45° = √2/2, cos 45° = √2/2",
                    "sin 60° = √3/2, cos 60° = 1/2",
                  ],
                },
                {
                  group: "Метод рационализации",
                  inKim: false,
                  formulas: [
                    "sinα = 2t / (1 + t²), t = tg(α/2)",
                    "cosα = (1 - t²) / (1 + t²)",
                    "Применяется при неравенствах с sin + cos",
                  ],
                },
              ].map((block) => (
                <div
                  key={block.group}
                  className="rounded-2xl border border-brand-border bg-brand-surface p-5"
                >
                  <div className="flex items-center gap-2 mb-4">
                    <h3 className="font-heading font-bold text-brand-dark text-sm">
                      {block.group}
                    </h3>
                    {block.inKim && (
                      <span className="text-xs font-medium bg-brand-primary text-white px-2 py-0.5 rounded shrink-0">
                        в КИМ
                      </span>
                    )}
                  </div>
                  <ul className="space-y-1.5">
                    {block.formulas.map((f) => (
                      <li
                        key={f}
                        className="font-mono text-xs text-brand-primary bg-white rounded-lg px-2.5 py-1.5 leading-relaxed border border-brand-border"
                      >
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <p className="text-brand-text-muted text-sm mt-6 max-w-3xl leading-relaxed">
              Полные разборы уравнений и неравенств с тригонометрией -
              в разделе{" "}
              <Link
                href="/ege/temy"
                className="text-brand-primary hover:text-brand-primary-hover font-medium transition-colors"
              >
                темы профильного ЕГЭ
              </Link>
              .
            </p>
          </div>
        </section>

        {/* Section 4: Формулы векторов */}
        <section className="py-14 sm:py-16 bg-brand-surface">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8" data-animate>
            <h2 className="font-heading font-bold text-2xl sm:text-3xl text-brand-dark mb-3">
              Формулы векторов для ЕГЭ
            </h2>
            <p className="text-brand-text-muted text-base leading-relaxed mb-8 max-w-3xl">
              Векторы встречаются в задании 3 профильного ЕГЭ (планиметрия) и в заданиях
              по стереометрии (14, 17). В КИМ формулы векторов не выдаются.
            </p>
            <div className="grid sm:grid-cols-2 gap-4 max-w-3xl">
              {vectorFormulas.map((vf) => (
                <div
                  key={vf.name}
                  className="rounded-xl border border-brand-border bg-white p-4"
                >
                  <p className="text-brand-text-muted text-xs mb-2 font-medium uppercase tracking-wide">
                    {vf.name}
                  </p>
                  <p className="font-mono text-sm text-brand-primary leading-relaxed">
                    {vf.formula}
                  </p>
                </div>
              ))}
            </div>
            <div className="mt-6 rounded-xl border border-brand-border bg-white p-4 max-w-3xl">
              <p className="font-medium text-brand-dark text-sm mb-2">
                Вычитание координат:
              </p>
              <p className="font-mono text-sm text-brand-primary">
                AB = (x_B - x_A, y_B - y_A, z_B - z_A)
              </p>
            </div>
          </div>
        </section>

        {/* Section 5: Шпаргалки по темам - перелинковка */}
        <section className="py-14 sm:py-16 bg-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8" data-animate>
            <h2 className="font-heading font-bold text-2xl sm:text-3xl text-brand-dark mb-3">
              Шпаргалки по темам: формулы и разборы
            </h2>
            <p className="text-brand-text-muted text-base leading-relaxed mb-8 max-w-3xl">
              Для каждой темы подготовлен отдельный раздел с формулами, разбором типовых
              заданий и примерами решений. Это подробнее, чем быстрый справочник выше.
            </p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {topicLinks.map((topic) => (
                <Link
                  key={topic.title}
                  href={topic.href}
                  className="group rounded-2xl border border-brand-border bg-brand-surface p-4 flex flex-col gap-2 hover:border-brand-primary hover:shadow-sm transition-all"
                >
                  <p className="font-heading font-bold text-brand-dark text-sm group-hover:text-brand-primary transition-colors leading-snug">
                    {topic.title}
                  </p>
                  <p className="text-brand-text-muted text-xs leading-relaxed">
                    {topic.note}
                  </p>
                  <span className="text-brand-primary text-xs font-medium mt-auto group-hover:translate-x-1 transition-transform inline-block">
                    Перейти &rarr;
                  </span>
                </Link>
              ))}
            </div>
            <p className="text-brand-text-muted text-sm mt-6 leading-relaxed">
              Все темы профильного ЕГЭ -{" "}
              <Link
                href="/ege/temy"
                className="text-brand-primary hover:text-brand-primary-hover font-medium transition-colors"
              >
                в разделе тем
              </Link>
              . Разборы конкретных заданий -{" "}
              <Link
                href="/ege/zadaniya"
                className="text-brand-primary hover:text-brand-primary-hover font-medium transition-colors"
              >
                в разделе заданий ЕГЭ
              </Link>
              .
            </p>
          </div>
        </section>

        {/* Section 6: Об авторе - E-E-A-T */}
        <section className="py-14 sm:py-16 bg-brand-surface">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8" data-animate>
            <h2 className="font-heading font-bold text-2xl sm:text-3xl text-brand-dark mb-8">
              Кто составлял этот справочник
            </h2>
            <div className="flex flex-col sm:flex-row gap-8 items-start">
              <div className="shrink-0">
                <Image
                  src={siteConfig.images.portrait_thinking}
                  alt="Артём Чернов - репетитор по математике и действующий эксперт ЕГЭ"
                  width={220}
                  height={260}
                  priority
                  className="rounded-2xl object-cover w-full sm:w-[220px]"
                  sizes="(max-width: 640px) 100vw, 220px"
                />
              </div>
              <div className="max-w-2xl">
                <p className="font-heading text-xl font-bold text-brand-dark mb-0.5">
                  Артём Чернов
                </p>
                <p className="text-brand-text-muted text-sm mb-6">
                  Репетитор по математике. Действующий эксперт ЕГЭ. {teachingYears} лет преподавания.
                </p>
                <ul className="space-y-4">
                  {[
                    {
                      title: "Действующий эксперт ЕГЭ по математике",
                      text: "Артём участвует в проверке экзаменационных работ. Он точно знает, по каким критериям оцениваются задания, что нужно показать в решении и за что снимают баллы.",
                    },
                    {
                      title: "Сдавал ЕГЭ на 100 и 98 баллов",
                      text: "Артём сам проходил этот экзамен дважды - в разные годы, с максимальными результатами. Поэтому знает, какие формулы реально нужны на экзамене, а не только в теории.",
                    },
                    {
                      title: "300 и более учеников за карьеру",
                      text: "За 6 лет практики Артём собрал понимание: где ученики чаще всего путают формулы, что нужно учить раньше, а что можно оставить на потом.",
                    },
                  ].map((item) => (
                    <li key={item.title} className="flex gap-3">
                      <span
                        className="text-brand-accent font-bold text-xl mt-0.5 shrink-0 leading-none"
                        aria-hidden="true"
                      >
                        &bull;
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
                    Подробнее об Артёме и его подходе &rarr;
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 7: FAQ */}
        <section className="py-14 sm:py-16 bg-white" id="faq">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8" data-animate>
            <h2 className="font-heading font-bold text-2xl sm:text-3xl text-brand-dark text-center mb-10">
              Частые вопросы о формулах для ЕГЭ
            </h2>
            <FAQAccordion items={faqItems} bgWhite={false} />
          </div>
        </section>

        {/* CTA bottom */}
        <section className="py-16 sm:py-20 bg-brand-primary text-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="font-heading text-2xl sm:text-3xl font-bold mb-4">
              Знать формулы - это половина дела
            </h2>
            <p className="text-white/80 text-lg mb-8 max-w-xl mx-auto leading-relaxed">
              На пробном уроке Артём разберёт, какие формулы у вас уже в голове,
              а какие нужно доработать. Диагностика бесплатно.
            </p>
            <a
              href={getTelegramCTAUrl(telegramMessage)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Записаться на бесплатный пробный урок - Telegram @${TELEGRAM_USERNAME}`}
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
