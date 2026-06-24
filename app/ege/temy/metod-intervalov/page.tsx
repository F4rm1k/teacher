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
const PAGE_URL = `${SITE_URL}/ege/temy/metod-intervalov`;
const TELEGRAM_MSG =
  "Здравствуйте, хочу разобрать метод интервалов и задание 15 ЕГЭ";

// title: 57 символов [50-70], description: 152 символа [140-160]
export const metadata: Metadata = {
  title: {
    absolute: "Метод интервалов: решение неравенств в ЕГЭ | Артём Чернов",
  },
  description:
    "Метод интервалов для задания 15 профильного ЕГЭ: алгоритм, примеры с рациональными и дробными неравенствами, обобщённый метод. Эксперт ЕГЭ Артём Чернов.",
  alternates: { canonical: PAGE_URL },
  robots: { index: true, follow: true },
  openGraph: {
    title: "Метод интервалов: алгоритм и примеры для ЕГЭ по математике",
    description:
      "Полный разбор метода интервалов для профильного ЕГЭ: 4-шаговый алгоритм, три разобранных примера, обобщённый метод для кратных корней. Задание 15.",
    url: PAGE_URL,
    siteName: "Артём Чернов - репетитор по математике",
    locale: "ru_RU",
    type: "article",
    images: [
      {
        url: `${SITE_URL}/opengraph-image`,
        width: 1200,
        height: 630,
        alt: "Метод интервалов для профильного ЕГЭ по математике - алгоритм",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Метод интервалов: алгоритм и примеры для ЕГЭ по математике",
    description:
      "Метод интервалов для задания 15 профильного ЕГЭ: алгоритм, примеры с рациональными и дробными неравенствами, обобщённый метод. Эксперт ЕГЭ Артём Чернов.",
    images: [
      {
        url: `${SITE_URL}/opengraph-image`,
        alt: "Метод интервалов для профильного ЕГЭ по математике - алгоритм",
      },
    ],
  },
  other: {
    "theme-color": siteConfig.brand.colors.primary,
  },
};

const faqItems = [
  {
    question: "Что такое метод интервалов?",
    answer:
      "Метод интервалов - это алгоритм решения неравенств вида f(x) > 0, < 0, >= 0 или <= 0. Суть: найти нули функции f(x), расставить их на числовой оси, определить знак f(x) на каждом промежутке и выписать те промежутки, где знак совпадает с нужным знаком неравенства.",
  },
  {
    question: "В каком задании ЕГЭ применяется метод интервалов?",
    answer:
      "Метод интервалов используется прежде всего в задании 15 профильного ЕГЭ: неравенства (до 3 баллов). Также он применяется при проверке ОДЗ в задании 13, когда нужно убедиться, что найденный корень уравнения не нарушает область допустимых значений.",
  },
  {
    question: "Что такое выколотая точка в методе интервалов?",
    answer:
      "Выколотая точка - это значение переменной, при котором знаменатель дробного выражения равен нулю. В этой точке функция не определена, поэтому неравенство не выполняется. На числовой оси выколотую точку изображают незакрашенным кружком. При нестрогом неравенстве (>= или <=) корни числителя закрашиваются, но выколотые точки всегда остаются незакрашенными.",
  },
  {
    question: "Что делать, если в неравенстве встречается кратный корень?",
    answer:
      "Применяется обобщённый метод интервалов. Если корень имеет чётную кратность, знак выражения не меняется при переходе через эту точку. Если кратность нечётная - знак меняется как обычно. Например, в (x-3)^2*(x+1) > 0 точка x=3 имеет кратность 2 (чётная), поэтому знак по обе стороны от x=3 одинаков: оба промежутка положительны.",
  },
  {
    question: "Чем метод интервалов отличается от метода рационализации?",
    answer:
      "Метод интервалов - это способ определить знак рационального выражения на числовой оси. Метод рационализации - предварительный шаг: замена логарифмического или показательного неравенства на рациональное с сохранением знака. После рационализации полученное рациональное неравенство решается методом интервалов. Оба метода работают в паре и вместе закрывают задание 15.",
  },
];

export default function MetodIntervalovPage() {
  const teachingYears =
    new Date().getFullYear() - clientData.credentials.tutoring_since_year;

  const learningResourceSchema = {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    name: "Метод интервалов для решения неравенств в ЕГЭ по математике",
    description:
      "Метод интервалов для задания 15 профильного ЕГЭ: алгоритм, примеры с рациональными и дробными неравенствами, обобщённый метод для кратных корней.",
    url: PAGE_URL,
    inLanguage: "ru",
    educationalLevel: "HighSchool",
    teaches:
      "Решение рациональных и дробно-рациональных неравенств методом интервалов",
    author: {
      "@type": "Person",
      name: "Чернов Артём Сергеевич",
      url: `${SITE_URL}/o-repetitore`,
    },
  };

  const howToSchema = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: "Как решать неравенства методом интервалов",
    description:
      "4-шаговый алгоритм применения метода интервалов для задания 15 профильного ЕГЭ по математике",
    step: [
      {
        "@type": "HowToStep",
        name: "Привести к стандартному виду",
        text: "Перенести все части неравенства в левую часть так, чтобы справа остался 0. Привести левую часть к виду произведения или дроби.",
        position: 1,
      },
      {
        "@type": "HowToStep",
        name: "Найти нули и разрывы",
        text: "Найти нули числителя (корни, при которых выражение равно нулю) и нули знаменателя (выколотые точки, где функция не определена). Записать кратность каждого нуля.",
        position: 2,
      },
      {
        "@type": "HowToStep",
        name: "Расставить знаки на промежутках",
        text: "Отметить точки на числовой оси. Определить знак в самом правом промежутке подстановкой большого числа. Двигаться влево, меняя знак при каждой точке нечётной кратности.",
        position: 3,
      },
      {
        "@type": "HowToStep",
        name: "Записать ответ",
        text: "Выписать все промежутки с нужным знаком. При строгом неравенстве граничные точки не включать. При нестрогом - включить корни числителя, но не выколотые точки.",
        position: 4,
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
          { name: "Метод интервалов", href: "/ege/temy/metod-intervalov" },
        ]}
      />
      <FAQSchema items={faqItems} />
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
                  <Link href="/" className="hover:text-white/80 transition-colors">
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
                <li className="text-white/80">Метод интервалов</li>
              </ol>
            </nav>

            <div className="inline-flex items-center gap-2 bg-white/10 rounded-full px-3 py-1 text-xs text-white/70 mb-4">
              <span>Задание 15 профильного ЕГЭ</span>
              <span aria-hidden="true">-</span>
              <span>до 3 баллов</span>
            </div>

            <h1 className="font-heading font-bold text-3xl sm:text-4xl lg:text-5xl leading-tight mb-6 max-w-3xl">
              Метод интервалов для решения неравенств в ЕГЭ по математике
            </h1>
            <p className="text-white/80 text-lg leading-relaxed max-w-3xl mb-8">
              Метод интервалов - базовый инструмент для решения неравенств
              в профильном ЕГЭ. Он работает с рациональными выражениями,
              определяя знак функции на каждом промежутке числовой оси.
              Разбираем 4-шаговый алгоритм, три типа задач и обобщённый
              метод для неравенств с кратными корнями.
            </p>

            <div className="flex flex-wrap gap-6 mb-10">
              {[
                { value: "4", label: "шага в алгоритме" },
                { value: "3", label: "типа задач с примерами" },
                { value: "задание 15", label: "основная область применения" },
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
              href={getTelegramCTAUrl(TELEGRAM_MSG)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Разобрать метод интервалов с репетитором - Telegram @${TELEGRAM_USERNAME}`}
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

        {/* Section 1: Где применяется */}
        <section className="py-14 sm:py-16 bg-brand-surface">
          <div
            className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8"
            data-animate
          >
            <h2 className="font-heading font-bold text-2xl sm:text-3xl text-brand-dark mb-4">
              Где метод интервалов встречается в профильном ЕГЭ
            </h2>
            <p className="text-brand-text-muted text-base leading-relaxed mb-8 max-w-3xl">
              Метод интервалов появляется в нескольких заданиях профильного
              ЕГЭ. Главное место - задание 15, но знание метода помогает
              и в других частях экзамена.
            </p>

            <div className="space-y-4 mb-6">
              {[
                {
                  task: "Задание 15",
                  badge: "основное",
                  badgeBg: "bg-brand-primary/10 text-brand-primary",
                  text: "Неравенства: рациональные, логарифмические, показательные. До 3 баллов. Метод интервалов применяется напрямую к рациональным неравенствам или после метода рационализации - к логарифмическим и показательным.",
                },
                {
                  task: "Задание 13",
                  badge: "дополнительно",
                  badgeBg: "bg-gray-100 text-gray-600",
                  text: "Уравнения: при проверке ОДЗ может потребоваться определить знак выражения на промежутке. Метод интервалов помогает убедиться, что найденный корень не нарушает область допустимых значений.",
                },
              ].map((item) => (
                <div
                  key={item.task}
                  className="rounded-2xl border border-brand-border bg-white p-5 flex gap-4"
                >
                  <div className="shrink-0">
                    <span
                      className={`font-heading font-bold text-sm rounded-lg px-2 py-1 ${item.badgeBg}`}
                    >
                      {item.task}
                    </span>
                    <p className="text-xs mt-2 font-medium text-gray-500">
                      {item.badge}
                    </p>
                  </div>
                  <p className="text-brand-text-muted text-sm leading-relaxed">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>

            <div className="rounded-2xl border border-brand-accent/30 bg-brand-accent/5 p-5">
              <p className="text-brand-text-muted text-sm leading-relaxed">
                Для логарифмических и показательных неравенств в задании 15
                используется связка двух методов:{" "}
                <Link
                  href="/ege/temy/metod-ratsionalizatsii"
                  className="text-brand-primary hover:text-brand-primary-hover font-medium transition-colors"
                >
                  метод рационализации
                </Link>{" "}
                переводит исходное неравенство в рациональное, а метод
                интервалов решает уже рациональное неравенство.
              </p>
            </div>
          </div>
        </section>

        {/* Section 2: Алгоритм - ЦЕНТРАЛЬНЫЙ БЛОК, поставлен раньше примеров */}
        <section className="py-14 sm:py-16 bg-white">
          <div
            className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8"
            data-animate
          >
            <h2 className="font-heading font-bold text-2xl sm:text-3xl text-brand-dark mb-4">
              Алгоритм метода интервалов: 4 шага
            </h2>
            <p className="text-brand-text-muted text-base leading-relaxed mb-8 max-w-3xl">
              Алгоритм одинаков для любого рационального неравенства.
              Различаются только детали: где выколотые точки, где закрашенные,
              где учитывать кратность корня.
            </p>

            <ol className="space-y-4 mb-8">
              {[
                {
                  n: "01",
                  title: "Привести к стандартному виду",
                  text: "Перенести всё в левую часть: неравенство должно быть вида f(x) > 0, f(x) < 0, f(x) >= 0 или f(x) <= 0. Привести f(x) к виду произведения или дроби: числитель и знаменатель разложить на множители.",
                  note: "Типичная ошибка: начинать метод до переноса в одну сторону.",
                },
                {
                  n: "02",
                  title: "Найти нули и разрывы",
                  text: "Нули числителя: значения x, при которых числитель = 0 (закрашенные точки при >= или <=). Нули знаменателя: выколотые точки - функция не определена, не входят в ответ никогда. Записать кратность каждого нуля.",
                  note: "Чётная кратность = знак не меняется. Нечётная кратность = знак меняется.",
                },
                {
                  n: "03",
                  title: "Расставить знаки на числовой оси",
                  text: "Отметить все точки на числовой оси. Определить знак f(x) на самом правом промежутке: подставить большое x (например x = 100). Двигаться влево, меняя знак при каждой точке нечётной кратности.",
                  note: "Правило чередования знаков работает только для нечётных кратностей.",
                },
                {
                  n: "04",
                  title: "Записать ответ",
                  text: "Выписать промежутки с нужным знаком. При строгом неравенстве (>, <) все граничные точки открытые. При нестрогом (>=, <=) корни числителя закрашены, выколотые точки - всегда открытые.",
                  note: "Проверить: незаполненная строка ответа = 0 баллов за задание.",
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
                    <p className="text-brand-text-muted text-sm leading-relaxed mb-2">
                      {item.text}
                    </p>
                    <p className="text-brand-text-muted text-xs italic">
                      {item.note}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Section 3: Пример 1 - простое рациональное */}
        <section className="py-14 sm:py-16 bg-brand-surface">
          <div
            className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8"
            data-animate
          >
            <h2 className="font-heading font-bold text-2xl sm:text-3xl text-brand-dark mb-4">
              Пример 1: простое рациональное неравенство
            </h2>
            <p className="text-brand-text-muted text-base leading-relaxed mb-8 max-w-3xl">
              Начнём с классики - произведение двух линейных множителей.
              На этом примере разберём, как работает правило чередования знаков
              и почему начинают с правого промежутка.
            </p>

            <div className="rounded-2xl border border-brand-border bg-white p-6">
              <p className="font-heading font-bold text-brand-dark mb-1">
                Условие
              </p>
              <p className="text-brand-text-muted text-sm mb-6">
                Решить:{" "}
                <span className="font-mono text-brand-dark font-medium text-base">
                  (x - 1)(x + 3) &gt; 0
                </span>
              </p>

              <div className="space-y-5">
                {[
                  {
                    step: "Шаг 1. Стандартный вид",
                    content:
                      "f(x) = (x - 1)(x + 3) > 0",
                    note: "Уже в нужном виде: произведение двух множителей в левой части, 0 в правой.",
                  },
                  {
                    step: "Шаг 2. Нули",
                    content:
                      "x - 1 = 0  =>  x = 1\nx + 3 = 0  =>  x = -3",
                    note: "Оба корня простые (кратность 1, нечётная). Знаменателя нет, выколотых точек нет.",
                  },
                  {
                    step: "Шаг 3. Знаки",
                    content:
                      "Правый промежуток (x > 1): подставим x = 10\n(10-1)(10+3) = 9 * 13 = 117 > 0  =>  знак (+)\n\nПереход через x = 1 (кратность 1, нечётная): знак меняется => (-) на (-3; 1)\nПереход через x = -3 (кратность 1, нечётная): знак меняется => (+) на (-inf; -3)\n\nСхема: (+) ... (-3) ... (-) ... (1) ... (+)",
                    note: "",
                  },
                  {
                    step: "Шаг 4. Ответ",
                    content:
                      "x ∈ (-∞; -3) ∪ (1; +∞)",
                    note: "Неравенство строгое (>), поэтому x = -3 и x = 1 не включаются.",
                  },
                ].map((item) => (
                  <div key={item.step} className="flex gap-3">
                    <span className="shrink-0 font-heading font-bold text-brand-primary text-xs bg-brand-primary/10 rounded-lg px-2 py-1 h-fit whitespace-nowrap">
                      {item.step}
                    </span>
                    <div>
                      <pre className="text-brand-dark text-sm font-mono whitespace-pre-wrap break-words leading-relaxed">
                        {item.content}
                      </pre>
                      {item.note && (
                        <p className="text-brand-text-muted text-xs mt-1 leading-relaxed">
                          {item.note}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Section 4: Пример 2 - дробно-рациональное с выколотой точкой */}
        <section className="py-14 sm:py-16 bg-white">
          <div
            className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8"
            data-animate
          >
            <h2 className="font-heading font-bold text-2xl sm:text-3xl text-brand-dark mb-4">
              Пример 2: дробно-рациональное неравенство с выколотой точкой
            </h2>
            <p className="text-brand-text-muted text-base leading-relaxed mb-8 max-w-3xl">
              Когда в неравенстве есть дробь, нули знаменателя становятся
              выколотыми точками. Их нельзя включать в ответ, даже
              при нестрогом неравенстве.
            </p>

            <div className="rounded-2xl border border-brand-border bg-brand-surface p-6 mb-6">
              <p className="font-heading font-bold text-brand-dark mb-1">
                Условие
              </p>
              <p className="text-brand-text-muted text-sm mb-6">
                Решить:{" "}
                <span className="font-mono text-brand-dark font-medium text-base">
                  (x - 2) / (x + 1) ≥ 0
                </span>
              </p>

              <div className="space-y-5">
                {[
                  {
                    step: "Шаг 1. Стандартный вид",
                    content:
                      "(x - 2) / (x + 1) >= 0",
                    note: "Уже в нужном виде. ОДЗ: x + 1 ≠ 0, то есть x ≠ -1.",
                  },
                  {
                    step: "Шаг 2. Нули и разрывы",
                    content:
                      "Числитель: x - 2 = 0  =>  x = 2  (закрашенная точка при >=)\nЗнаменатель: x + 1 = 0  =>  x = -1  (ВЫКОЛОТАЯ точка)",
                    note: "Важно: x = -1 всегда выколотая, даже при нестрогом >= - функция там не определена.",
                  },
                  {
                    step: "Шаг 3. Знаки",
                    content:
                      "Правый промежуток (x > 2): подставим x = 10\n(10-2)/(10+1) = 8/11 > 0  =>  знак (+)\n\nПереход через x = 2 (кратность 1, нечётная): знак меняется => (-) на (-1; 2)\nПереход через x = -1 (кратность 1, нечётная, выколотая): знак меняется => (+) на (-inf; -1)\n\nСхема: (+) ... (-1)_вык ... (-) ... [2] ... (+)",
                    note: "",
                  },
                  {
                    step: "Шаг 4. Ответ",
                    content:
                      "x ∈ (-∞; -1) ∪ [2; +∞)",
                    note: "x = 2 закрашена (нестрогое >=). x = -1 выколотая: в ответ не входит.",
                  },
                ].map((item) => (
                  <div key={item.step} className="flex gap-3">
                    <span className="shrink-0 font-heading font-bold text-brand-primary text-xs bg-brand-primary/10 rounded-lg px-2 py-1 h-fit whitespace-nowrap">
                      {item.step}
                    </span>
                    <div>
                      <pre className="text-brand-dark text-sm font-mono whitespace-pre-wrap break-words leading-relaxed">
                        {item.content}
                      </pre>
                      {item.note && (
                        <p className="text-brand-text-muted text-xs mt-1 leading-relaxed">
                          {item.note}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-brand-accent/30 bg-brand-accent/5 p-5">
              <p className="font-heading font-bold text-brand-dark text-sm mb-2">
                Ключевое правило про выколотые точки
              </p>
              <p className="text-brand-text-muted text-sm leading-relaxed">
                Нули знаменателя - точки, где дробь не определена. Именно
                поэтому они всегда выколотые: включить выколотую точку в ответ
                при нестрогом неравенстве - это грубая ошибка, которая ведёт
                к потере балла в задании 15.
              </p>
            </div>
          </div>
        </section>

        {/* Section 5: Обобщённый метод - УНИКАЛЬНАЯ секция (нет в metod-ratsionalizatsii) */}
        <section className="py-14 sm:py-16 bg-brand-surface">
          <div
            className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8"
            data-animate
          >
            <h2 className="font-heading font-bold text-2xl sm:text-3xl text-brand-dark mb-4">
              Обобщённый метод интервалов: кратные корни
            </h2>
            <p className="text-brand-text-muted text-base leading-relaxed mb-6 max-w-3xl">
              В задании 15 нередко встречаются выражения, где один из
              множителей стоит в степени больше 1. Стандартное правило
              «знак меняется при каждом переходе» здесь не работает.
              Применяется обобщённый метод интервалов.
            </p>

            <div className="rounded-2xl border border-brand-border bg-white p-5 mb-6">
              <p className="font-heading font-bold text-brand-dark mb-3">
                Правило кратности корня
              </p>
              <div className="grid sm:grid-cols-2 gap-4">
                {[
                  {
                    title: "Нечётная кратность (1, 3, 5...)",
                    text: "Знак меняется при переходе через точку. Стандартное поведение. Пример: (x - a)^1, (x - a)^3.",
                    borderColor: "border-brand-primary/30",
                    bgColor: "bg-brand-primary/5",
                  },
                  {
                    title: "Чётная кратность (2, 4, 6...)",
                    text: "Знак НЕ меняется при переходе через точку. Оба соседних промежутка имеют одинаковый знак. Пример: (x - a)^2, (x - a)^4.",
                    borderColor: "border-brand-accent/30",
                    bgColor: "bg-brand-accent/5",
                  },
                ].map((item) => (
                  <div
                    key={item.title}
                    className={`rounded-xl border p-4 ${item.borderColor} ${item.bgColor}`}
                  >
                    <p className="font-heading font-bold text-brand-dark text-sm mb-2">
                      {item.title}
                    </p>
                    <p className="text-brand-text-muted text-sm leading-relaxed">
                      {item.text}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-brand-border bg-white p-6">
              <p className="font-heading font-bold text-brand-dark mb-1">
                Пример 3: кратный корень чётной кратности
              </p>
              <p className="text-brand-text-muted text-sm mb-6">
                Решить:{" "}
                <span className="font-mono text-brand-dark font-medium text-base">
                  (x - 3)&#178;(x + 1) &gt; 0
                </span>
              </p>

              <div className="space-y-5">
                {[
                  {
                    step: "Шаг 2. Нули",
                    content:
                      "x = 3  (кратность 2 - ЧЁТНАЯ)\nx = -1  (кратность 1 - нечётная)",
                    note: "Оба корня строгого неравенства - не включаются в ответ.",
                  },
                  {
                    step: "Шаг 3. Знаки",
                    content:
                      "Правый промежуток: подставим x = 10\n(10-3)^2*(10+1) = 49*11 = 539 > 0  =>  знак (+)\n\nПереход через x = 3 (кратность 2, ЧЁТНАЯ): знак НЕ меняется => (+) на (-1; 3)\nПереход через x = -1 (кратность 1, нечётная): знак меняется => (-) на (-inf; -1)\n\nСхема: (-) ... (-1) ... (+) ... (3) ... (+)",
                    note: "Именно из-за чётной кратности знак (+) с обеих сторон от точки x = 3.",
                  },
                  {
                    step: "Шаг 4. Ответ",
                    content:
                      "x ∈ (-1; 3) ∪ (3; +∞)",
                    note: "Точка x = 3 не включается, хотя соседние промежутки имеют знак (+): сама точка даёт 0, не > 0.",
                  },
                ].map((item) => (
                  <div key={item.step} className="flex gap-3">
                    <span className="shrink-0 font-heading font-bold text-brand-primary text-xs bg-brand-primary/10 rounded-lg px-2 py-1 h-fit whitespace-nowrap">
                      {item.step}
                    </span>
                    <div>
                      <pre className="text-brand-dark text-sm font-mono whitespace-pre-wrap break-words leading-relaxed">
                        {item.content}
                      </pre>
                      {item.note && (
                        <p className="text-brand-text-muted text-xs mt-1 leading-relaxed">
                          {item.note}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Section 6: Типичные ошибки */}
        <section className="py-14 sm:py-16 bg-white">
          <div
            className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8"
            data-animate
          >
            <h2 className="font-heading font-bold text-2xl sm:text-3xl text-brand-dark mb-8">
              Типичные ошибки при методе интервалов
            </h2>

            <div className="space-y-4">
              {[
                {
                  title: "Не перенесли всё в одну сторону",
                  text: "Нельзя применять метод к неравенству вида (x-1)(x+2) > x+3 без преобразования. Нужно вычесть правую часть: (x-1)(x+2) - (x+3) > 0, раскрыть скобки и разложить на множители. Применение метода к нестандартному виду даёт неверный ответ.",
                  badge: "неверный ответ",
                  badgeBg: "bg-red-100 text-red-700",
                },
                {
                  title: "Включили выколотую точку в ответ",
                  text: "При нестрогом неравенстве (>=) нули числителя входят в ответ, нули знаменателя - никогда. Частая ошибка: при (x-2)/(x+1) >= 0 написать x ∈ [-1; 2] вместо x ∈ (-∞; -1) ∪ [2; +∞), включив выколотую точку x = -1.",
                  badge: "-1 балл",
                  badgeBg: "bg-red-100 text-red-700",
                },
                {
                  title: "Не учли кратность при обобщённом методе",
                  text: "Если в выражении стоит (x-3)^2, многие по привычке меняют знак при x = 3. Это ошибка: кратность 2 - чётная, знак не меняется. В результате из ответа выпадает промежуток, и задание решено неверно.",
                  badge: "грубая ошибка",
                  badgeBg: "bg-orange-100 text-orange-700",
                },
                {
                  title: "Неверная запись ответа",
                  text: "Ответ нужно записать в виде промежутка: x ∈ (a; b), [a; b), (-∞; a). Написать «x > 2 и x ≠ -1» допустимо, но запись «x ∈ (-∞; -1) ∪ (2; +∞)» точнее и однозначнее. Двусмысленная запись может снизить балл при строгой проверке.",
                  badge: "потеря балла",
                  badgeBg: "bg-yellow-100 text-yellow-700",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-brand-border bg-brand-surface p-5"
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

            <p className="text-brand-text-muted text-sm mt-6 leading-relaxed">
              Разобранные ошибки встречаются на реальных ЕГЭ. Все формулы
              для подготовки собраны в{" "}
              <Link
                href="/materialy"
                className="text-brand-primary hover:text-brand-primary-hover font-medium transition-colors"
              >
                шпаргалках для ЕГЭ по математике
              </Link>
              .
            </p>
          </div>
        </section>

        {/* Section 7: E-E-A-T */}
        <section className="py-14 sm:py-16 bg-brand-surface">
          <div
            className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8"
            data-animate
          >
            <h2 className="font-heading font-bold text-2xl sm:text-3xl text-brand-dark mb-8">
              Как Артём разбирает метод интервалов на занятиях
            </h2>
            <div className="flex flex-col sm:flex-row gap-8 items-start">
              <div className="shrink-0">
                <Image
                  src={siteConfig.images.portrait_thinking}
                  alt="Артём Чернов - репетитор по математике, объясняет метод интервалов для ЕГЭ"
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
                      title: "Начинает с числовой оси, а не с формул",
                      text: `За ${teachingYears} лет Артём заметил: большинство ошибок в методе интервалов - не в незнании алгоритма, а в неверной расстановке знаков. Поэтому разбор всегда начинается с наглядной числовой оси, а не с записи шагов.`,
                    },
                    {
                      title: "Разбирает обобщённый метод с первого раза",
                      text: "Кратные корни встречаются в задании 15 чаще, чем принято думать. Артём вводит правило кратности с самого начала, чтобы ученики не переучивались позже, когда задачи становятся сложнее.",
                    },
                    {
                      title: "Знает критерии оценивания изнутри",
                      text: "Как действующий эксперт ЕГЭ Артём точно знает, за что снимают баллы в задании 15. Выколотая точка в ответе - одна из главных причин потерь. На занятиях разбираются конкретные ошибки из реальных экзаменационных работ.",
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
        <section className="py-14 md:py-16 bg-white" id="faq">
          <div
            className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8"
            data-animate
          >
            <h2 className="font-heading font-bold text-2xl md:text-3xl text-brand-dark text-center mb-10">
              Частые вопросы о методе интервалов
            </h2>
            <FAQAccordion items={faqItems} bgWhite={false} />
          </div>
        </section>

        {/* CTA Bottom */}
        <section className="py-16 sm:py-20 bg-brand-primary text-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="font-heading text-2xl sm:text-3xl font-bold mb-4">
              Разберём метод интервалов и задание 15 вместе
            </h2>
            <p className="text-white/80 text-lg mb-8 max-w-xl mx-auto leading-relaxed">
              Метод интервалов в связке с{" "}
              <Link
                href="/ege/temy/metod-ratsionalizatsii"
                className="text-white underline underline-offset-2 hover:text-white/80 transition-colors"
              >
                методом рационализации
              </Link>{" "}
              полностью закрывает задание 15 профильного ЕГЭ. Артём разберёт
              оба метода на бесплатном первом занятии с разбором вашего уровня.
            </p>
            <a
              href={getTelegramCTAUrl(TELEGRAM_MSG)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Записаться на пробный урок по методу интервалов - Telegram @${TELEGRAM_USERNAME}`}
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
