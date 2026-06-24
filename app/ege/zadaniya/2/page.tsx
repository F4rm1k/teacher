import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { siteConfig, clientData, getTelegramCTAUrl } from "@/lib/site";
import BreadcrumbSchema from "@/components/seo/BreadcrumbSchema";
import JsonLd from "@/components/seo/JsonLd";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import FAQAccordion from "@/components/ui/FAQAccordion";

const SITE_URL = siteConfig.brand.site_url ?? "https://example.com";
const PAGE_URL = `${SITE_URL}/ege/zadaniya/2`;

// title: 65 символов
// description: 150 символов
export const metadata: Metadata = {
  title: {
    absolute:
      "2 задание ЕГЭ математика профиль: векторы, разбор | Артём Чернов",
  },
  description:
    "Задание 2 ЕГЭ профиль - векторы. Все типы: координаты вектора, скалярное произведение, длина. Формулы и разбор от эксперта ЕГЭ. Первый урок бесплатно.",
  alternates: {
    canonical: PAGE_URL,
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Задание 2 ЕГЭ профиль: векторы, все типы задач",
    description:
      "Скалярное произведение, координаты вектора, длина и угол между векторами. Пошаговый разбор примера. Все формулы для задания 2 профильного ЕГЭ.",
    url: PAGE_URL,
    siteName:
      siteConfig.brand.brand_name ?? "Артём Чернов - репетитор по математике",
    locale: "ru_RU",
    type: "website",
    images: [
      {
        url: `${SITE_URL}/opengraph-image`,
        width: 1200,
        height: 630,
        alt: "Задание 2 ЕГЭ профильная математика - векторы: скалярное произведение и координаты",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Задание 2 ЕГЭ профиль: векторы, все типы задач",
    description:
      "Скалярное произведение, координаты вектора, длина и угол. Пошаговый разбор примера. Действующий эксперт ЕГЭ Артём Чернов.",
    images: [
      {
        url: `${SITE_URL}/opengraph-image`,
        alt: "Задание 2 ЕГЭ профильная математика - векторы",
      },
    ],
  },
  other: {
    "theme-color": siteConfig.brand.colors.primary,
  },
};

const telegramUrl = getTelegramCTAUrl(
  "Здравствуйте! Хочу разобрать задание 2 ЕГЭ по математике (векторы) и подготовиться к профилю."
);

const howToSchema = {
  "@context": "https://schema.org",
  "@type": "HowTo",
  name: "Как решить задание 2 ЕГЭ по профильной математике - скалярное произведение векторов",
  description:
    "Алгоритм решения задачи на скалярное произведение векторов по координатам на примере из банка ФИПИ.",
  totalTime: "PT3M",
  step: [
    {
      "@type": "HowToStep",
      name: "Найти координаты нужных векторов",
      text: "Если вектор задан двумя точками A(x1; y1) и B(x2; y2), запишите его координаты: AB = (x2 - x1; y2 - y1). Если координаты вектора уже даны - переходите к следующему шагу.",
    },
    {
      "@type": "HowToStep",
      name: "Вспомнить формулу скалярного произведения",
      text: "Скалярное произведение двух векторов a = (a1; a2) и b = (b1; b2) равно: a·b = a1·b1 + a2·b2. Это сумма произведений соответствующих координат.",
    },
    {
      "@type": "HowToStep",
      name: "Подставить координаты и вычислить",
      text: "Перемножьте первые координаты векторов, затем вторые. Сложите результаты. Скалярное произведение - обычное число (может быть отрицательным или равным нулю).",
    },
    {
      "@type": "HowToStep",
      name: "Вписать ответ в бланк",
      text: "Ответом является целое число или конечная десятичная дробь. Вписывайте в бланк ответов аккуратно. Если получилось иррациональное число - проверьте вычисления: в задании 2 ответ всегда рационален.",
    },
  ],
};

const faqSchemaData = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Сколько баллов даёт задание 2 ЕГЭ по профильной математике?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "За задание 2 профильного ЕГЭ по математике можно получить 1 балл. Ответ записывается в бланк как целое число или конечная десятичная дробь. Частичного зачёта нет: верный ответ - 1 балл, неверный - 0.",
      },
    },
    {
      "@type": "Question",
      name: "Что проверяет задание 2 профильного ЕГЭ по математике?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Задание 2 профильного ЕГЭ по математике проверяет умение работать с векторами в прямоугольной системе координат: находить координаты вектора по двум точкам, вычислять скалярное произведение, длину вектора и угол между векторами. Уровень сложности базовый.",
      },
    },
    {
      "@type": "Question",
      name: "Как найти скалярное произведение векторов в задании 2 ЕГЭ?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Скалярное произведение векторов a = (a1; a2) и b = (b1; b2) вычисляется по формуле: a·b = a1·b1 + a2·b2. Шаги: 1) запишите координаты обоих векторов; 2) перемножьте первые координаты (a1·b1); 3) перемножьте вторые координаты (a2·b2); 4) сложите оба произведения. Ответ - целое число или десятичная дробь.",
      },
    },
    {
      "@type": "Question",
      name: "Почему задание 2 сдают лучше других заданий ЕГЭ по математике?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Задание 2 имеет среднее выполнение около 93% - одно из самых высоких среди всех 19 заданий. Причина: алгоритм решения строго стандартный (записать координаты, применить формулу, вычислить). Если знать три-четыре формулы наизусть, любой тип этого задания решается за 2-3 минуты без ошибок.",
      },
    },
  ],
};

const faqItems = [
  {
    question: "Сколько баллов даёт задание 2 ЕГЭ по профильной математике?",
    answer:
      "За задание 2 профильного ЕГЭ можно получить 1 балл. Ответ записывается как целое число или конечная десятичная дробь. Частичного зачёта нет: верный ответ - 1 балл, неверный - 0.",
  },
  {
    question: "Что проверяет задание 2 профильного ЕГЭ по математике?",
    answer:
      "Задание 2 проверяет умение работать с векторами: находить координаты вектора по двум точкам, вычислять скалярное произведение, длину вектора и угол между векторами. Уровень сложности базовый.",
  },
  {
    question: "Как найти скалярное произведение векторов в задании 2 ЕГЭ?",
    answer:
      "Скалярное произведение a = (a1; a2) и b = (b1; b2) вычисляется по формуле a·b = a1·b1 + a2·b2. Шаги: 1) записать координаты векторов; 2) перемножить первые координаты; 3) перемножить вторые координаты; 4) сложить оба произведения. Ответ - целое число или дробь.",
  },
  {
    question: "Почему задание 2 сдают лучше других?",
    answer:
      "Задание 2 имеет среднее выполнение около 93% - одно из самых высоких среди 19 заданий. Алгоритм строго стандартный: записать координаты, применить формулу, вычислить. Если знать три-четыре формулы наизусть, любой тип решается за 2-3 минуты.",
  },
];

export default function Task2Page() {
  const teachingYears =
    new Date().getFullYear() - clientData.credentials.tutoring_since_year;

  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Главная", href: "/" },
          { name: "Задания профильного ЕГЭ", href: "/ege/zadaniya" },
          { name: "Задание 2", href: "/ege/zadaniya/2" },
        ]}
      />
      <JsonLd data={howToSchema} />
      <JsonLd data={faqSchemaData} />
      <Header />
      <main id="main-content">
        {/* Hero */}
        <section className="bg-brand-dark py-14 md:py-20">
          <div
            className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8"
            data-animate
          >
            <nav aria-label="Хлебные крошки" className="mb-6">
              <ol className="flex flex-wrap gap-x-2 text-sm text-white/50">
                <li>
                  <Link href="/" className="hover:text-white transition-colors">
                    Главная
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li>
                  <Link
                    href="/ege/zadaniya"
                    className="hover:text-white transition-colors"
                  >
                    Задания ЕГЭ
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li className="text-white/80">Задание 2</li>
              </ol>
            </nav>

            <div className="flex flex-wrap gap-3 mb-6">
              {[
                { label: "1 балл", sub: "за задание" },
                { label: "Часть 1", sub: "краткий ответ" },
                { label: "Базовый", sub: "уровень" },
                { label: "93%", sub: "среднее выполнение" },
              ].map((s) => (
                <div
                  key={s.label}
                  className="bg-white/10 rounded-lg px-4 py-2 text-center min-w-[90px]"
                >
                  <div className="font-heading font-bold text-white text-sm">
                    {s.label}
                  </div>
                  <div className="text-white/50 text-xs">{s.sub}</div>
                </div>
              ))}
            </div>

            <h1 className="font-heading font-extrabold text-3xl md:text-4xl text-white mb-5 max-w-3xl">
              Задание 2 ЕГЭ по профильной математике: векторы
            </h1>
            <p className="text-white/80 text-lg leading-relaxed mb-4 max-w-2xl">
              Задание 2 профильного ЕГЭ проверяет работу с векторами в системе
              координат: нахождение координат вектора, скалярное произведение,
              длина вектора и угол между векторами. Это Часть 1 с кратким
              ответом - 1 балл, базовый уровень. Среднее выполнение около 93%:
              при знании трёх-четырёх формул задание решается за 2-3 минуты.
            </p>
            <p className="text-white/60 text-sm mb-8 max-w-2xl">
              Готовитесь к профильному ЕГЭ и хотите закрыть все задания Части
              1?{" "}
              <Link
                href="/ege/profil"
                className="text-brand-accent hover:text-white transition-colors font-medium"
              >
                Подготовка к ЕГЭ профиль онлайн
              </Link>{" "}
              - индивидуально или в мини-группе.
            </p>
            <a
              href={telegramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-brand-accent text-white font-heading font-bold px-8 py-4 rounded-xl hover:bg-brand-accent-dark transition-colors text-lg"
            >
              Разобрать задание 2 с экспертом ЕГЭ
            </a>
          </div>
        </section>

        {/* Что проверяет */}
        <section className="py-14 md:py-16 bg-white">
          <div
            className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8"
            data-animate
          >
            <h2 className="font-heading font-bold text-2xl md:text-3xl text-brand-dark mb-6">
              Что проверяет задание 2 профильного ЕГЭ
            </h2>
            <p className="text-brand-text-muted text-lg mb-8">
              Задание 2 входит в Часть 1 профильного ЕГЭ по математике. Оно
              проверяет умение работать с векторами в прямоугольной системе
              координат. Ответ - целое число или конечная десятичная дробь,
              вписывается в бланк без пояснений.
            </p>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-sm md:text-base">
                <thead>
                  <tr className="bg-brand-surface">
                    <th className="text-left p-3 border border-brand-border text-brand-dark font-heading font-bold">
                      Характеристика
                    </th>
                    <th className="text-left p-3 border border-brand-border text-brand-dark font-heading font-bold">
                      Значение
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    [
                      "Часть экзамена",
                      "Часть 1, задание с кратким ответом",
                    ],
                    [
                      "Тема",
                      "Векторы: координаты, скалярное произведение, длина, угол",
                    ],
                    [
                      "Формат ответа",
                      "Целое число или конечная десятичная дробь",
                    ],
                    [
                      "Максимальный балл",
                      "1 балл (верный ответ) или 0 (неверный)",
                    ],
                    ["Уровень сложности", "Базовый"],
                    [
                      "Среднее выполнение",
                      "около 93% (одно из самых высоких среди 19 заданий)",
                    ],
                    ["Рекомендуемое время", "2-3 минуты"],
                    [
                      "Стратегия",
                      "Гарантированный балл при знании 3-4 формул",
                    ],
                  ].map(([key, value]) => (
                    <tr key={key} className="odd:bg-white even:bg-brand-surface">
                      <td className="p-3 border border-brand-border text-brand-dark font-medium align-top">
                        {key}
                      </td>
                      <td className="p-3 border border-brand-border text-brand-text-muted">
                        {value}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Формулы */}
        <section className="py-14 md:py-16 bg-brand-surface">
          <div
            className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8"
            data-animate
          >
            <h2 className="font-heading font-bold text-2xl md:text-3xl text-brand-dark mb-3">
              Формулы для задания 2 ЕГЭ: полный минимум
            </h2>
            <p className="text-brand-text-muted mb-8">
              Для задания 2 достаточно выучить четыре формулы. Они покрывают все
              типы задач из банка ФИПИ. В условии на экзамене справочника нет -
              формулы нужно знать наизусть.
            </p>
            <div className="grid md:grid-cols-2 gap-4">
              {[
                {
                  title: "Координаты вектора по двум точкам",
                  formula: "AB = (x_B - x_A ; y_B - y_A)",
                  note: "Если даны точки A(x_A; y_A) и B(x_B; y_B), координаты вектора AB - разность: от координат конца вычитаем координаты начала. Это самый частый первый шаг в задании 2.",
                  badge: "Шаг 1 в большинстве задач",
                },
                {
                  title: "Скалярное произведение по координатам",
                  formula: "a·b = a1·b1 + a2·b2",
                  note: "Умножаем первые координаты и прибавляем произведение вторых. Результат - обычное число. Оно может быть отрицательным или нулём (нулевое произведение означает перпендикулярность).",
                  badge: "Самый частый тип",
                },
                {
                  title: "Длина вектора (модуль)",
                  formula: "|a| = sqrt(a1^2 + a2^2)",
                  note: "Длина вектора - корень из суммы квадратов координат. Это теорема Пифагора для вектора. В задачах ФИПИ ответ часто целое число: sqrt(25) = 5, sqrt(100) = 10, sqrt(169) = 13.",
                  badge: "Модуль вектора",
                },
                {
                  title: "Угол между векторами",
                  formula: "cos(a) = a·b / (|a|·|b|)",
                  note: "Скалярное произведение делим на произведение длин векторов. Если cos > 0 - угол острый. Если cos = 0 - прямой. Если cos < 0 - тупой. В задании 2 часто достаточно знака cos.",
                  badge: "Угол через скалярное",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="bg-white rounded-xl p-5 border border-brand-border"
                >
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="font-heading font-bold text-brand-dark">
                      {item.title}
                    </h3>
                    <span className="text-xs bg-brand-primary/10 text-brand-primary rounded px-2 py-1 ml-2 whitespace-nowrap font-medium">
                      {item.badge}
                    </span>
                  </div>
                  <pre className="bg-brand-surface rounded-lg p-3 text-sm font-mono text-brand-dark mb-3 whitespace-pre-wrap leading-relaxed">
                    {item.formula}
                  </pre>
                  <p className="text-brand-text-muted text-xs">{item.note}</p>
                </div>
              ))}
            </div>
            <p className="text-brand-text-muted text-sm mt-8">
              Все формулы по векторам и другим темам ЕГЭ собраны на странице{" "}
              <Link
                href="/materialy"
                className="text-brand-primary hover:underline font-medium"
              >
                формулы и шпаргалки для ЕГЭ
              </Link>
              .
            </p>
          </div>
        </section>

        {/* Типы задач */}
        <section className="py-14 md:py-16 bg-white">
          <div
            className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8"
            data-animate
          >
            <h2 className="font-heading font-bold text-2xl md:text-3xl text-brand-dark mb-3">
              Все типы задач в задании 2: что встречается в реальном ЕГЭ
            </h2>
            <p className="text-brand-text-muted mb-8">
              В открытом банке ФИПИ для задания 2 профильного ЕГЭ выделяются
              четыре устойчивых прототипа. В реальном варианте попадается один
              из них, чаще всего - на скалярное произведение.
            </p>
            <div className="space-y-4">
              {[
                {
                  num: "1",
                  title: "Скалярное произведение двух векторов",
                  freq: "Встречается чаще всего",
                  condition:
                    "Даны координаты двух векторов a и b (или задача с точками A, B, C). Найдите скалярное произведение a·b.",
                  action:
                    "Записать координаты, применить формулу a·b = a1·b1 + a2·b2, вычислить. Ответ - любое целое число.",
                },
                {
                  num: "2",
                  title: "Длина (модуль) вектора",
                  freq: "Встречается часто",
                  condition:
                    "Дан вектор a = (a1; a2). Найдите длину вектора |a|.",
                  action:
                    "Вычислить |a| = sqrt(a1^2 + a2^2). Ответ обычно целое число - вспомните тройки Пифагора.",
                },
                {
                  num: "3",
                  title: "Координаты суммы или разности векторов",
                  freq: "Встречается",
                  condition:
                    "Даны векторы a = (a1; a2) и b = (b1; b2). Найдите координаты вектора a + b или a - b.",
                  action:
                    "Сложить или вычесть соответствующие координаты: (a1+b1; a2+b2) или (a1-b1; a2-b2).",
                },
                {
                  num: "4",
                  title: "Угол между векторами",
                  freq: "Встречается реже",
                  condition:
                    "Даны координаты двух векторов. Найдите косинус угла между ними или определите, острый ли угол.",
                  action:
                    "Вычислить скалярное произведение и длины обоих векторов, затем cos(a) = a·b / (|a|·|b|). Знак cos указывает тип угла.",
                },
              ].map((item) => (
                <div
                  key={item.num}
                  className="flex gap-4 bg-brand-surface rounded-xl p-5 border border-brand-border"
                >
                  <div className="flex-shrink-0 w-9 h-9 rounded-full bg-brand-primary text-white flex items-center justify-center font-heading font-bold text-base">
                    {item.num}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2 flex-wrap">
                      <h3 className="font-heading font-bold text-brand-dark">
                        {item.title}
                      </h3>
                      <span className="text-xs text-brand-text-muted bg-white border border-brand-border rounded px-2 py-0.5">
                        {item.freq}
                      </span>
                    </div>
                    <p className="text-brand-text-muted text-sm mb-2">
                      <span className="font-medium text-brand-dark">
                        Условие:{" "}
                      </span>
                      {item.condition}
                    </p>
                    <p className="text-brand-text-muted text-sm">
                      <span className="font-medium text-brand-dark">
                        Алгоритм:{" "}
                      </span>
                      {item.action}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Пошаговый разбор */}
        <section className="py-14 md:py-16 bg-brand-surface">
          <div
            className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8"
            data-animate
          >
            <h2 className="font-heading font-bold text-2xl md:text-3xl text-brand-dark mb-3">
              Разбор задания 2 ЕГЭ: пошаговое решение
            </h2>
            <p className="text-brand-text-muted mb-8">
              Разберём типичный прототип из открытого банка ФИПИ - задачу на
              нахождение скалярного произведения, где вектор задан через точки.
            </p>

            <div className="bg-white rounded-xl p-6 border border-brand-border mb-8">
              <div className="text-xs font-bold text-brand-text-muted uppercase tracking-wide mb-3">
                Условие задания
              </div>
              <p className="text-brand-dark font-medium">
                Даны точки{" "}
                <code className="bg-brand-surface px-2 py-0.5 rounded border border-brand-border text-brand-primary font-mono">
                  A(1; 3)
                </code>
                ,{" "}
                <code className="bg-brand-surface px-2 py-0.5 rounded border border-brand-border text-brand-primary font-mono">
                  B(5; 6)
                </code>{" "}
                и вектор{" "}
                <code className="bg-brand-surface px-2 py-0.5 rounded border border-brand-border text-brand-primary font-mono">
                  c = (4; -1)
                </code>
                . Найдите скалярное произведение вектора{" "}
                <code className="bg-brand-surface px-2 py-0.5 rounded border border-brand-border text-brand-primary font-mono">
                  AB
                </code>{" "}
                и вектора{" "}
                <code className="bg-brand-surface px-2 py-0.5 rounded border border-brand-border text-brand-primary font-mono">
                  c
                </code>
                .
              </p>
            </div>

            <div className="space-y-8">
              {[
                {
                  num: "1",
                  title: "Найти координаты вектора AB",
                  body: (
                    <>
                      <p className="text-brand-text-muted text-sm mb-3">
                        Вектор AB направлен из точки A в точку B. Координаты
                        вектора - разность координат конца и начала:
                      </p>
                      <pre className="bg-white rounded-lg p-4 text-sm font-mono text-brand-dark overflow-x-auto">
                        {`AB = (x_B - x_A ; y_B - y_A)
AB = (5 - 1 ; 6 - 3)
AB = (4 ; 3)`}
                      </pre>
                    </>
                  ),
                },
                {
                  num: "2",
                  title: "Вспомнить формулу скалярного произведения",
                  body: (
                    <>
                      <p className="text-brand-text-muted text-sm mb-3">
                        Скалярное произведение двух векторов по координатам:
                      </p>
                      <pre className="bg-white rounded-lg p-4 text-sm font-mono text-brand-dark overflow-x-auto">
                        {`AB·c = AB_x · c_x + AB_y · c_y`}
                      </pre>
                    </>
                  ),
                },
                {
                  num: "3",
                  title: "Подставить координаты и вычислить",
                  body: (
                    <>
                      <p className="text-brand-text-muted text-sm mb-3">
                        AB = (4; 3), c = (4; -1). Подставляем в формулу:
                      </p>
                      <pre className="bg-white rounded-lg p-4 text-sm font-mono text-brand-dark overflow-x-auto">
                        {`AB·c = 4·4 + 3·(-1)
AB·c = 16 + (-3)
AB·c = 16 - 3 = 13`}
                      </pre>
                    </>
                  ),
                },
                {
                  num: "4",
                  title: "Вписать ответ в бланк",
                  body: (
                    <pre className="bg-white rounded-lg p-4 text-sm font-mono text-brand-dark overflow-x-auto">
                      Скалярное произведение AB·c = 13
                    </pre>
                  ),
                },
              ].map((step) => (
                <div key={step.num} className="flex gap-5">
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-brand-primary text-white flex items-center justify-center font-heading font-bold text-lg">
                    {step.num}
                  </div>
                  <div className="flex-1 pt-1">
                    <h3 className="font-heading font-bold text-brand-dark mb-3">
                      {step.title}
                    </h3>
                    {step.body}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 bg-brand-primary/5 border border-brand-primary/20 rounded-xl p-5">
              <p className="text-brand-dark text-sm font-medium">
                Проверка (если есть время):
              </p>
              <p className="text-brand-text-muted text-sm mt-1 font-mono">
                AB = (4; 3), c = (4; -1). Первые: 4·4 = 16. Вторые: 3·(-1) =
                -3. Сумма: 16 - 3 = 13. Верно.
              </p>
              <p className="text-brand-text-muted text-sm mt-2">
                Знак результата может быть любым: 13 (положительный означает
                острый угол), 0 (векторы перпендикулярны), -5 (тупой угол).
                Отрицательный результат - это нормально, не повод пересчитывать
                заново.
              </p>
            </div>
          </div>
        </section>

        {/* Типичные ошибки */}
        <section className="py-14 md:py-16 bg-white">
          <div
            className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8"
            data-animate
          >
            <h2 className="font-heading font-bold text-2xl md:text-3xl text-brand-dark mb-6">
              Типичные ошибки в задании 2 и как их избежать
            </h2>
            <p className="text-brand-text-muted mb-8">
              Задание 2 одно из самых высоко выполняемых, но ошибки всё равно
              встречаются. Большинство из них - невнимательность, а не незнание
              формул.
            </p>
            <div className="grid md:grid-cols-2 gap-4">
              {[
                {
                  error: "Перепутать начало и конец вектора",
                  detail:
                    "Вектор AB = (x_B - x_A; y_B - y_A). Частая ошибка: вычесть координаты в обратном порядке (x_A - x_B) - тогда получится вектор BA с противоположными координатами. Правило: всегда координаты конца минус координаты начала.",
                },
                {
                  error: "Забыть знак при умножении",
                  detail:
                    "Если одна из координат отрицательная, при скалярном произведении нужно учесть знак: 3·(-1) = -3, а не 3. Спешка и пропуск минуса - самая частая вычислительная ошибка задания 2.",
                },
                {
                  error: "Принять отрицательный ответ за ошибку",
                  detail:
                    "Скалярное произведение может быть отрицательным - это значит угол между векторами тупой. Значение -13 - правильный ответ, не повод пересчитывать заново. Ноль тоже правильный ответ (перпендикулярность).",
                },
                {
                  error: "Забыть извлечь корень при нахождении длины",
                  detail:
                    "Длина вектора |a| = sqrt(a1^2 + a2^2). Часть учеников записывает в ответ a1^2 + a2^2 без корня. Проверяйте: длина вектора всегда неотрицательное число, и в задачах ФИПИ ответ обычно целое число.",
                },
                {
                  error: "Не упростить составной вектор перед формулой",
                  detail:
                    "Если задача содержит вектор вида 2a или a - b, сначала найдите координаты этого составного вектора, а затем применяйте формулу скалярного произведения. Порядок шагов важен.",
                },
                {
                  error: "Применить формулу для 3D вектора к 2D задаче",
                  detail:
                    "Формула a·b = a1·b1 + a2·b2 + a3·b3 нужна только для пространственных векторов с тремя координатами. В задании 2 векторы плоские (две координаты) - третье слагаемое не нужно.",
                },
              ].map((item, i) => (
                <div
                  key={i}
                  className="flex gap-3 bg-brand-surface rounded-xl p-4 border border-brand-border"
                >
                  <svg
                    className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                  <div>
                    <p className="text-brand-dark font-medium text-sm mb-1">
                      {item.error}
                    </p>
                    <p className="text-brand-text-muted text-xs">
                      {item.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Как готовиться */}
        <section className="py-14 md:py-16 bg-brand-surface">
          <div
            className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8"
            data-animate
          >
            <h2 className="font-heading font-bold text-2xl md:text-3xl text-brand-dark mb-8">
              Как подготовиться к заданию 2 за минимум времени
            </h2>
            <div className="grid md:grid-cols-3 gap-5 mb-8">
              {[
                {
                  n: "1",
                  title: "Выучить 4 формулы наизусть",
                  text: "Координаты вектора, скалярное произведение, длина вектора, косинус угла. Запишите их на карточку и повторите до автоматизма. Четыре формулы покрывают все типы задания 2 из банка ФИПИ.",
                },
                {
                  n: "2",
                  title: "Прорешать 30-40 задач из банка ФИПИ",
                  text: "Открытый банк ФИПИ содержит сотни прототипов задания 2. Решайте по 10-15 задач каждого типа. После 30-40 задач задание 2 решается без раздумий и занимает не более 2 минут.",
                },
                {
                  n: "3",
                  title: "Запомнить тройки Пифагора",
                  text: "3-4-5, 5-12-13, 8-15-17. При нахождении длины вектора ответ часто совпадает с гипотенузой одной из этих троек. Узнав их, вы вычислите квадратный корень сразу, без вычислений.",
                },
              ].map((item) => (
                <div
                  key={item.n}
                  className="bg-white rounded-xl p-5 border border-brand-border"
                >
                  <div className="w-9 h-9 rounded-full bg-brand-primary text-white flex items-center justify-center font-heading font-bold mb-4 text-base">
                    {item.n}
                  </div>
                  <h3 className="font-heading font-bold text-brand-dark mb-2">
                    {item.title}
                  </h3>
                  <p className="text-brand-text-muted text-sm">{item.text}</p>
                </div>
              ))}
            </div>
            <p className="text-brand-text-muted text-sm">
              Смотрите также:{" "}
              <Link
                href="/ege/zadaniya/1"
                className="text-brand-primary hover:underline font-medium"
              >
                задание 1 (планиметрия)
              </Link>{" "}
              или{" "}
              <Link
                href="/ege/temy"
                className="text-brand-primary hover:underline font-medium"
              >
                темы профильного ЕГЭ по математике
              </Link>
              .
            </p>
          </div>
        </section>

        {/* E-E-A-T */}
        <section className="py-14 md:py-16 bg-white">
          <div
            className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8"
            data-animate
          >
            <h2 className="font-heading font-bold text-2xl md:text-3xl text-brand-dark mb-8">
              Кто составлял этот разбор
            </h2>
            <div className="flex flex-col md:flex-row gap-8 items-start">
              <div className="flex-shrink-0">
                <Image
                  src={siteConfig.images.portrait_thinking}
                  alt="Артём Чернов, репетитор по математике и действующий эксперт ЕГЭ"
                  width={200}
                  height={260}
                  className="rounded-2xl object-cover"
                  priority
                />
              </div>
              <div>
                <p className="text-xl font-heading font-bold text-brand-dark mb-1">
                  Артём Чернов
                </p>
                <p className="text-brand-accent font-medium mb-5">
                  Действующий эксперт ЕГЭ по математике
                </p>
                <ul className="space-y-2 text-brand-text-muted text-sm mb-6">
                  <li>
                    Проверяет экзаменационные работы ЕГЭ - знает, какие задачи
                    на векторы встречаются чаще всего
                  </li>
                  <li>Сам сдал профильную математику на 100 баллов</li>
                  <li>
                    {teachingYears} лет преподавания, 300+ учеников за карьеру
                  </li>
                  <li>
                    ЕГЭ-2026: 56 учеников, средний балл 86,8; двое - 100 баллов
                  </li>
                  <li>Призёр Всероссийской олимпиады по математике (2020)</li>
                </ul>
                <Link
                  href="/o-repetitore"
                  className="text-brand-primary font-medium hover:underline text-sm"
                >
                  Подробнее об Артёме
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
              Частые вопросы о задании 2 ЕГЭ
            </h2>
            <FAQAccordion items={faqItems} bgWhite />
          </div>
        </section>

        {/* Hub link */}
        <section className="py-10 bg-white">
          <div
            className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
            data-animate
          >
            <p className="text-brand-text-muted">
              Хотите разобрать все 19 заданий профильного ЕГЭ?{" "}
              <Link
                href="/ege/zadaniya"
                className="text-brand-primary hover:underline font-medium"
              >
                Полный разбор заданий профильного ЕГЭ по математике
              </Link>
              .
            </p>
          </div>
        </section>

        {/* CTA Bottom */}
        <section className="py-14 md:py-16 bg-brand-primary">
          <div
            className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
            data-animate
          >
            <h2 className="font-heading font-extrabold text-2xl md:text-3xl text-white mb-4">
              Разобрать задание 2 вместе с экспертом ЕГЭ
            </h2>
            <p className="text-white/80 mb-8 text-lg">
              Артём - действующий эксперт ЕГЭ. На занятии разберём все типы
              задания 2, закроем пробелы по векторам и скалярному произведению.
              Первый урок бесплатен.
            </p>
            <a
              href={telegramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-brand-accent text-white font-heading font-bold px-8 py-4 rounded-xl hover:bg-brand-accent-dark transition-colors text-lg"
            >
              Написать в Telegram
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
