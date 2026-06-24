import type { Metadata } from "next";
import Link from "next/link";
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
const PAGE_URL = `${SITE_URL}/ege/temy/proizvodnaya`;
const TELEGRAM_MSG =
  "Здравствуйте, хочу разобрать производную и задания 8, 9, 12 ЕГЭ";

// title: 65 симв. [50-70], description: 147 симв. [140-160]
export const metadata: Metadata = {
  title: {
    absolute:
      "Производная в ЕГЭ по математике: задания 8, 9 и 12 | Артём Чернов",
  },
  description:
    "Производная в профильном ЕГЭ по математике: задания 8, 9 и 12, таблица формул, правила дифференцирования, анализ графика. Эксперт ЕГЭ Артём Чернов.",
  alternates: { canonical: PAGE_URL },
  robots: { index: true, follow: true },
  openGraph: {
    title:
      "Производная в профильном ЕГЭ: таблица формул и алгоритм разбора",
    description:
      "Где в ЕГЭ нужна производная, таблица формул наизусть, правила дифференцирования, алгоритм исследования функции. Задания 8, 9 и 12 профильного ЕГЭ.",
    url: PAGE_URL,
    siteName: "Артём Чернов - репетитор по математике",
    locale: "ru_RU",
    type: "article",
    images: [
      {
        url: `${SITE_URL}/opengraph-image`,
        width: 1200,
        height: 630,
        alt: "Производная в профильном ЕГЭ по математике - таблица формул",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Производная в профильном ЕГЭ: таблица формул и алгоритм разбора",
    description:
      "Производная в профильном ЕГЭ по математике: задания 8, 9 и 12, таблица формул, правила дифференцирования, анализ графика. Эксперт ЕГЭ Артём Чернов.",
    images: [
      {
        url: `${SITE_URL}/opengraph-image`,
        alt: "Производная в профильном ЕГЭ по математике - таблица формул",
      },
    ],
  },
  other: {
    "theme-color": siteConfig.brand.colors.primary,
  },
};

const faqItems = [
  {
    question: "В каких заданиях профильного ЕГЭ встречается производная?",
    answer:
      "Производная встречается в трёх заданиях профильного ЕГЭ: задание 8 (1 балл) - анализ графика, монотонность, касательная; задание 9 (1 балл) - физический смысл, скорость и ускорение; задание 12 (до 3 баллов) - аналитическое исследование функции. Суммарно тема производной может дать до 5 баллов в одном варианте.",
  },
  {
    question: "Дают ли таблицу производных на ЕГЭ по математике?",
    answer:
      "Нет. В КИМ профильного ЕГЭ по математике таблица производных не выдаётся. Все формулы - от (xn)' = n·xn-1 до (sin x)' = cos x и (ln x)' = 1/x - нужно знать наизусть. Это одно из принципиальных отличий профильного экзамена от базового, где часть формул приводится в условии заданий.",
  },
  {
    question: "Как по графику производной определить точку максимума функции?",
    answer:
      "Нужно найти точку, где производная меняет знак с положительного на отрицательный: график f'(x) пересекает ось x сверху вниз. Это означает, что функция f(x) переходит от возрастания к убыванию - то есть имеет максимум. Если знак производной меняется снизу вверх (с минуса на плюс) - это минимум. Если знак не меняется, а кривая просто касается оси - это точка перегиба, не экстремум.",
  },
  {
    question: "В чём разница между производной и первообразной?",
    answer:
      "Производная и первообразная - обратные операции. Производная f'(x) показывает мгновенную скорость изменения функции f(x). Первообразная F(x) - это такая функция, производная которой равна заданной f(x), то есть F'(x) = f(x). Нахождение первообразной называется интегрированием. В ЕГЭ производная встречается в заданиях 8, 9, 12, а первообразная - также в задании 8 и в задании о площади через интеграл.",
  },
];

export default function ProizvodnayaPage() {
  const learningResourceSchema = {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    name: "Производная в ЕГЭ по профильной математике: теория и задания",
    description:
      "Производная в профильном ЕГЭ по математике: задания 8, 9 и 12, таблица формул дифференцирования, правила, алгоритм исследования функции, анализ графика производной.",
    url: PAGE_URL,
    inLanguage: "ru",
    educationalLevel: "HighSchool",
    teaches:
      "Дифференцирование функций и исследование функций с помощью производной для профильного ЕГЭ по математике",
    author: {
      "@type": "Person",
      name: clientData.brand.person_full_name,
      url: `${SITE_URL}/o-repetitore`,
    },
  };

  const howToSchema = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: "Как исследовать функцию с помощью производной",
    description:
      "5-шаговый алгоритм нахождения экстремумов и промежутков монотонности для задания 12 профильного ЕГЭ по математике",
    step: [
      {
        "@type": "HowToStep",
        name: "Найти производную",
        text: "Продифференцировать f(x), применив таблицу производных и правила дифференцирования, особенно правило сложной функции.",
        position: 1,
      },
      {
        "@type": "HowToStep",
        name: "Найти критические точки",
        text: "Решить уравнение f'(x) = 0. Критические точки делят область определения на промежутки.",
        position: 2,
      },
      {
        "@type": "HowToStep",
        name: "Определить знак производной",
        text: "На каждом промежутке подставить любое число и определить знак f'(x). Плюс означает возрастание, минус - убывание.",
        position: 3,
      },
      {
        "@type": "HowToStep",
        name: "Определить тип экстремума",
        text: "Если знак f' меняется с плюса на минус - максимум. Если с минуса на плюс - минимум. Если знак не меняется - экстремума нет.",
        position: 4,
      },
      {
        "@type": "HowToStep",
        name: "Вычислить значение функции",
        text: "Подставить критические точки в исходную функцию f(x), чтобы найти значения в точках экстремума.",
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
          { name: "Темы ЕГЭ", href: "/ege/temy" },
          {
            name: "Производная в ЕГЭ",
            href: "/ege/temy/proizvodnaya",
          },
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
                <li className="text-white/80">Производная в ЕГЭ</li>
              </ol>
            </nav>

            <div className="inline-flex items-center gap-2 bg-white/10 rounded-full px-3 py-1 text-xs text-white/70 mb-4">
              <span>Задания 8, 9 и 12 профильного ЕГЭ</span>
              <span aria-hidden="true">-</span>
              <span>до 5 баллов</span>
            </div>

            <h1 className="font-heading font-bold text-3xl sm:text-4xl lg:text-5xl leading-tight mb-6 max-w-3xl">
              Производная в ЕГЭ по профильной математике: теория и задания
            </h1>
            <p className="text-white/80 text-lg leading-relaxed max-w-3xl mb-8">
              Производная появляется в трёх заданиях профильного ЕГЭ: задание 8
              требует читать график и определять монотонность, задание 9 проверяет
              физический смысл (скорость как производная пути), задание 12 - исследовать
              функцию аналитически. Таблица производных в КИМ не выдаётся: все
              формулы учат наизусть. Ниже - полная таблица, правила дифференцирования
              и пятишаговый алгоритм исследования функции.
            </p>

            <div className="flex flex-wrap gap-6 mb-10">
              {[
                { value: "до 5", label: "баллов за три задания" },
                { value: "12", label: "формул в таблице производных" },
                { value: "5", label: "шагов в алгоритме исследования" },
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
              aria-label={`Разобрать производную с репетитором - Telegram @${TELEGRAM_USERNAME}`}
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

        {/* Section 1: Где в ЕГЭ */}
        <section className="py-14 sm:py-16 bg-brand-surface">
          <div
            className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8"
            data-animate
          >
            <h2 className="font-heading font-bold text-2xl sm:text-3xl text-brand-dark mb-4">
              Где производная встречается в профильном ЕГЭ
            </h2>
            <p className="text-brand-text-muted text-base leading-relaxed mb-8 max-w-3xl">
              Производная задействована в трёх заданиях профильного ЕГЭ 2026. Понимание
              темы даёт возможность закрыть суммарно до 5 баллов в одном варианте.
            </p>

            <div className="space-y-4 mb-8">
              {[
                {
                  task: "Задание 8",
                  badge: "первая часть",
                  badgeBg: "bg-brand-primary/10 text-brand-primary",
                  points: "1 балл",
                  text: "Анализ графика производной и самой функции: промежутки возрастания и убывания, точки экстремума, знак производной в данной точке, угловой коэффициент касательной. Задание требует уметь переходить между знаком f'(x) и поведением f(x).",
                },
                {
                  task: "Задание 9",
                  badge: "первая часть",
                  badgeBg: "bg-brand-primary/10 text-brand-primary",
                  points: "1 балл",
                  text: "Физический смысл производной: задачи на движение, где s(t) - расстояние, v(t) = s'(t) - скорость, a(t) = v'(t) - ускорение. Нужно найти скорость или ускорение в заданный момент времени, или определить момент, когда тело останавливается (v = 0).",
                },
                {
                  task: "Задание 12",
                  badge: "вторая часть",
                  badgeBg: "bg-brand-accent/10 text-brand-accent",
                  points: "до 3 баллов",
                  text: "Аналитическое исследование функции: найти промежутки монотонности, точки экстремума и значения функции в них. Также возможны задачи на наибольшее и наименьшее значение функции на отрезке. Требует умения дифференцировать аналитически и составлять таблицу знаков производной.",
                },
              ].map((item) => (
                <div
                  key={item.task}
                  className="bg-white rounded-xl shadow-sm border border-gray-100 p-6"
                >
                  <div className="flex flex-wrap items-center gap-3 mb-3">
                    <span className="font-heading font-bold text-lg text-brand-dark">
                      {item.task}
                    </span>
                    <span
                      className={`text-xs font-medium px-2 py-0.5 rounded-full ${item.badgeBg}`}
                    >
                      {item.badge}
                    </span>
                    <span className="text-sm text-brand-text-muted ml-auto font-medium">
                      {item.points}
                    </span>
                  </div>
                  <p className="text-brand-text-muted text-sm leading-relaxed">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>

            <p className="text-brand-text-muted text-sm">
              Разборы задач на производную в контексте экзамена:{" "}
              <Link
                href="/ege/zadaniya"
                className="text-brand-primary hover:underline font-medium"
              >
                хаб всех 19 заданий профильного ЕГЭ
              </Link>
              .
            </p>
          </div>
        </section>

        {/* Section 2: Таблица производных */}
        <section className="py-14 sm:py-16 bg-white">
          <div
            className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8"
            data-animate
          >
            <h2 className="font-heading font-bold text-2xl sm:text-3xl text-brand-dark mb-4">
              Таблица производных для ЕГЭ: что учить наизусть
            </h2>
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-6 text-sm text-amber-800 leading-relaxed">
              <strong>Важно:</strong> в КИМ профильного ЕГЭ по математике таблица
              производных не выдаётся. Все формулы дифференцирования нужно знать
              наизусть - в отличие от ряда геометрических формул, которые приводятся
              в справочных материалах к заданиям.
            </div>

            <div className="overflow-x-auto rounded-xl border border-gray-200 mb-6">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-brand-primary/5 border-b border-gray-200">
                    <th className="text-left py-3 px-4 font-heading font-semibold text-brand-dark w-1/2">
                      Функция
                    </th>
                    <th className="text-left py-3 px-4 font-heading font-semibold text-brand-dark w-1/2">
                      Производная
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { fn: "C (константа)", d: "0" },
                    { fn: "x", d: "1" },
                    { fn: "x^n", d: "n * x^(n-1)" },
                    { fn: "1/x", d: "-1/x^2" },
                    { fn: "sqrt(x)", d: "1 / (2*sqrt(x))" },
                    { fn: "sin x", d: "cos x" },
                    { fn: "cos x", d: "-sin x" },
                    { fn: "tg x", d: "1 / cos^2(x)" },
                    { fn: "ctg x", d: "-1 / sin^2(x)" },
                    { fn: "e^x", d: "e^x" },
                    { fn: "a^x", d: "a^x * ln(a)" },
                    { fn: "ln x", d: "1/x" },
                  ].map((row, i) => (
                    <tr
                      key={row.fn}
                      className={`border-b border-gray-100 ${
                        i % 2 === 0 ? "bg-white" : "bg-gray-50/50"
                      }`}
                    >
                      <td className="py-3 px-4 font-mono text-brand-dark">
                        {row.fn}
                      </td>
                      <td className="py-3 px-4 font-mono text-brand-primary font-medium">
                        {row.d}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="text-brand-text-muted text-sm leading-relaxed">
              Готовые шпаргалки и справочник формул для ЕГЭ:{" "}
              <Link
                href="/materialy"
                className="text-brand-primary hover:underline font-medium"
              >
                раздел материалов и формул
              </Link>
              .
            </p>
          </div>
        </section>

        {/* Section 3: Правила дифференцирования */}
        <section className="py-14 sm:py-16 bg-brand-surface">
          <div
            className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8"
            data-animate
          >
            <h2 className="font-heading font-bold text-2xl sm:text-3xl text-brand-dark mb-4">
              Правила дифференцирования
            </h2>
            <p className="text-brand-text-muted text-base leading-relaxed mb-8 max-w-3xl">
              Реальные функции в ЕГЭ - это комбинации элементарных. Для их
              дифференцирования используют пять основных правил.
            </p>

            <div className="space-y-4 mb-8">
              {[
                {
                  rule: "(u + v)' = u' + v'",
                  title: "Производная суммы",
                  example: "(x^3 + sin x)' = 3x^2 + cos x",
                  isAccented: false,
                },
                {
                  rule: "(c * u)' = c * u'",
                  title: "Константа выносится за знак производной",
                  example: "(5x^2)' = 5 * 2x = 10x",
                  isAccented: false,
                },
                {
                  rule: "(u * v)' = u'v + uv'",
                  title: "Производная произведения",
                  example:
                    "(x * sin x)' = 1 * sin x + x * cos x = sin x + x cos x",
                  isAccented: false,
                },
                {
                  rule: "(u/v)' = (u'v - uv') / v^2",
                  title: "Производная частного",
                  example:
                    "(sin x / x)' = (cos x * x - sin x * 1) / x^2",
                  isAccented: false,
                },
                {
                  rule: "(f(g(x)))' = f'(g(x)) * g'(x)",
                  title: "Правило сложной функции (цепное правило)",
                  example:
                    "(sin(3x))' = cos(3x) * 3 = 3cos(3x)\n(e^(2x))' = e^(2x) * 2 = 2e^(2x)\n(ln(x^2 + 1))' = 1/(x^2 + 1) * 2x = 2x/(x^2 + 1)",
                  isAccented: true,
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className={`rounded-xl border p-5 ${
                    item.isAccented
                      ? "bg-brand-primary/5 border-brand-primary/20"
                      : "bg-white border-gray-100 shadow-sm"
                  }`}
                >
                  <div className="flex flex-wrap items-start gap-3 mb-3">
                    <code
                      className={`font-mono text-sm px-2 py-1 rounded ${
                        item.isAccented
                          ? "bg-brand-primary/10 text-brand-primary"
                          : "bg-gray-100 text-brand-dark"
                      }`}
                    >
                      {item.rule}
                    </code>
                    <span className="font-heading font-semibold text-brand-dark text-sm self-center">
                      {item.title}
                    </span>
                  </div>
                  <div className="text-sm text-brand-text-muted">
                    <span className="text-brand-text-muted/70 mr-1">
                      Пример:
                    </span>
                    <code className="font-mono whitespace-pre-line">
                      {item.example}
                    </code>
                  </div>
                  {item.isAccented && (
                    <p className="mt-3 text-xs text-brand-primary/80 leading-relaxed">
                      Правило сложной функции - источник большинства ошибок
                      в ЕГЭ. Производная внешней функции умножается на
                      производную внутренней.
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Section 4: График производной */}
        <section className="py-14 sm:py-16 bg-white">
          <div
            className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8"
            data-animate
          >
            <h2 className="font-heading font-bold text-2xl sm:text-3xl text-brand-dark mb-4">
              Как читать график производной функции
            </h2>
            <p className="text-brand-text-muted text-base leading-relaxed mb-8 max-w-3xl">
              В задании 8 нужно уметь переходить между графиком f(x) и f'(x)
              в обе стороны. В основе - три ключевых правила.
            </p>

            <div className="grid sm:grid-cols-2 gap-4 mb-8">
              {[
                {
                  title: "Знак производной и монотонность",
                  items: [
                    "f'(x) > 0 на (a, b): функция f возрастает на (a, b)",
                    "f'(x) < 0 на (a, b): функция f убывает на (a, b)",
                    "f'(x) = 0 в точке x0: возможный экстремум",
                  ],
                },
                {
                  title: "Смена знака и тип экстремума",
                  items: [
                    "f' меняет знак + на - в x0: точка максимума f",
                    "f' меняет знак - на + в x0: точка минимума f",
                    "f' не меняет знак: x0 - точка перегиба, не экстремум",
                  ],
                },
              ].map((block) => (
                <div
                  key={block.title}
                  className="bg-brand-surface rounded-xl p-5 border border-gray-100"
                >
                  <h3 className="font-heading font-semibold text-brand-dark mb-3 text-sm">
                    {block.title}
                  </h3>
                  <ul className="space-y-2">
                    {block.items.map((item) => (
                      <li
                        key={item}
                        className="flex gap-2 text-sm text-brand-text-muted leading-relaxed"
                      >
                        <span
                          className="text-brand-primary mt-0.5 flex-shrink-0"
                          aria-hidden="true"
                        >
                          <svg
                            width="14"
                            height="14"
                            viewBox="0 0 14 14"
                            fill="none"
                          >
                            <circle
                              cx="7"
                              cy="7"
                              r="7"
                              fill="currentColor"
                              fillOpacity="0.15"
                            />
                            <path
                              d="M4 7l2 2 4-4"
                              stroke="currentColor"
                              strokeWidth="1.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="bg-brand-dark/5 rounded-xl p-5">
              <h3 className="font-heading font-semibold text-brand-dark mb-2 text-sm">
                Геометрический смысл производной
              </h3>
              <p className="text-brand-text-muted text-sm leading-relaxed">
                Значение f'(x0) равно угловому коэффициенту касательной к
                графику f(x) в точке x0. Уравнение касательной:{" "}
                <code className="font-mono text-xs">
                  y = f(x0) + f'(x0) * (x - x0)
                </code>
                . Этот факт используется в задании 8 при нахождении угла
                наклона касательной или составлении уравнения касательной.
              </p>
            </div>
          </div>
        </section>

        {/* Section 5: Алгоритм */}
        <section className="py-14 sm:py-16 bg-brand-surface">
          <div
            className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8"
            data-animate
          >
            <h2 className="font-heading font-bold text-2xl sm:text-3xl text-brand-dark mb-4">
              Алгоритм исследования функции по производной
            </h2>
            <p className="text-brand-text-muted text-base leading-relaxed mb-8 max-w-3xl">
              Пятишаговый алгоритм для задания 12. Разберём на примере:
              f(x) = x^3 - 3x + 2.
            </p>

            <div className="space-y-4 mb-8">
              {[
                {
                  step: "1",
                  title: "Найти производную f'(x)",
                  text: "Продифференцировать по таблице и правилам.",
                  example: "f(x) = x^3 - 3x + 2\nf'(x) = 3x^2 - 3",
                },
                {
                  step: "2",
                  title: "Найти критические точки",
                  text: "Решить уравнение f'(x) = 0.",
                  example: "3x^2 - 3 = 0  =>  x^2 = 1  =>  x = -1,  x = 1",
                },
                {
                  step: "3",
                  title: "Разбить область определения",
                  text: "Критические точки делят числовую ось на промежутки.",
                  example: "Промежутки: (-inf; -1),  (-1; 1),  (1; +inf)",
                },
                {
                  step: "4",
                  title: "Определить знак f'(x) на каждом промежутке",
                  text: "Подставить пробное значение на каждом промежутке.",
                  example:
                    "x = -2:  f'(-2) = 12 - 3 = 9 > 0  => f возрастает\nx =  0:  f'(0)  = -3     < 0  => f убывает\nx =  2:  f'(2)  = 12 - 3 = 9 > 0  => f возрастает",
                },
                {
                  step: "5",
                  title: "Определить экстремумы и вычислить значения",
                  text: "Смена + на - в x = -1: максимум. Смена - на + в x = 1: минимум.",
                  example:
                    "f(-1) = -1 + 3 + 2 = 4  (максимум)\nf( 1) =  1 - 3 + 2 = 0  (минимум)",
                },
              ].map((s) => (
                <div
                  key={s.step}
                  className="flex gap-4 bg-white rounded-xl border border-gray-100 shadow-sm p-5"
                >
                  <div className="flex-shrink-0 w-9 h-9 rounded-full bg-brand-primary text-white flex items-center justify-center font-heading font-bold text-sm">
                    {s.step}
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-heading font-semibold text-brand-dark mb-1 text-sm">
                      {s.title}
                    </h3>
                    <p className="text-brand-text-muted text-sm mb-2">
                      {s.text}
                    </p>
                    <code className="block bg-gray-50 rounded-lg px-3 py-2 text-xs font-mono text-brand-dark whitespace-pre-line">
                      {s.example}
                    </code>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Section 6: Частые ошибки */}
        <section className="py-14 sm:py-16 bg-white">
          <div
            className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8"
            data-animate
          >
            <h2 className="font-heading font-bold text-2xl sm:text-3xl text-brand-dark mb-4">
              Частые ошибки при работе с производными
            </h2>
            <p className="text-brand-text-muted text-base leading-relaxed mb-8 max-w-3xl">
              Как действующий эксперт ЕГЭ по математике, Артём проверяет сотни
              работ выпускников и видит одни и те же ошибки из года в год.
            </p>

            <div className="space-y-3">
              {[
                {
                  num: "01",
                  title: "Перепутать максимум и минимум",
                  text: "Если f' меняет знак с плюса на минус - это максимум (перед точкой функция росла, после - убывает, значит в точке пик). При смене минуса на плюс - минимум. Интуитивно кажется наоборот, поэтому ошибка частая.",
                },
                {
                  num: "02",
                  title: "Забыть правило сложной функции",
                  text: "(sin(2x))' = 2cos(2x), а не cos(2x). (e^(3x+1))' = 3e^(3x+1), а не e^(3x+1). Производную внешней функции всегда умножать на производную внутренней. Это правило нарушается в большинстве ошибок при дифференцировании составных функций.",
                },
                {
                  num: "03",
                  title: "Ошибка в таблице: ctg x и tg x",
                  text: "(ctg x)' = -1/sin^2(x), а не -1/cos^2(x). Производные тангенса и котангенса часто путают местами. Чтобы не ошибиться: tg x = sin/cos, поэтому в знаменателе его производной - cos; ctg x = cos/sin, поэтому в знаменателе его производной - sin.",
                },
                {
                  num: "04",
                  title: "Принять критическую точку за экстремум без проверки",
                  text: "f'(x0) = 0 ещё не означает экстремум. Если знак f' не меняется при переходе через x0, то x0 - точка перегиба. Пример: f(x) = x^3, f'(0) = 0, но f' = 3x^2 >= 0 всюду - экстремума нет.",
                },
                {
                  num: "05",
                  title: "Читать форму кривой f'(x), а не её знак",
                  text: "Если f'(x) убывает, но остаётся положительной - исходная функция f(x) всё равно возрастает (просто медленнее). Важен знак производной относительно оси x: выше нуля - возрастание, ниже нуля - убывание.",
                },
              ].map((err) => (
                <div
                  key={err.num}
                  className="flex gap-4 bg-brand-surface rounded-xl p-5"
                >
                  <span className="font-heading font-bold text-2xl text-brand-primary/30 flex-shrink-0 leading-none mt-0.5">
                    {err.num}
                  </span>
                  <div>
                    <h3 className="font-heading font-semibold text-brand-dark mb-1 text-sm">
                      {err.title}
                    </h3>
                    <p className="text-brand-text-muted text-sm leading-relaxed">
                      {err.text}
                    </p>
                  </div>
                </div>
              ))}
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
              Частые вопросы
            </h2>
            <FAQAccordion items={faqItems} bgWhite />
          </div>
        </section>

        {/* CTA bottom */}
        <section className="py-16 md:py-20 bg-brand-primary text-white">
          <div
            className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
            data-animate
          >
            <h2 className="font-heading font-bold text-2xl sm:text-3xl mb-4">
              Разобрать производную на реальных задачах ЕГЭ
            </h2>
            <p className="text-white/80 text-lg leading-relaxed max-w-2xl mx-auto mb-8">
              Артём - действующий эксперт ЕГЭ по математике. На занятиях
              разбираем задания 8, 9 и 12 на задачах из открытого банка ФИПИ:
              сначала алгоритм, затем тренировка до уверенного результата.
              Средний балл учеников ЕГЭ-2026: 86,8 по 56 ученикам.
            </p>
            <div className="flex flex-wrap justify-center gap-4 mb-6">
              <a
                href={getTelegramCTAUrl(TELEGRAM_MSG)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Записаться на пробный урок - Telegram @${TELEGRAM_USERNAME}`}
                className="inline-flex items-center justify-center gap-2 font-body font-medium rounded-lg transition-colors px-7 py-3.5 text-base bg-brand-accent text-white hover:bg-brand-accent-dark focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-brand-primary"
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
                Записаться в Telegram
              </a>
            </div>
            <p className="text-white/60 text-sm">
              Бесплатный пробный урок -{" "}
              <Link
                href="/probnyj-urok"
                className="underline hover:text-white/80 transition-colors"
              >
                подробнее о формате
              </Link>
              . Цены и форматы -{" "}
              <Link
                href="/tseny"
                className="underline hover:text-white/80 transition-colors"
              >
                на странице стоимости
              </Link>
              .
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
