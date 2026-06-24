import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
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

// ---------------------------------------------------------------------------
// Типы
// ---------------------------------------------------------------------------

interface TopicMeta {
  title: string;
  description: string;
  ogTitle: string;
  ogDescription: string;
  ogImageAlt: string;
  h1: string;
}

interface FAQItem {
  question: string;
  answer: string;
}

interface Topic {
  meta: TopicMeta;
  faq: FAQItem[];
  telegramMessage: string;
}

// ---------------------------------------------------------------------------
// Данные тем
// Для добавления новой темы: добавить запись в объект + slug в generateStaticParams
// ---------------------------------------------------------------------------

const topics: Record<string, Topic> = {
  // Кластер 12, приоритет 1, Wordstat 31 602
  "metod-ratsionalizatsii": {
    meta: {
      // title: 55 символов [50-70]
      title: "Метод рационализации в ЕГЭ по математике | Артём Чернов",
      // description: 145 символов [140-160]
      description:
        "Метод рационализации для задания 15 профильного ЕГЭ: формулы, алгоритм, разобранный пример. Действующий эксперт ЕГЭ Артём Чернов объясняет метод.",
      ogTitle: "Метод рационализации: формулы и разбор задания 15 ЕГЭ",
      ogDescription:
        "Полный разбор метода рационализации для задания 15 профильного ЕГЭ по математике. Таблица формул, пошаговый алгоритм, два примера с решением. Действующий эксперт ЕГЭ.",
      ogImageAlt:
        "Метод рационализации в профильном ЕГЭ по математике - таблица формул",
      h1: "Метод рационализации в ЕГЭ по профильной математике",
    },
    faq: [
      {
        question: "Что такое метод рационализации?",
        answer:
          "Метод рационализации - это приём, позволяющий заменить логарифмическое или показательное выражение в неравенстве более простым рациональным с сохранением знака. Вместо log_a(f(x)) > 0 записывают (a-1)(f(x)-1) > 0 и применяют метод интервалов. ОДЗ при этом выписывается отдельно - метод её не заменяет.",
      },
      {
        question: "В каком задании ЕГЭ применяется метод рационализации?",
        answer:
          "Прежде всего в задании 15 профильного ЕГЭ - логарифмические и показательные неравенства (до 3 баллов). Метод полностью применим, когда логарифм сравнивается с нулём или с другим логарифмом того же основания. В заданиях 1-12 первой части метод встречается значительно реже.",
      },
      {
        question: "Нужно ли доказывать формулу рационализации на ЕГЭ?",
        answer:
          "По критериям ЕГЭ применение метода рационализации само по себе не вызывает снятия баллов, если результат записан корректно. Достаточно написать «используем метод рационализации» и сразу записать замену. Главное: обязательно указывайте ОДЗ в начале - её отсутствие ведёт к потере балла.",
      },
      {
        question: "Чем метод рационализации отличается от метода интервалов?",
        answer:
          "Метод интервалов - это способ решения рационального неравенства (произведение линейных множителей): расставляются нули, проверяется знак на промежутках. Метод рационализации - предварительный шаг: замена логарифмического или показательного выражения на рациональное. После рационализации задача решается методом интервалов. Оба метода работают вместе.",
      },
      {
        question: "Когда метод рационализации не работает?",
        answer:
          "Метод не применяется, когда логарифмы сравниваются при разных основаниях (log_2(f) > log_3(g)), или когда после замены получается нерациональное выражение. В таких случаях используют разбивку на случаи по значению основания или метод замены переменной.",
      },
    ],
    telegramMessage:
      "Здравствуйте, хочу разобрать задание 15 ЕГЭ и метод рационализации",
  },
};

// ---------------------------------------------------------------------------
// generateStaticParams
// ---------------------------------------------------------------------------

export function generateStaticParams() {
  return Object.keys(topics).map((slug) => ({ slug }));
}

// ---------------------------------------------------------------------------
// generateMetadata
// ---------------------------------------------------------------------------

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const topic = topics[slug];
  if (!topic) return {};

  const pageUrl = `${SITE_URL}/ege/temy/${slug}`;

  return {
    title: { absolute: topic.meta.title },
    description: topic.meta.description,
    alternates: { canonical: pageUrl },
    robots: { index: true, follow: true },
    openGraph: {
      title: topic.meta.ogTitle,
      description: topic.meta.ogDescription,
      url: pageUrl,
      siteName: "Артём Чернов - репетитор по математике",
      locale: "ru_RU",
      type: "article",
      images: [
        {
          url: `${SITE_URL}/opengraph-image`,
          width: 1200,
          height: 630,
          alt: topic.meta.ogImageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: topic.meta.ogTitle,
      description: topic.meta.description,
      images: [
        {
          url: `${SITE_URL}/opengraph-image`,
          alt: topic.meta.ogImageAlt,
        },
      ],
    },
    other: {
      "theme-color": siteConfig.brand.colors.primary,
    },
  };
}

// ---------------------------------------------------------------------------
// Page component
// ---------------------------------------------------------------------------

export default async function EgeTemySlugPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const topic = topics[slug];
  if (!topic) notFound();

  const { meta, faq, telegramMessage } = topic;
  const pageUrl = `${SITE_URL}/ege/temy/${slug}`;
  const teachingYears =
    new Date().getFullYear() - clientData.credentials.tutoring_since_year;

  const learningResourceSchema = {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    name: meta.h1,
    description: meta.description,
    url: pageUrl,
    inLanguage: "ru",
    educationalLevel: "HighSchool",
    teaches:
      "Решение логарифмических и показательных неравенств методом рационализации",
    author: {
      "@type": "Person",
      name: "Чернов Артём Сергеевич",
      url: `${SITE_URL}/o-repetitore`,
    },
  };

  const howToSchema = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: "Как решать неравенства методом рационализации",
    description:
      "Пошаговый алгоритм применения метода рационализации в задании 15 профильного ЕГЭ",
    step: [
      {
        "@type": "HowToStep",
        name: "Выписать ОДЗ",
        text: "Записать область допустимых значений: аргументы логарифмов больше нуля, основания больше нуля и не равны единице.",
        position: 1,
      },
      {
        "@type": "HowToStep",
        name: "Применить формулу рационализации",
        text: "Заменить логарифмическое или показательное выражение на рациональное по таблице формул метода рационализации.",
        position: 2,
      },
      {
        "@type": "HowToStep",
        name: "Решить рациональное неравенство методом интервалов",
        text: "Найти нули числителя и знаменателя, определить знаки на промежутках.",
        position: 3,
      },
      {
        "@type": "HowToStep",
        name: "Пересечь с ОДЗ",
        text: "Найти общую часть решения рационального неравенства и выписанной ОДЗ.",
        position: 4,
      },
      {
        "@type": "HowToStep",
        name: "Записать ответ",
        text: "Записать ответ в виде числового промежутка или объединения промежутков.",
        position: 5,
      },
    ],
  };

  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Главная", href: "/" },
          { name: "ЕГЭ профиль", href: "/ege/profil" },
          { name: "Темы ЕГЭ по математике", href: "/ege/temy" },
          { name: "Метод рационализации", href: `/ege/temy/${slug}` },
        ]}
      />
      <FAQSchema items={faq} />
      <JsonLd data={learningResourceSchema} />
      <JsonLd data={howToSchema} />
      <Header />
      <main id="main-content">

        {/* Hero */}
        <section className="bg-brand-dark text-white py-14 sm:py-20">
          <div
            className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8"
            data-animate
          >
            <nav
              aria-label="Навигация по разделам"
              className="mb-6 text-sm text-white/50"
            >
              <ol className="flex flex-wrap items-center gap-1">
                <li>
                  <Link
                    href="/"
                    className="hover:text-white/80 transition-colors"
                  >
                    Главная
                  </Link>
                </li>
                <li aria-hidden="true" className="text-white/30">/</li>
                <li>
                  <Link
                    href="/ege/profil"
                    className="hover:text-white/80 transition-colors"
                  >
                    ЕГЭ профиль
                  </Link>
                </li>
                <li aria-hidden="true" className="text-white/30">/</li>
                <li>
                  <Link
                    href="/ege/temy"
                    className="hover:text-white/80 transition-colors"
                  >
                    Темы
                  </Link>
                </li>
                <li aria-hidden="true" className="text-white/30">/</li>
                <li className="text-white/80">Метод рационализации</li>
              </ol>
            </nav>

            <div className="inline-flex items-center gap-2 bg-white/10 rounded-full px-3 py-1 text-xs text-white/70 mb-4">
              <span>Задание 15 профильного ЕГЭ</span>
              <span aria-hidden="true">-</span>
              <span>3 балла</span>
            </div>

            <h1 className="font-heading font-bold text-3xl sm:text-4xl lg:text-5xl leading-tight mb-6 max-w-3xl">
              {meta.h1}
            </h1>
            <p className="text-white/80 text-lg leading-relaxed max-w-3xl mb-8">
              Метод рационализации - ключевой приём для решения логарифмических
              и показательных неравенств в задании 15. Он заменяет сложное
              неравенство на рациональное с сохранением знака, после чего задача
              решается методом интервалов. Разбираем формулы, алгоритм и примеры
              с полным пошаговым решением.
            </p>

            <div className="flex flex-wrap gap-6 mb-10">
              {[
                { value: "3", label: "балла за задание 15" },
                { value: "5", label: "шагов в алгоритме" },
                { value: "2", label: "типа неравенств: log и exp" },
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
              aria-label={`Разобрать задание 15 с репетитором - Telegram @${TELEGRAM_USERNAME}`}
              className="inline-flex items-center justify-center gap-2 font-body font-medium rounded-lg transition-colors px-7 py-3.5 text-base bg-brand-accent text-white hover:bg-brand-accent-dark focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-brand-dark"
            >
              <svg
                aria-hidden="true"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.894 8.221-1.97 9.28c-.145.658-.537.818-1.084.508l-3-2.21-1.447 1.394c-.16.16-.295.295-.605.295l.213-3.053 5.56-5.023c.242-.213-.054-.333-.373-.12L7.16 13.67l-2.965-.924c-.645-.204-.657-.645.136-.953l11.57-4.461c.537-.194 1.006.131.993.889z" />
              </svg>
              Разобрать на пробном уроке
            </a>
          </div>
        </section>

        {/* Section 1: What is the method */}
        <section className="py-14 sm:py-16 bg-white">
          <div
            className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8"
            data-animate
          >
            <h2 className="font-heading font-bold text-2xl sm:text-3xl text-brand-dark mb-4">
              Что такое метод рационализации и где он применяется
            </h2>
            <p className="text-brand-text-muted text-base leading-relaxed mb-4 max-w-3xl">
              Метод рационализации позволяет заменить логарифмическое или
              показательное выражение в неравенстве на рациональное: такое,
              у которого совпадает знак при тех же значениях переменной. После
              замены неравенство становится рациональным и решается методом
              интервалов.
            </p>
            <p className="text-brand-text-muted text-base leading-relaxed mb-6 max-w-3xl">
              Метод математически строг: формулы замены обоснованы через
              монотонность логарифмической и показательной функций. Именно
              поэтому знак неравенства при замене сохраняется, а не
              переворачивается произвольно.
            </p>

            <div className="rounded-2xl border border-brand-border bg-brand-surface p-6 mb-6">
              <p className="font-heading font-bold text-brand-dark mb-4">
                Где применяется в профильном ЕГЭ
              </p>
              <ul className="space-y-3">
                {[
                  {
                    task: "Задание 15",
                    text: "Логарифмические и показательные неравенства. До 3 баллов. Основная область применения метода рационализации.",
                  },
                  {
                    task: "Задание 13",
                    text: "Уравнения с отбором корней. Метод здесь применяется редко, но может использоваться при проверке ОДЗ через неравенство.",
                  },
                ].map((item) => (
                  <li key={item.task} className="flex gap-3">
                    <span className="shrink-0 font-heading font-bold text-brand-primary text-sm bg-brand-primary/10 rounded-lg px-2 py-1 h-fit">
                      {item.task}
                    </span>
                    <span className="text-brand-text-muted text-sm leading-relaxed">
                      {item.text}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <p className="text-brand-text-muted text-sm leading-relaxed max-w-3xl">
              Метод рационализации - часть раздела{" "}
              <Link
                href="/ege/temy"
                className="text-brand-primary hover:text-brand-primary-hover font-medium transition-colors"
              >
                методов решения неравенств
              </Link>
              . Уверенное владение им вместе с{" "}
              <Link
                href="/ege/temy/metod-intervalov"
                className="text-brand-primary hover:text-brand-primary-hover font-medium transition-colors"
              >
                методом интервалов
              </Link>{" "}
              закрывает задание 15 полностью.
            </p>
          </div>
        </section>

        {/* Section 2: Formulas table */}
        <section className="py-14 sm:py-16 bg-brand-surface">
          <div
            className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8"
            data-animate
          >
            <h2 className="font-heading font-bold text-2xl sm:text-3xl text-brand-dark mb-4">
              Формулы рационализации: таблица замен
            </h2>
            <p className="text-brand-text-muted text-base leading-relaxed mb-8 max-w-3xl">
              В каждой строке: исходное неравенство и равносильное ему
              рациональное. Знак «&gt;» выбран для примера; для «≥», «&lt;»,
              «≤» таблица работает аналогично.
            </p>

            <div className="overflow-x-auto rounded-2xl border border-brand-border mb-6">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-brand-primary text-white">
                    <th className="text-left px-4 py-3 font-heading font-bold whitespace-nowrap">
                      Исходное неравенство
                    </th>
                    <th className="text-left px-4 py-3 font-heading font-bold whitespace-nowrap">
                      Рациональная замена
                    </th>
                    <th className="text-left px-4 py-3 font-heading font-bold">
                      ОДЗ (обязательно)
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    {
                      source: "log_a(f) > 0",
                      rational: "(a - 1)(f - 1) > 0",
                      odz: "f > 0, a > 0, a ≠ 1",
                    },
                    {
                      source: "log_a(f) > log_a(g)",
                      rational: "(a - 1)(f - g) > 0",
                      odz: "f > 0, g > 0, a > 0, a ≠ 1",
                    },
                    {
                      source: "log_{h(x)}(f) > 0",
                      rational: "(h(x) - 1)(f - 1) > 0",
                      odz: "h(x) > 0, h(x) ≠ 1, f > 0",
                    },
                    {
                      source: "a^{f(x)} > 1",
                      rational: "(a - 1) * f(x) > 0",
                      odz: "a > 0, a ≠ 1",
                    },
                    {
                      source: "a^{f(x)} > a^{g(x)}",
                      rational: "(a - 1)(f(x) - g(x)) > 0",
                      odz: "a > 0, a ≠ 1",
                    },
                  ].map((row, i) => (
                    <tr
                      key={row.source}
                      className={`border-t border-brand-border ${i % 2 === 0 ? "bg-white" : "bg-brand-surface"}`}
                    >
                      <td className="px-4 py-3 font-mono text-brand-primary font-medium whitespace-nowrap">
                        {row.source}
                      </td>
                      <td className="px-4 py-3 font-mono text-brand-dark whitespace-nowrap">
                        {row.rational}
                      </td>
                      <td className="px-4 py-3 text-brand-text-muted">
                        {row.odz}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="rounded-2xl border border-brand-accent/30 bg-brand-accent/5 p-5">
              <p className="font-heading font-bold text-brand-dark text-sm mb-2">
                Ключевой принцип таблицы
              </p>
              <p className="text-brand-text-muted text-sm leading-relaxed">
                Знак логарифма совпадает со знаком произведения{" "}
                <span className="font-mono text-brand-dark">
                  (основание - 1)(аргумент - 1)
                </span>
                . Если основание больше 1, логарифм возрастает и положителен
                при аргументе больше 1. Если основание в (0; 1), логарифм
                убывает и положителен при аргументе меньше 1. В обоих случаях
                знак совпадает со знаком произведения - отсюда формула.
              </p>
            </div>
          </div>
        </section>

        {/* Section 3: Logarithmic inequalities with examples */}
        <section className="py-14 sm:py-16 bg-white">
          <div
            className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8"
            data-animate
          >
            <h2 className="font-heading font-bold text-2xl sm:text-3xl text-brand-dark mb-4">
              Метод рационализации логарифмических неравенств
            </h2>
            <p className="text-brand-text-muted text-base leading-relaxed mb-8 max-w-3xl">
              Разберём на двух примерах. Второй показывает случай с основанием
              меньше 1 - классический источник ошибок: при основании в (0; 1)
              метод рационализации автоматически учитывает смену знака через
              множитель (a - 1).
            </p>

            {/* Example 1 */}
            <div className="rounded-2xl border border-brand-border bg-brand-surface p-6 mb-6">
              <p className="font-heading font-bold text-brand-dark mb-1">
                Пример 1. Основание &gt; 1
              </p>
              <p className="text-brand-text-muted text-sm mb-5">
                Решить:{" "}
                <span className="font-mono text-brand-dark font-medium">
                  log&#x2083;(x - 1) &gt; 0
                </span>
              </p>

              <div className="space-y-4">
                {[
                  {
                    step: "Шаг 1. ОДЗ",
                    content: "x - 1 > 0  →  x > 1",
                    note: "Аргумент логарифма строго положителен.",
                  },
                  {
                    step: "Шаг 2. Рационализация",
                    content: "(3 - 1)(x - 1 - 1) > 0  →  2(x - 2) > 0  →  x > 2",
                    note: "a = 3, f(x) = x - 1. Подставляем в (a - 1)(f - 1) > 0.",
                  },
                  {
                    step: "Шаг 3. Пересечение с ОДЗ",
                    content: "x > 2  и  x > 1  →  x > 2",
                    note: "Ограничение x > 2 строже, чем x > 1.",
                  },
                  {
                    step: "Ответ",
                    content: "x ∈ (2; +∞)",
                    note: "",
                  },
                ].map((item) => (
                  <div key={item.step} className="flex gap-3">
                    <span className="shrink-0 font-heading font-bold text-brand-primary text-xs bg-brand-primary/10 rounded-lg px-2 py-1 h-fit whitespace-nowrap">
                      {item.step}
                    </span>
                    <div>
                      <code className="text-brand-dark text-sm font-mono">
                        {item.content}
                      </code>
                      {item.note && (
                        <p className="text-brand-text-muted text-xs mt-1">
                          {item.note}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Example 2 */}
            <div className="rounded-2xl border border-brand-border bg-brand-surface p-6 mb-6">
              <p className="font-heading font-bold text-brand-dark mb-1">
                Пример 2. Основание в (0; 1) - знак множителя отрицателен
              </p>
              <p className="text-brand-text-muted text-xs mb-5 text-brand-text-muted">
                Именно этот случай чаще всего вызывает ошибки без метода
                рационализации.
              </p>
              <p className="text-brand-text-muted text-sm mb-5">
                Решить:{" "}
                <span className="font-mono text-brand-dark font-medium">
                  log&#x2081;&#x2080;&#x2080;&#x2085;(3x - 1) ≥ log&#x2081;&#x2080;&#x2080;&#x2085;(x + 2)
                </span>
                , где основание = 1/2
              </p>

              <div className="space-y-4">
                {[
                  {
                    step: "Шаг 1. ОДЗ",
                    content: "3x - 1 > 0  и  x + 2 > 0  →  x > 1/3",
                    note: "x + 2 > 0 при x > -2, что слабее, чем x > 1/3.",
                  },
                  {
                    step: "Шаг 2. Рационализация",
                    content: "(1/2 - 1)(3x - 1 - (x + 2)) ≥ 0  →  (-1/2)(2x - 3) ≥ 0  →  2x - 3 ≤ 0  →  x ≤ 3/2",
                    note: "a = 1/2, поэтому (a - 1) = -1/2 < 0. При умножении на отрицательное знак неравенства меняется.",
                  },
                  {
                    step: "Шаг 3. Пересечение с ОДЗ",
                    content: "x ≤ 3/2  и  x > 1/3  →  1/3 < x ≤ 3/2",
                    note: "",
                  },
                  {
                    step: "Ответ",
                    content: "x ∈ (1/3; 3/2]",
                    note: "",
                  },
                ].map((item) => (
                  <div key={item.step} className="flex gap-3">
                    <span className="shrink-0 font-heading font-bold text-brand-primary text-xs bg-brand-primary/10 rounded-lg px-2 py-1 h-fit whitespace-nowrap">
                      {item.step}
                    </span>
                    <div>
                      <code className="text-brand-dark text-sm font-mono break-all">
                        {item.content}
                      </code>
                      {item.note && (
                        <p className="text-brand-text-muted text-xs mt-1">
                          {item.note}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-green-200 bg-green-50 p-5">
              <p className="font-heading font-bold text-green-800 text-sm mb-2">
                Почему это удобнее стандартного метода?
              </p>
              <p className="text-green-800 text-sm leading-relaxed">
                Стандартный метод требует разбивать задачу на два случая:
                основание больше 1 и основание в (0; 1). Метод рационализации
                снимает это: одна формула автоматически учитывает оба случая
                через знак множителя (a - 1).
              </p>
            </div>
          </div>
        </section>

        {/* Section 4: Exponential inequalities */}
        <section className="py-14 sm:py-16 bg-brand-surface">
          <div
            className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8"
            data-animate
          >
            <h2 className="font-heading font-bold text-2xl sm:text-3xl text-brand-dark mb-4">
              Метод рационализации для показательных неравенств
            </h2>
            <p className="text-brand-text-muted text-base leading-relaxed mb-8 max-w-3xl">
              Показательные неравенства решаются тем же принципом. Формула
              замены:{" "}
              <span className="font-mono text-brand-dark">
                a^f(x) &gt; 1  ↔  (a - 1) * f(x) &gt; 0
              </span>
              . Как и в логарифмическом случае, знак множителя (a - 1)
              автоматически учитывает направление монотонности.
            </p>

            <div className="rounded-2xl border border-brand-border bg-white p-6 mb-8">
              <p className="font-heading font-bold text-brand-dark mb-1">
                Пример 3. Показательное неравенство
              </p>
              <p className="text-brand-text-muted text-sm mb-5">
                Решить:{" "}
                <span className="font-mono text-brand-dark font-medium">
                  3^(2x - 3) &gt; 1
                </span>
              </p>

              <div className="space-y-4">
                {[
                  {
                    step: "Шаг 1. ОДЗ",
                    content: "ОДЗ: x ∈ ℝ (нет ограничений для показательной функции)",
                    note: "",
                  },
                  {
                    step: "Шаг 2. Рационализация",
                    content: "(3 - 1)(2x - 3) > 0  →  2(2x - 3) > 0  →  x > 3/2",
                    note: "a = 3, f(x) = 2x - 3. Применяем: (a - 1) * f(x) > 0.",
                  },
                  {
                    step: "Ответ",
                    content: "x ∈ (3/2; +∞)",
                    note: "",
                  },
                ].map((item) => (
                  <div key={item.step} className="flex gap-3">
                    <span className="shrink-0 font-heading font-bold text-brand-primary text-xs bg-brand-primary/10 rounded-lg px-2 py-1 h-fit whitespace-nowrap">
                      {item.step}
                    </span>
                    <div>
                      <code className="text-brand-dark text-sm font-mono">
                        {item.content}
                      </code>
                      {item.note && (
                        <p className="text-brand-text-muted text-xs mt-1">
                          {item.note}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <p className="text-brand-text-muted text-sm leading-relaxed max-w-3xl">
              Для подготовки полезен справочник формул:{" "}
              <Link
                href="/materialy"
                className="text-brand-primary hover:text-brand-primary-hover font-medium transition-colors"
              >
                формулы и шпаргалки для ЕГЭ по математике
              </Link>
              . В нём собраны формулы показательных, логарифмических функций
              и их свойства.
            </p>
          </div>
        </section>

        {/* Section 5: Algorithm */}
        <section className="py-14 sm:py-16 bg-white">
          <div
            className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8"
            data-animate
          >
            <h2 className="font-heading font-bold text-2xl sm:text-3xl text-brand-dark mb-4">
              Алгоритм решения задания 15 методом рационализации
            </h2>
            <p className="text-brand-text-muted text-base leading-relaxed mb-8 max-w-3xl">
              Задание 15 оценивается до 3 баллов. Потери чаще всего связаны с
              отсутствием ОДЗ или ошибкой в записи ответа, а не с ошибкой
              в самом методе. Вот рабочий алгоритм:
            </p>

            <ol className="space-y-4 mb-8">
              {[
                {
                  n: "01",
                  title: "Выписать ОДЗ в начале",
                  text: "Аргументы всех логарифмов строго больше нуля. Основания логарифмов больше нуля и не равны единице. Записывать ОДЗ обязательно - без неё теряется балл.",
                },
                {
                  n: "02",
                  title: "Определить тип и применить нужную формулу",
                  text: "Логарифм vs нуль, логарифм vs логарифм (одинаковое основание), показательное vs 1, переменное основание - каждый тип имеет свою строку в таблице замен.",
                },
                {
                  n: "03",
                  title: "Решить рациональное неравенство методом интервалов",
                  text: "После замены получается произведение линейных (или квадратных) множителей. Найти нули, расставить знаки на промежутках, выписать решение.",
                },
                {
                  n: "04",
                  title: "Пересечь с ОДЗ",
                  text: "Взять пересечение множества из шага 3 с ОДЗ из шага 1. Это и есть итоговое решение.",
                },
                {
                  n: "05",
                  title: "Записать ответ явно",
                  text: "Ответ в виде промежутка: (a; b), [a; b), (-∞; a) и т.д. Если решений нет - написать явно. Незаполненная строка ответа равна нулю баллов.",
                },
              ].map((item) => (
                <li
                  key={item.n}
                  className="flex gap-4 rounded-2xl border border-brand-border bg-brand-surface p-5"
                >
                  <span className="font-heading font-bold text-3xl text-brand-primary/20 shrink-0 leading-none mt-1">
                    {item.n}
                  </span>
                  <div>
                    <p className="font-heading font-bold text-brand-dark text-base mb-1">
                      {item.title}
                    </p>
                    <p className="text-brand-text-muted text-sm leading-relaxed">
                      {item.text}
                    </p>
                  </div>
                </li>
              ))}
            </ol>

            <div className="rounded-2xl border border-brand-accent/30 bg-brand-accent/5 p-5">
              <p className="font-heading font-bold text-brand-dark text-sm mb-2">
                Оформление на экзамене
              </p>
              <p className="text-brand-text-muted text-sm leading-relaxed">
                На ЕГЭ достаточно написать «используем метод рационализации» и
                сразу записать замену. Доказывать формулу не нужно - метод
                признан ФИПИ. Как действующий эксперт ЕГЭ, Артём проверяет
                задания второй части и объясняет ученикам именно требования
                критериев: что обязательно, а что лишнее.
              </p>
            </div>
          </div>
        </section>

        {/* Section 6: Common mistakes */}
        <section className="py-14 sm:py-16 bg-brand-surface">
          <div
            className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8"
            data-animate
          >
            <h2 className="font-heading font-bold text-2xl sm:text-3xl text-brand-dark mb-8">
              Типичные ошибки при методе рационализации
            </h2>

            <div className="space-y-4">
              {[
                {
                  title: "Забыли записать ОДЗ",
                  text: "Самая частая причина потери балла. ОДЗ нужна всегда, даже если аргумент очевидно положителен. Если аргумент - квадратный трёхчлен с отрицательным дискриминантом, ОДЗ совпадает с ℝ - и это тоже нужно указать.",
                  badge: "-1 балл",
                  badgeBg: "bg-red-100 text-red-700",
                },
                {
                  title: "Ошибка формулы при переменном основании",
                  text: "Когда основание логарифма - функция от x, нельзя брать его как константу. Правильная формула: log_{h(x)}(f(x)) > 0 равносильно (h(x) - 1)(f(x) - 1) > 0. В ОДЗ добавляется h(x) > 0 и h(x) ≠ 1.",
                  badge: "грубая ошибка",
                  badgeBg: "bg-orange-100 text-orange-700",
                },
                {
                  title: "Не пересекли ответ с ОДЗ",
                  text: "После решения рационального неравенства нужно взять только те x, которые удовлетворяют ОДЗ. Пропустить этот шаг - значит включить в ответ запрещённые значения.",
                  badge: "неверный ответ",
                  badgeBg: "bg-red-100 text-red-700",
                },
                {
                  title: "Применяют метод при разных основаниях",
                  text: "log_2(f(x)) > log_3(g(x)) - в стандартном виде метод рационализации здесь не работает. Такие задачи решаются переходом к одному основанию или сравнением через конкретные значения.",
                  badge: "неприменимо",
                  badgeBg: "bg-yellow-100 text-yellow-700",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-brand-border bg-white p-5"
                >
                  <div className="flex flex-wrap items-start gap-3 mb-2">
                    <p className="font-heading font-bold text-brand-dark text-base">
                      {item.title}
                    </p>
                    <span
                      className={`text-xs font-bold px-2 py-1 rounded-full ${item.badgeBg}`}
                    >
                      {item.badge}
                    </span>
                  </div>
                  <p className="text-brand-text-muted text-sm leading-relaxed">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Section 7: E-E-A-T */}
        <section className="py-14 sm:py-16 bg-white">
          <div
            className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8"
            data-animate
          >
            <h2 className="font-heading font-bold text-2xl sm:text-3xl text-brand-dark mb-8">
              Как Артём объясняет метод рационализации на занятиях
            </h2>
            <div className="flex flex-col sm:flex-row gap-8 items-start">
              <div className="shrink-0">
                <Image
                  src={siteConfig.images.portrait_working_laptop}
                  alt="Артём Чернов - действующий эксперт ЕГЭ по математике, разбирает методы решения неравенств"
                  width={240}
                  height={280}
                  className="rounded-2xl object-cover w-full sm:w-[240px]"
                  sizes="(max-width: 640px) 100vw, 240px"
                />
              </div>
              <div className="max-w-xl">
                <p className="font-heading text-lg font-bold text-brand-dark mb-0.5">
                  Артём Чернов
                </p>
                <p className="text-brand-text-muted text-sm mb-5">
                  Действующий эксперт ЕГЭ по математике. Репетиторствует с 2020
                  года. Сам сдавал профильную математику на 100 и 98 баллов.
                </p>
                <ul className="space-y-4">
                  {[
                    {
                      title: "Выводит формулу, а не просто даёт её",
                      text: "На занятии Артём показывает, откуда берётся формула рационализации - через монотонность логарифмической функции. Ученик понимает, почему замена сохраняет знак, и не путается при нестандартных заданиях.",
                    },
                    {
                      title: "Знает критерии оценивания изнутри",
                      text: `Как действующий эксперт ЕГЭ Артём проверяет задания 13-19 второй части. Он точно знает, за что снимают баллы в задании 15: чаще всего - за отсутствие ОДЗ или неверную запись ответа, а не за ошибку в самом методе.`,
                    },
                    {
                      title: "Метод интервалов разбирается параллельно",
                      text: `За ${teachingYears} лет Артём заметил: ученики, которые не освоили метод интервалов, останавливаются после рационализации. Поэтому оба метода разбираются в связке - сначала метод интервалов, затем рационализация как надстройка.`,
                    },
                  ].map((item) => (
                    <li key={item.title} className="flex gap-3">
                      <span
                        className="text-brand-accent font-bold text-lg mt-0.5 shrink-0 leading-none"
                        aria-hidden="true"
                      >
                        -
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
                <div className="mt-5">
                  <Link
                    href="/o-repetitore"
                    className="text-brand-primary hover:text-brand-primary-hover font-medium text-sm transition-colors"
                  >
                    Подробнее об Артёме и подходе к подготовке &rarr;
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 8: FAQ */}
        <section className="py-14 sm:py-16 bg-brand-surface" id="faq">
          <div
            className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8"
            data-animate
          >
            <h2 className="font-heading font-bold text-2xl sm:text-3xl text-brand-dark text-center mb-10">
              Частые вопросы о методе рационализации
            </h2>
            <FAQAccordion items={faq} bgWhite />
          </div>
        </section>

        {/* CTA Bottom */}
        <section className="py-16 sm:py-20 bg-brand-primary text-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="font-heading text-2xl sm:text-3xl font-bold mb-4">
              Разберём задание 15 вместе на пробном уроке
            </h2>
            <p className="text-white/80 text-lg mb-8 max-w-xl mx-auto leading-relaxed">
              Метод рационализации и метод интервалов вместе - это полное
              закрытие задания 15 профильного ЕГЭ. Артём разберёт оба метода
              на бесплатном первом занятии с разбором вашего уровня.
            </p>
            <a
              href={getTelegramCTAUrl(telegramMessage)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Записаться на пробный урок по заданию 15 ЕГЭ - Telegram @${TELEGRAM_USERNAME}`}
              className="inline-flex items-center justify-center gap-2 font-body font-medium rounded-lg transition-colors px-8 py-4 text-lg bg-brand-accent text-white hover:bg-brand-accent-dark focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-brand-primary"
            >
              <svg
                aria-hidden="true"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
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
