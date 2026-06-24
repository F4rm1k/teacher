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
const PAGE_URL = `${SITE_URL}/ege/zadaniya/3`;

// title: 61 символ
// description: 160 символов
export const metadata: Metadata = {
  title: {
    absolute:
      "3 задание ЕГЭ математика профиль: стереометрия | Артём Чернов",
  },
  description:
    "Задание 3 ЕГЭ профиль - стереометрия. Формулы объёмов и поверхностей куба, цилиндра, конуса, пирамиды. Разбор с примером от эксперта ЕГЭ. Первый урок бесплатно.",
  alternates: {
    canonical: PAGE_URL,
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Задание 3 ЕГЭ профиль: стереометрия, все типы задач",
    description:
      "Формулы объёмов и площадей поверхности всех тел: куб, цилиндр, конус, пирамида, шар. Пошаговый разбор примера. Действующий эксперт ЕГЭ Артём Чернов.",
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
        alt: "Задание 3 ЕГЭ профильная математика - стереометрия: формулы и разбор",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Задание 3 ЕГЭ профиль: стереометрия, все типы задач",
    description:
      "Формулы объёмов и поверхностей. Пошаговый разбор примера. Типичные ошибки. Действующий эксперт ЕГЭ Артём Чернов.",
    images: [
      {
        url: `${SITE_URL}/opengraph-image`,
        alt: "Задание 3 ЕГЭ профильная математика - стереометрия",
      },
    ],
  },
  other: {
    "theme-color": siteConfig.brand.colors.primary,
  },
};

const telegramUrl = getTelegramCTAUrl(
  "Здравствуйте! Хочу разобрать задание 3 ЕГЭ по математике (стереометрия) и подготовиться к профилю."
);

const howToSchema = {
  "@context": "https://schema.org",
  "@type": "HowTo",
  name: "Как решить задание 3 ЕГЭ по профильной математике - объём параллелепипеда",
  description:
    "Алгоритм решения задачи на нахождение объёма прямоугольного параллелепипеда по заданным измерениям.",
  totalTime: "PT3M",
  step: [
    {
      "@type": "HowToStep",
      name: "Определить тело и что требуется найти",
      text: "Прочитайте условие и установите: какое геометрическое тело описано (куб, параллелепипед, цилиндр, конус, пирамида или шар) и что нужно вычислить: объём, площадь поверхности или диагональ.",
    },
    {
      "@type": "HowToStep",
      name: "Вспомнить формулу для этого тела",
      text: "Для прямоугольного параллелепипеда объём: V = a * b * c. Для куба: V = a^3. Для цилиндра: V = pi * R^2 * h. Для конуса: V = (1/3) * pi * R^2 * h. Для пирамиды: V = (1/3) * S_осн * h. Для шара: V = (4/3) * pi * R^3.",
    },
    {
      "@type": "HowToStep",
      name: "Подставить данные из условия",
      text: "В нашем примере: длина a = 3, ширина b = 4, высота c = 5. Подставляем в формулу: V = 3 * 4 * 5.",
    },
    {
      "@type": "HowToStep",
      name: "Вычислить и вписать ответ в бланк",
      text: "V = 3 * 4 * 5 = 60. Ответ - целое число 60. Вписываем в бланк ответов без пояснений.",
    },
  ],
};

const faqSchemaData = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Сколько баллов даёт задание 3 ЕГЭ профиль?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "За задание 3 профильного ЕГЭ по математике можно получить максимум 1 балл. Ответ записывается в бланк как целое число или конечная десятичная дробь. Частичного зачёта нет: верный ответ - 1 балл, неверный - 0.",
      },
    },
    {
      "@type": "Question",
      name: "Какая тема в задании 3 профильного ЕГЭ по математике?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Задание 3 профильного ЕГЭ - это стереометрия, то есть геометрия тел в пространстве. Проверяется умение вычислять объём тела (куб, параллелепипед, призма, пирамида, цилиндр, конус, шар), площадь полной или боковой поверхности, а иногда и диагональ куба или параллелепипеда.",
      },
    },
    {
      "@type": "Question",
      name: "Какие формулы нужны для задания 3 ЕГЭ?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Нужно знать формулы для семи тел. Ключевые: V куба = a^3, V параллелепипеда = a*b*c, V призмы = S_осн*h, V пирамиды = (1/3)*S_осн*h, V цилиндра = pi*R^2*h, V конуса = (1/3)*pi*R^2*h, V шара = (4/3)*pi*R^3. Справочника на экзамене нет, формулы надо знать наизусть.",
      },
    },
    {
      "@type": "Question",
      name: "Задание 3 и задание 14 - это одно и то же?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Тема одна - стереометрия, но уровень разный. Задание 3 (Часть 1) - базовый уровень: прямое вычисление по формуле, 1 балл. Задание 14 (Часть 2) - сложный уровень: координатный метод, сечения, доказательства, 3 балла. Знание формул из задания 3 необходимо для решения задания 14, но не достаточно.",
      },
    },
    {
      "@type": "Question",
      name: "Почему задание 3 сдают хуже, чем задание 1 или 2?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Среднее выполнение задания 3 составляет около 68% - ниже, чем у заданий 1 (82%) и 2 (93%). Причина: семь разных тел с разными формулами. Часто ошибаются при выборе нужной формулы: путают призму и пирамиду (V = S*h vs V = (1/3)*S*h), принимают диаметр за радиус или не помнят формулу образующей конуса.",
      },
    },
  ],
};

const faqItems = [
  {
    question: "Сколько баллов даёт задание 3 ЕГЭ профиль?",
    answer:
      "За задание 3 профильного ЕГЭ можно получить 1 балл. Ответ записывается как целое число или конечная десятичная дробь. Частичного зачёта нет: верный ответ - 1 балл, неверный - 0.",
  },
  {
    question: "Какая тема в задании 3 профильного ЕГЭ по математике?",
    answer:
      "Задание 3 профильного ЕГЭ - стереометрия, геометрия тел в пространстве. Проверяется умение вычислять объём тела (куб, параллелепипед, призма, пирамида, цилиндр, конус, шар), площадь поверхности и иногда диагональ куба или параллелепипеда.",
  },
  {
    question: "Какие формулы нужны для задания 3 ЕГЭ?",
    answer:
      "Ключевые формулы: V куба = a^3, V параллелепипеда = a*b*c, V призмы = S_осн*h, V пирамиды = (1/3)*S_осн*h, V цилиндра = pi*R^2*h, V конуса = (1/3)*pi*R^2*h, V шара = (4/3)*pi*R^3. Справочника на экзамене нет - формулы надо знать наизусть.",
  },
  {
    question: "Задание 3 и задание 14 - это одно и то же?",
    answer:
      "Тема одна - стереометрия, но уровень разный. Задание 3 (Часть 1): прямое вычисление по формуле, 1 балл. Задание 14 (Часть 2): координатный метод, сечения, доказательства, 3 балла. Формулы из задания 3 необходимы и для задания 14.",
  },
  {
    question: "Почему задание 3 сдают хуже, чем задание 1 или 2?",
    answer:
      "Среднее выполнение около 68% - ниже, чем у заданий 1 и 2. Причина: семь разных тел с разными формулами. Ошибаются при выборе формулы: путают призму и пирамиду, принимают диаметр за радиус, забывают множитель 1/3 у конуса и пирамиды.",
  },
];

export default function Task3Page() {
  const teachingYears =
    new Date().getFullYear() - clientData.credentials.tutoring_since_year;

  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Главная", href: "/" },
          { name: "Задания профильного ЕГЭ", href: "/ege/zadaniya" },
          { name: "Задание 3", href: "/ege/zadaniya/3" },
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
                <li className="text-white/80">Задание 3</li>
              </ol>
            </nav>

            <div className="flex flex-wrap gap-3 mb-6">
              {[
                { label: "1 балл", sub: "за задание" },
                { label: "Часть 1", sub: "краткий ответ" },
                { label: "Базовый", sub: "уровень" },
                { label: "68%", sub: "среднее выполнение" },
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
              Задание 3 ЕГЭ по профильной математике: стереометрия
            </h1>
            <p className="text-white/80 text-lg leading-relaxed mb-4 max-w-2xl">
              Задание 3 профильного ЕГЭ - стереометрия: вычислить объём тела,
              площадь поверхности или диагональ. Это Часть 1 с кратким ответом,
              1 балл, базовый уровень. Среднее выполнение около 68%: ниже, чем
              у заданий 1 и 2, потому что нужно помнить формулы для семи разных
              тел.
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
              Разобрать задание 3 с экспертом ЕГЭ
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
              Что проверяет задание 3 профильного ЕГЭ
            </h2>
            <p className="text-brand-text-muted text-lg mb-8">
              Задание 3 входит в Часть 1 профильного ЕГЭ по математике и
              посвящено стереометрии - геометрии тел в пространстве. Нужно
              вычислить объём, площадь поверхности или диагональ одного из семи
              базовых тел. Ответ записывается в бланк без пояснений.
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
                      "Стереометрия: объём, площадь поверхности, диагональ тела",
                    ],
                    [
                      "Тела в задании",
                      "Куб, прямоугольный параллелепипед, призма, пирамида, цилиндр, конус, шар",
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
                      "около 68% (ниже, чем задание 1 и 2, из-за большого числа формул)",
                    ],
                    ["Рекомендуемое время", "2-4 минуты"],
                    [
                      "Стратегия",
                      "Выучить формулы для 7 тел наизусть, справочника на экзамене нет",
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
              Все формулы для задания 3 ЕГЭ: по телам
            </h2>
            <p className="text-brand-text-muted mb-8">
              В задании 3 профильного ЕГЭ встречаются семь тел. Для каждого
              нужно знать формулу объёма и площади поверхности. Справочника на
              экзамене нет - эти формулы необходимо выучить наизусть до
              автоматизма.
            </p>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
              {[
                {
                  title: "Куб (сторона a)",
                  badge: "Часто встречается",
                  lines: [
                    "Объём:        V = a³",
                    "Полн. пов.:   S = 6a²",
                    "Диагональ:    d = a * sqrt(3)",
                  ],
                  note: "Диагональ куба часто спрашивают: применяйте теорему Пифагора дважды или сразу формулу d = a*sqrt(3).",
                },
                {
                  title: "Прямоугольный параллелепипед (a, b, c)",
                  badge: "Самый частый тип",
                  lines: [
                    "Объём:        V = a * b * c",
                    "Полн. пов.:   S = 2(ab + bc + ac)",
                    "Диагональ:    d = sqrt(a² + b² + c²)",
                  ],
                  note: "В задачах ФИПИ данные обычно небольшие целые числа. Объём - простое произведение трёх сторон.",
                },
                {
                  title: "Прямая призма (S_осн, h)",
                  badge: "Встречается",
                  lines: [
                    "Объём:        V = S_осн * h",
                    "Бок. пов.:    S_бок = P_осн * h",
                    "Полн. пов.:   S = S_бок + 2 * S_осн",
                  ],
                  note: "Площадь основания зависит от вида призмы. Правильная треугольная: S_осн = (a²*sqrt(3))/4. Правильная шестиугольная: S_осн = (3*sqrt(3)/2)*a².",
                },
                {
                  title: "Правильная пирамида (S_осн, h)",
                  badge: "Встречается",
                  lines: [
                    "Объём:        V = (1/3) * S_осн * h",
                    "Бок. пов.:    S_бок = (1/2) * P_осн * a",
                    "",
                  ],
                  note: "Не путайте с призмой: у пирамиды множитель 1/3. a (апофема боковой грани) - высота боковой грани, а не высота пирамиды.",
                },
                {
                  title: "Цилиндр (R, h)",
                  badge: "Часто встречается",
                  lines: [
                    "Объём:        V = pi * R² * h",
                    "Бок. пов.:    S_бок = 2 * pi * R * h",
                    "Полн. пов.:   S = 2 * pi * R * (R + h)",
                  ],
                  note: "Частая ошибка: принять диаметр D за радиус R. Если дан диаметр, радиус R = D/2 - не забудьте разделить на 2 до подстановки в формулу.",
                },
                {
                  title: "Конус (R, h, l - образующая)",
                  badge: "Встречается",
                  lines: [
                    "Объём:        V = (1/3) * pi * R² * h",
                    "Бок. пов.:    S_бок = pi * R * l",
                    "Образующая:   l = sqrt(R² + h²)",
                  ],
                  note: "Образующая l - это наклонная боковая сторона конуса. Не путайте с высотой h. l >= h всегда. Если в условии дана образующая, а не высота, то h = sqrt(l² - R²).",
                },
                {
                  title: "Шар (радиус R)",
                  badge: "Встречается",
                  lines: [
                    "Объём:        V = (4/3) * pi * R³",
                    "Площадь:      S = 4 * pi * R²",
                    "",
                  ],
                  note: "В задачах может быть дан диаметр D или объём - и нужно найти радиус. Из V = (4/3)*pi*R³ выразите R: R = (3V / (4*pi))^(1/3).",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="bg-white rounded-xl p-5 border border-brand-border"
                >
                  <div className="flex items-start justify-between mb-3 gap-2">
                    <h3 className="font-heading font-bold text-brand-dark text-sm leading-snug">
                      {item.title}
                    </h3>
                    <span className="text-xs bg-brand-primary/10 text-brand-primary rounded px-2 py-1 whitespace-nowrap font-medium flex-shrink-0">
                      {item.badge}
                    </span>
                  </div>
                  <pre className="bg-brand-surface rounded-lg p-3 text-xs font-mono text-brand-dark mb-3 whitespace-pre leading-relaxed">
                    {item.lines.join("\n")}
                  </pre>
                  <p className="text-brand-text-muted text-xs">{item.note}</p>
                </div>
              ))}
            </div>
            <p className="text-brand-text-muted text-sm">
              Все формулы по стереометрии и другим темам ЕГЭ собраны на
              странице{" "}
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
              Все типы задания 3 ЕГЭ математика профиль: что вычисляется
            </h2>
            <p className="text-brand-text-muted mb-8">
              В открытом банке ФИПИ задание 3 профильного ЕГЭ представлено
              четырьмя устойчивыми прототипами. Тело меняется, но логика решения
              - одна: определить тело, вспомнить формулу, подставить данные.
            </p>
            <div className="space-y-4">
              {[
                {
                  num: "1",
                  title: "Найти объём тела",
                  freq: "Самый частый тип, 60%+ задач",
                  condition:
                    "Даны измерения тела (стороны, радиус, высота). Найдите объём.",
                  action:
                    "Определить тело, применить формулу объёма. Ответ - целое число или дробь. Самые частые тела: цилиндр, параллелепипед, конус.",
                },
                {
                  num: "2",
                  title: "Найти площадь поверхности",
                  freq: "Второй по частоте тип, 20-25% задач",
                  condition:
                    "Дано тело с заданными размерами. Найдите полную или боковую поверхность.",
                  action:
                    "Применить формулу S_полн или S_бок нужного тела. Для цилиндра S_полн = 2*pi*R*(R+h). Для куба S = 6a². Уточняйте, полная поверхность или только боковая.",
                },
                {
                  num: "3",
                  title: "Найти диагональ",
                  freq: "Встречается, 10-15% задач",
                  condition:
                    "Дан куб или прямоугольный параллелепипед с заданными сторонами. Найдите диагональ.",
                  action:
                    "Для куба: d = a*sqrt(3). Для параллелепипеда: d = sqrt(a^2 + b^2 + c^2). Ответ может содержать sqrt, но в задачах ФИПИ обычно подбираются данные так, что ответ целый.",
                },
                {
                  num: "4",
                  title: "Задачи на подобие: отношение объёмов",
                  freq: "Встречается реже, 5-10% задач",
                  condition:
                    "Два тела подобны, линейные размеры относятся как k:1. Найдите, во сколько раз объёмы отличаются.",
                  action:
                    "Объёмы подобных тел относятся как k^3: то есть если диаметр в 2 раза больше, объём в 8 раз больше. Если диаметр в 3 раза - объём в 27 раз. Площади относятся как k^2.",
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
              Разбор задания 3 ЕГЭ: пошаговое решение
            </h2>
            <p className="text-brand-text-muted mb-8">
              Разберём типичный прототип из открытого банка ФИПИ - задачу на
              объём прямоугольного параллелепипеда. Это один из самых частых
              типов задания 3.
            </p>

            <div className="bg-white rounded-xl p-6 border border-brand-border mb-8">
              <div className="text-xs font-bold text-brand-text-muted uppercase tracking-wide mb-3">
                Условие задания
              </div>
              <p className="text-brand-dark font-medium">
                Прямоугольный параллелепипед. Длина равна{" "}
                <code className="bg-brand-surface px-2 py-0.5 rounded border border-brand-border text-brand-primary font-mono">
                  3
                </code>
                , ширина равна{" "}
                <code className="bg-brand-surface px-2 py-0.5 rounded border border-brand-border text-brand-primary font-mono">
                  4
                </code>
                , высота равна{" "}
                <code className="bg-brand-surface px-2 py-0.5 rounded border border-brand-border text-brand-primary font-mono">
                  5
                </code>
                . Найдите объём параллелепипеда.
              </p>
            </div>

            <div className="space-y-8">
              {[
                {
                  num: "1",
                  title: "Определить тело и что нужно найти",
                  body: (
                    <p className="text-brand-text-muted text-sm">
                      Тело - прямоугольный параллелепипед. Нужно найти объём.
                      Данные: длина a = 3, ширина b = 4, высота c = 5.
                    </p>
                  ),
                },
                {
                  num: "2",
                  title: "Вспомнить формулу объёма параллелепипеда",
                  body: (
                    <>
                      <p className="text-brand-text-muted text-sm mb-3">
                        Объём прямоугольного параллелепипеда равен произведению
                        трёх измерений:
                      </p>
                      <pre className="bg-white rounded-lg p-4 text-sm font-mono text-brand-dark overflow-x-auto">
                        {`V = a * b * c`}
                      </pre>
                    </>
                  ),
                },
                {
                  num: "3",
                  title: "Подставить данные из условия",
                  body: (
                    <>
                      <p className="text-brand-text-muted text-sm mb-3">
                        Подставляем a = 3, b = 4, c = 5 в формулу:
                      </p>
                      <pre className="bg-white rounded-lg p-4 text-sm font-mono text-brand-dark overflow-x-auto">
                        {`V = 3 * 4 * 5`}
                      </pre>
                    </>
                  ),
                },
                {
                  num: "4",
                  title: "Вычислить и вписать ответ",
                  body: (
                    <>
                      <pre className="bg-white rounded-lg p-4 text-sm font-mono text-brand-dark overflow-x-auto">
                        {`V = 3 * 4 * 5 = 60`}
                      </pre>
                      <p className="text-brand-text-muted text-sm mt-3">
                        Ответ - целое число 60. Вписываем в бланк ответов
                        аккуратно: 60.
                      </p>
                    </>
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
                Второй вариант - задача на цилиндр:
              </p>
              <p className="text-brand-text-muted text-sm mt-1 font-mono">
                Радиус основания цилиндра R = 3, высота h = 7. Найдите объём.
              </p>
              <p className="text-brand-text-muted text-sm mt-2 font-mono">
                V = pi * R^2 * h = pi * 9 * 7 = 63*pi
              </p>
              <p className="text-brand-text-muted text-sm mt-2">
                Если ответ содержит pi - вписывайте как есть: ответ может быть
                в виде числа, кратного pi. Уточните формат в инструкции к
                варианту.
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
              Типичные ошибки в задании 3 и как их избежать
            </h2>
            <p className="text-brand-text-muted mb-8">
              Задание 3 сдаётся хуже заданий 1 и 2 именно из-за путаницы между
              формулами. Вот шесть ошибок, которые допускают чаще всего.
            </p>
            <div className="grid md:grid-cols-2 gap-4">
              {[
                {
                  error: "Перепутать формулу призмы и пирамиды",
                  detail:
                    "Объём призмы: V = S_осн * h. Объём пирамиды: V = (1/3) * S_осн * h. Множитель 1/3 у пирамиды - самая частая ошибка. Аналогично для конуса: V = (1/3) * pi * R^2 * h. Запомните: тела с острой вершиной (конус, пирамида) дают треть от объёма соответствующего цилиндра или призмы.",
                },
                {
                  error: "Принять диаметр за радиус",
                  detail:
                    "Если в условии написано 'диаметр основания = 6', то радиус R = 3, а не 6. При подстановке в формулу цилиндра или конуса использовать R = 3. Проверяйте: в условии написано 'диаметр' или 'радиус'? Это два разных слова.",
                },
                {
                  error: "Перепутать образующую конуса с высотой",
                  detail:
                    "Образующая l - боковое ребро конуса, она наклонная: l = sqrt(R^2 + h^2). Высота h - перпендикуляр от вершины до основания. В формуле объёма нужна высота h. В формуле боковой поверхности нужна образующая l. Если дана образующая, а нужна высота: h = sqrt(l^2 - R^2).",
                },
                {
                  error: "Не учесть полную vs боковую поверхность",
                  detail:
                    "Полная поверхность = боковая + оба основания. Боковая поверхность = только боковая часть. Для цилиндра: S_полн = 2*pi*R*h + 2*pi*R^2 = 2*pi*R*(h+R). Внимательно читайте, что именно просит задание: 'полную поверхность' или 'боковую поверхность'.",
                },
                {
                  error: "Неправильно применить подобие",
                  detail:
                    "Если линейные размеры тела увеличить в k раз, площади увеличиваются в k^2 раз, объёмы - в k^3 раз. Частая ошибка: диаметр в 3 раза больше - объём тоже в 3 раза больше. Нет: объём в 3^3 = 27 раз больше. Площадь в 3^2 = 9 раз больше.",
                },
                {
                  error: "Забыть про pi в ответе",
                  detail:
                    "Объём и площадь поверхности цилиндра, конуса и шара содержат pi. Ответ может быть записан как 63*pi или как десятичная дробь. Уточните формат в инструкции к варианту ЕГЭ. Не округляйте pi до 3.14 без явного указания в условии.",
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

        {/* Как подготовиться + связь с заданием 16 */}
        <section className="py-14 md:py-16 bg-brand-surface">
          <div
            className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8"
            data-animate
          >
            <h2 className="font-heading font-bold text-2xl md:text-3xl text-brand-dark mb-8">
              Задание 3 и задание 14: стереометрия на двух уровнях
            </h2>
            <p className="text-brand-text-muted mb-6">
              Стереометрия в профильном ЕГЭ присутствует дважды: в Части 1
              (задание 3) и в Части 2 (задание 14). Это одна тема, но совершенно
              разный уровень сложности и разные навыки.
            </p>
            <div className="grid md:grid-cols-2 gap-5 mb-8">
              <div className="bg-white rounded-xl p-5 border border-brand-border">
                <div className="w-9 h-9 rounded-full bg-brand-primary text-white flex items-center justify-center font-heading font-bold mb-4 text-base">
                  3
                </div>
                <h3 className="font-heading font-bold text-brand-dark mb-2">
                  Задание 3 - базовый уровень
                </h3>
                <ul className="space-y-1 text-brand-text-muted text-sm">
                  <li>1 первичный балл</li>
                  <li>Прямое вычисление по формуле</li>
                  <li>Готовый ответ: целое число или дробь</li>
                  <li>Нет пояснений, только ответ в бланке</li>
                  <li>Справочника нет - нужно знать формулы</li>
                </ul>
              </div>
              <div className="bg-white rounded-xl p-5 border border-brand-border">
                <div className="w-9 h-9 rounded-full bg-brand-accent text-white flex items-center justify-center font-heading font-bold mb-4 text-base">
                  14
                </div>
                <h3 className="font-heading font-bold text-brand-dark mb-2">
                  Задание 14 - повышенный уровень
                </h3>
                <ul className="space-y-1 text-brand-text-muted text-sm">
                  <li>До 3 первичных баллов (три подпункта)</li>
                  <li>Координатный метод, векторы, сечения</li>
                  <li>Развёрнутое решение с обоснованием</li>
                  <li>Проверяется экспертами по критериям</li>
                  <li>Среднее выполнение около 20-30%</li>
                </ul>
              </div>
            </div>
            <p className="text-brand-text-muted text-sm">
              Знание формул из задания 3 - это фундамент для задания 14.
              Стереометрия второй части требует координатного метода и умения
              строить сечения. Начните с формул - это задание 3.
            </p>
            <div className="mt-8 grid md:grid-cols-3 gap-5">
              {[
                {
                  n: "1",
                  title: "Выучить формулы для 7 тел",
                  text: "Объём и площадь поверхности каждого из семи тел. Запишите формулы на отдельный лист и повторяйте ежедневно. 10-15 минут - и все формулы в памяти.",
                },
                {
                  n: "2",
                  title: "Прорешать 50+ прототипов из ФИПИ",
                  text: "Открытый банк ФИПИ содержит сотни задач задания 3. Решайте по 15-20 задач каждого типа. После 50 задач шаблон распознаётся сразу, решение занимает 1-2 минуты.",
                },
                {
                  n: "3",
                  title: "Отработать слабые тела отдельно",
                  text: "Если путаете конус и цилиндр или забываете формулу шара - сделайте 20-30 задач именно на это тело. Точечная отработка быстрее общих повторений.",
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
            <p className="text-brand-text-muted text-sm mt-6">
              Смотрите также:{" "}
              <Link
                href="/ege/zadaniya/2"
                className="text-brand-primary hover:underline font-medium"
              >
                задание 2 (векторы)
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
                    по стереометрии встречаются чаще всего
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
              Частые вопросы о задании 3 ЕГЭ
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
            <h2 className="font-heading font-bold text-2xl md:text-3xl text-white mb-4">
              Хотите разобрать задание 3 и все остальные?
            </h2>
            <p className="text-white/80 mb-8">
              На занятиях разбираем все 19 заданий профильного ЕГЭ. Первый урок
              - бесплатно. Формат - онлайн, индивидуально или в мини-группе
              3-5 человек.
            </p>
            <a
              href={telegramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-white text-brand-primary font-heading font-bold px-8 py-4 rounded-xl hover:bg-brand-surface transition-colors text-lg"
            >
              Записаться на пробный урок
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
