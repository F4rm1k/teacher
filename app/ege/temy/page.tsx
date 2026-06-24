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

// title: 58 chars, description: 156 chars
const SITE_URL = siteConfig.brand.site_url ?? "https://example.com";
const PAGE_URL = `${SITE_URL}/ege/temy`;

export const metadata: Metadata = {
  title: {
    absolute: "Темы профильного ЕГЭ по математике: разборы | Артём Чернов",
  },
  description:
    "Разборы тем профильного ЕГЭ по математике: логарифмы, тригонометрия, производная, стереометрия, параметры. Эксперт ЕГЭ Артём Чернов. Пробный урок бесплатен.",
  alternates: {
    canonical: PAGE_URL,
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Темы профильного ЕГЭ по математике: полный каталог",
    description:
      "Все 21 тема профильного ЕГЭ: логарифмы, тригонометрия, производная, стереометрия, параметры. Разбирает действующий эксперт ЕГЭ Артём Чернов. Пробный урок бесплатен.",
    url: PAGE_URL,
    siteName: "Артём Чернов - репетитор по математике",
    locale: "ru_RU",
    type: "website",
    images: [
      {
        url: `${SITE_URL}/opengraph-image`,
        width: 1200,
        height: 630,
        alt: "Темы профильного ЕГЭ по математике: полный каталог - Артём Чернов",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Темы профильного ЕГЭ по математике: полный каталог",
    description:
      "Все 21 тема профильного ЕГЭ по математике. Действующий эксперт ЕГЭ Артём Чернов, средний балл учеников 86,8. Пробный урок бесплатен.",
    images: [
      {
        url: `${SITE_URL}/opengraph-image`,
        alt: "Темы профильного ЕГЭ по математике - Артём Чернов",
      },
    ],
  },
  other: {
    "theme-color": siteConfig.brand.colors.primary,
  },
};

interface Topic {
  name: string;
  slug: string;
  zadaniya: number[];
  description: string;
}

interface TopicGroup {
  category: string;
  id: string;
  badgeBg: string;
  badgeBorder: string;
  badgeText: string;
  topics: Topic[];
}

const topicGroups: TopicGroup[] = [
  {
    category: "Алгебра: уравнения",
    id: "algebra",
    badgeBg: "bg-blue-50",
    badgeBorder: "border-blue-200",
    badgeText: "text-blue-700",
    topics: [
      {
        name: "Логарифмы",
        slug: "logarifmy",
        zadaniya: [7, 13, 15],
        description:
          "Свойства логарифмов, логарифмические уравнения и неравенства. Встречаются в заданиях 7 (вычисления), 13 (уравнения) и 15 (неравенства).",
      },
      {
        name: "Тригонометрия",
        slug: "trigonometriya",
        zadaniya: [7, 13],
        description:
          "Формулы тригонометрии, тригонометрические уравнения, обратные функции. Задания 7 и 13, иногда 15 в форме тригонометрических неравенств.",
      },
      {
        name: "Показательные уравнения",
        slug: "pokazatelnye-uravneniya",
        zadaniya: [6, 13],
        description:
          "Сведение к одному основанию, замена переменной, показательно-логарифмические уравнения. Задание 6 первой части и задание 13.",
      },
      {
        name: "Иррациональные уравнения",
        slug: "irratsionalnye-uravneniya",
        zadaniya: [6, 13],
        description:
          "Уравнения с корнями: возведение в степень, разложение на множители, контроль ОДЗ. Задания 6 и 13.",
      },
      {
        name: "Уравнения с модулями",
        slug: "uravneniya-s-modulyami",
        zadaniya: [6],
        description:
          "Метод разбивки на случаи и геометрический смысл модуля. Встречается в задании 6 первой части профильного ЕГЭ.",
      },
    ],
  },
  {
    category: "Методы решения неравенств",
    id: "neravenstva",
    badgeBg: "bg-orange-50",
    badgeBorder: "border-orange-200",
    badgeText: "text-orange-700",
    topics: [
      {
        name: "Метод рационализации",
        slug: "metod-ratsionalizatsii",
        zadaniya: [15],
        description:
          "Ключевой метод для логарифмических и показательных неравенств в задании 15. Сводит сложное неравенство к произведению линейных множителей.",
      },
      {
        name: "Метод интервалов",
        slug: "metod-intervalov",
        zadaniya: [15],
        description:
          "Универсальный метод решения неравенств: расстановка нулей, знаки на промежутках, запись ответа с учётом ОДЗ. Задание 15.",
      },
    ],
  },
  {
    category: "Математический анализ",
    id: "analiz",
    badgeBg: "bg-purple-50",
    badgeBorder: "border-purple-200",
    badgeText: "text-purple-700",
    topics: [
      {
        name: "Производная",
        slug: "proizvodnaya",
        zadaniya: [8, 9, 12],
        description:
          "Правила и таблица производных, точки экстремума, наибольшее и наименьшее значение. Задания 8, 9 и 12 первой части.",
      },
      {
        name: "Первообразная",
        slug: "pervoobraznaya",
        zadaniya: [8],
        description:
          "Таблица первообразных, нахождение по графику, связь с производной. Задание 8 первой части профильного ЕГЭ.",
      },
      {
        name: "Интегралы",
        slug: "integraly",
        zadaniya: [8],
        description:
          "Определённый интеграл: геометрический смысл как площадь, основная теорема математического анализа. Задание 8.",
      },
      {
        name: "Функции и графики",
        slug: "funktsii-i-grafiki",
        zadaniya: [11],
        description:
          "Чтение графика функции: промежутки монотонности, точки экстремума, нули, знакопостоянство. Задание 11.",
      },
    ],
  },
  {
    category: "Геометрия",
    id: "geometriya",
    badgeBg: "bg-green-50",
    badgeBorder: "border-green-200",
    badgeText: "text-green-700",
    topics: [
      {
        name: "Стереометрия",
        slug: "stereometriya",
        zadaniya: [3, 14],
        description:
          "Объёмы и площади поверхностей пространственных тел. Задание 3 (краткий ответ) и задание 14 (доказательство, метод координат).",
      },
      {
        name: "Планиметрия",
        slug: "planimetriya",
        zadaniya: [1, 17],
        description:
          "Треугольники, четырёхугольники, окружности: свойства, теоремы. Задание 1 (базовый) и задание 17 (развёрнутое доказательство).",
      },
    ],
  },
  {
    category: "Вероятность и статистика",
    id: "veroyatnost",
    badgeBg: "bg-teal-50",
    badgeBorder: "border-teal-200",
    badgeText: "text-teal-700",
    topics: [
      {
        name: "Теория вероятностей",
        slug: "teoriya-veroyatnosti",
        zadaniya: [4, 5],
        description:
          "Классическая вероятность, теоремы сложения и умножения, условная вероятность. Задания 4 и 5: работа с таблицами и реальными данными.",
      },
      {
        name: "Комбинаторика",
        slug: "kombinatorika",
        zadaniya: [4, 5],
        description:
          "Перестановки, сочетания, размещения, правила произведения и сложения. Применяется при решении вероятностных задач в заданиях 4-5.",
      },
    ],
  },
  {
    category: "Прикладные задачи",
    id: "prikladnye",
    badgeBg: "bg-yellow-50",
    badgeBorder: "border-yellow-200",
    badgeText: "text-yellow-700",
    topics: [
      {
        name: "Финансовая математика",
        slug: "finansovaya-matematika",
        zadaniya: [16],
        description:
          "Кредиты, вклады, аннуитеты, последовательности выплат. Задание 16 второй части: составление и исследование формул прироста.",
      },
      {
        name: "Текстовые задачи",
        slug: "tekstovye-zadachi",
        zadaniya: [10],
        description:
          "Общий подход к составлению уравнения по условию: смеси, сплавы, концентрации. Задание 10 первой части.",
      },
      {
        name: "Задачи на движение",
        slug: "zadachi-na-dvizhenie",
        zadaniya: [10],
        description:
          "Встречное движение, догонялки, движение по течению: формула «путь = скорость x время» в задании 10.",
      },
      {
        name: "Задачи на работу",
        slug: "zadachi-na-rabotu",
        zadaniya: [10],
        description:
          "Совместная работа, производительность, трубы. Составление уравнения через долю работы в единицу времени. Задание 10.",
      },
      {
        name: "Задачи на проценты",
        slug: "zadachi-na-protsenty",
        zadaniya: [10],
        description:
          "Нахождение процентов, увеличение и уменьшение в процентах, сплавы. Задание 10 и основа финансовых расчётов.",
      },
    ],
  },
  {
    category: "Теория чисел",
    id: "teoriya-chisel",
    badgeBg: "bg-red-50",
    badgeBorder: "border-red-200",
    badgeText: "text-red-700",
    topics: [
      {
        name: "Делимость",
        slug: "delimost",
        zadaniya: [19],
        description:
          "Признаки делимости, остатки при делении, НОД и НОК. Задание 19 высокого уровня: доказательство со строгим математическим обоснованием.",
      },
    ],
  },
];

const totalTopics = topicGroups.reduce((sum, g) => sum + g.topics.length, 0);

// Slug-и тем с опубликованными страницами /ege/temy/[slug]
const publishedTopicSlugs = new Set(["metod-ratsionalizatsii", "metod-intervalov", "proizvodnaya", "logarifmy", "trigonometriya"]);

const telegramMessage =
  "Здравствуйте, хочу записаться на пробный урок по подготовке к ЕГЭ профильная математика";

const topicsFlat = topicGroups.flatMap((g) => g.topics);

const itemListSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Темы профильного ЕГЭ по математике",
  description:
    "Полный каталог тем для подготовки к профильному ЕГЭ по математике",
  numberOfItems: totalTopics,
  itemListElement: topicsFlat.map((t, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: t.name,
    description: t.description,
  })),
};

const faqItems = [
  {
    question: "Сколько тем в профильной математике ЕГЭ?",
    answer:
      "В профильном ЕГЭ по математике можно выделить более 20 ключевых тем по 7 разделам. На этой странице собраны 21 тема: алгебра и уравнения, методы решения неравенств, математический анализ, геометрия, вероятность и статистика, прикладные задачи и теория чисел. Каждая тема привязана к конкретным заданиям экзамена.",
  },
  {
    question: "Какие темы самые сложные в профильном ЕГЭ?",
    answer:
      "Традиционно самые сложные - темы для заданий 18 и 19: задача с параметром и делимость (теория чисел). Из второй части также выделяются стереометрия с доказательством (задание 14) и планиметрия (задание 17). Среди методов особого внимания требует метод рационализации для логарифмических неравенств в задании 15.",
  },
  {
    question: "С каких тем начать подготовку к ЕГЭ по математике?",
    answer:
      "Начинать стоит с тем, которые охватывают несколько заданий сразу: производная встречается в заданиях 8, 9 и 12; логарифмы и тригонометрия - в заданиях 7 и 13. После этого переходят к методам для задания 15 (метод интервалов и метод рационализации). Стереометрию и планиметрию изучают параллельно, так как они есть в обеих частях экзамена.",
  },
  {
    question: "Нужно ли знать все темы для сдачи ЕГЭ на 80 баллов?",
    answer:
      "Нет. Для 80+ баллов достаточно уверенно решать все 12 заданий первой части и задания 13-15 второй. Это 12-15 тем: производная, логарифмы, тригонометрия, метод рационализации, метод интервалов, стереометрия и планиметрия базового уровня. Темы для заданий 16-17 добавляются при цели 85+, задания 18-19 - при цели 90 и выше.",
  },
  {
    question: "Как изучать темы ЕГЭ по математике эффективно?",
    answer:
      "Ключевой принцип - понимание, а не заучивание алгоритмов. Сначала разбирается логика темы и почему метод работает, затем отрабатываются типовые задачи, потом нестандартные. На занятиях с Артёмом каждая тема разбирается с акцентом на понимание: ученик должен уметь объяснить, почему применяется именно этот метод, а не просто воспроизвести шаги.",
  },
];

const strategyItems = [
  {
    target: "60-70 баллов",
    colorBg: "bg-blue-50",
    colorBorder: "border-blue-200",
    colorText: "text-blue-800",
    themes: [
      "Производная (задания 8, 12)",
      "Функции и графики (задание 11)",
      "Логарифмы - базовые (задание 7)",
      "Тригонометрия - базовая (задание 7)",
      "Теория вероятностей (задания 4-5)",
    ],
    tip: "Приоритет - темы первой части: производная, логарифмы, тригонометрия, теория вероятностей. После уверенного освоения этих тем добавляется задание 13.",
  },
  {
    target: "80-85 баллов",
    colorBg: "bg-orange-50",
    colorBorder: "border-orange-200",
    colorText: "text-orange-800",
    themes: [
      "Метод рационализации (задание 15)",
      "Метод интервалов (задание 15)",
      "Логарифмы + тригонометрия (задание 13)",
      "Стереометрия - вычисления (задание 14)",
      "Показательные уравнения (задание 13)",
    ],
    tip: "К темам первой части добавляются методы для задания 15 и уверенное решение задания 13. Стереометрия - задание 14, хотя бы частично: за неполное правильное решение тоже дают баллы.",
  },
  {
    target: "90+ баллов",
    colorBg: "bg-brand-surface",
    colorBorder: "border-brand-border",
    colorText: "text-brand-dark",
    themes: [
      "Планиметрия с доказательством (задание 17)",
      "Финансовая математика (задание 16)",
      "Стереометрия с доказательством (задание 14)",
      "Задача с параметром (задание 18)",
      "Делимость (задание 19)",
    ],
    tip: "Нужна уверенность во всех темах первой части и в заданиях 13-15. Далее добавляются 16 и 17, затем 18 и 19. Задание 19 - теория чисел с доказательством - самое нестандартное в экзамене.",
  },
];

const teachingYears =
  new Date().getFullYear() - clientData.credentials.tutoring_since_year;

export default function EgeTemyPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Главная", href: "/" },
          { name: "ЕГЭ профиль", href: "/ege/profil" },
          { name: "Темы ЕГЭ по математике", href: "/ege/temy" },
        ]}
      />
      <FAQSchema items={faqItems} />
      <JsonLd data={itemListSchema} />
      <Header />
      <main id="main-content">

        {/* Hero */}
        <section className="bg-brand-dark text-white py-14 sm:py-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8" data-animate>
            {/* Breadcrumb */}
            <nav aria-label="Навигация по разделам" className="mb-6 text-sm text-white/50">
              <ol className="flex flex-wrap items-center gap-1">
                <li>
                  <Link href="/" className="hover:text-white/80 transition-colors">
                    Главная
                  </Link>
                </li>
                <li aria-hidden="true" className="text-white/30">/</li>
                <li>
                  <Link href="/ege/profil" className="hover:text-white/80 transition-colors">
                    ЕГЭ профиль
                  </Link>
                </li>
                <li aria-hidden="true" className="text-white/30">/</li>
                <li className="text-white/80">Темы</li>
              </ol>
            </nav>

            <h1 className="font-heading font-bold text-3xl sm:text-4xl lg:text-5xl leading-tight mb-6 max-w-4xl">
              Темы профильного ЕГЭ по математике: разборы и теория
            </h1>
            <p className="text-white/80 text-lg leading-relaxed max-w-3xl mb-8">
              Здесь собраны все темы профильного ЕГЭ по математике: от логарифмов
              и тригонометрии до метода рационализации, стереометрии и задач с
              параметром. Каждая тема привязана к конкретным заданиям экзамена.
              Разборы готовит действующий эксперт ЕГЭ Артём Чернов, который сам
              сдавал профильную математику на 100 и 98 баллов.
            </p>
            <p className="text-white/60 text-sm mb-8 max-w-2xl">
              Нужен быстрый справочник по формулам?{" "}
              <Link
                href="/materialy"
                className="text-brand-accent hover:text-white transition-colors font-medium"
              >
                Все формулы и шпаргалки для ЕГЭ
              </Link>{" "}
              - в отдельном разделе.
            </p>

            {/* Stats row */}
            <div className="flex flex-wrap gap-6 mb-10">
              {[
                { value: String(totalTopics), label: "тем в каталоге" },
                { value: "7", label: "разделов математики" },
                { value: "19", label: "заданий профильного ЕГЭ" },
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

        {/* Section 1: How topics map to tasks */}
        <section className="py-14 sm:py-16 bg-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8" data-animate>
            <h2 className="font-heading font-bold text-2xl sm:text-3xl text-brand-dark mb-4">
              Как темы ЕГЭ связаны с заданиями экзамена
            </h2>
            <p className="text-brand-text-muted text-base leading-relaxed mb-8 max-w-3xl">
              Каждое из 19 заданий профильного ЕГЭ проверяет конкретные темы.
              Одна тема может встречаться в нескольких заданиях, а одно задание -
              охватывать несколько тем. Понимая эту связку, проще расставлять
              приоритеты в подготовке.
            </p>
            <div className="overflow-x-auto rounded-2xl border border-brand-border">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-brand-primary text-white">
                    <th className="text-left px-4 py-3 font-heading font-bold">Раздел</th>
                    <th className="text-left px-4 py-3 font-heading font-bold">Ключевые темы</th>
                    <th className="text-left px-4 py-3 font-heading font-bold">Задания ЕГЭ</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    {
                      section: "Алгебра: уравнения",
                      themes: "Логарифмы, тригонометрия, показательные, иррациональные",
                      tasks: "6, 7, 13",
                    },
                    {
                      section: "Методы неравенств",
                      themes: "Метод рационализации, метод интервалов",
                      tasks: "15",
                    },
                    {
                      section: "Математический анализ",
                      themes: "Производная, первообразная, интегралы, функции",
                      tasks: "8, 9, 11, 12",
                    },
                    {
                      section: "Геометрия",
                      themes: "Стереометрия, планиметрия",
                      tasks: "1, 3, 14, 17",
                    },
                    {
                      section: "Вероятность",
                      themes: "Теория вероятностей, комбинаторика",
                      tasks: "4, 5",
                    },
                    {
                      section: "Прикладные задачи",
                      themes: "Движение, работа, проценты, финансы",
                      tasks: "10, 16",
                    },
                    {
                      section: "Теория чисел",
                      themes: "Делимость, остатки, НОД",
                      tasks: "19",
                    },
                  ].map((row, i) => (
                    <tr
                      key={row.section}
                      className={`border-t border-brand-border ${i % 2 === 0 ? "bg-white" : "bg-brand-surface"}`}
                    >
                      <td className="px-4 py-3 font-medium text-brand-dark">{row.section}</td>
                      <td className="px-4 py-3 text-brand-text-muted">{row.themes}</td>
                      <td className="px-4 py-3 font-bold text-brand-primary">{row.tasks}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-brand-text-muted text-sm mt-6 max-w-2xl leading-relaxed">
              Подробное описание каждого из 19 заданий с темой, баллами и
              уровнем сложности - в{" "}
              <Link
                href="/ege/zadaniya"
                className="text-brand-primary hover:text-brand-primary-hover font-medium transition-colors"
              >
                разборах всех 19 заданий профильного ЕГЭ
              </Link>
              .
            </p>
          </div>
        </section>

        {/* Section 2: Full topic catalogue */}
        <section className="py-14 sm:py-16 bg-brand-surface">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8" data-animate>
            <h2 className="font-heading font-bold text-2xl sm:text-3xl text-brand-dark mb-3">
              Полный каталог тем профильной математики ЕГЭ
            </h2>
            <p className="text-brand-text-muted text-base leading-relaxed mb-10 max-w-3xl">
              {totalTopics} тем по 7 разделам. Для каждой темы указаны задания
              ЕГЭ, в которых она встречается. Разборы с примерами и алгоритмами
              решения готовятся в порядке приоритетности по частоте запросов.
            </p>

            <div className="space-y-12">
              {topicGroups.map((group) => (
                <div key={group.id}>
                  <h3 className="font-heading font-bold text-xl text-brand-dark mb-5 flex items-center gap-3">
                    <span
                      className={`inline-flex px-3 py-1 rounded-full text-sm font-medium border ${group.badgeBg} ${group.badgeBorder} ${group.badgeText}`}
                    >
                      {group.category}
                    </span>
                    <span className="text-brand-text-muted text-sm font-body font-normal">
                      {group.topics.length}{" "}
                      {group.topics.length === 1
                        ? "тема"
                        : group.topics.length < 5
                        ? "темы"
                        : "тем"}
                    </span>
                  </h3>
                  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {group.topics.map((topic) => (
                      <div
                        key={topic.slug}
                        className="rounded-2xl border border-brand-border bg-white p-5 flex flex-col gap-3"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <h4 className="font-heading font-bold text-brand-dark text-base leading-tight">
                            {topic.name}
                          </h4>
                          <span
                            className={`shrink-0 text-xs font-medium px-2 py-1 rounded-full border ${group.badgeBg} ${group.badgeBorder} ${group.badgeText}`}
                          >
                            {topic.zadaniya.length === 1
                              ? `задание ${topic.zadaniya[0]}`
                              : `задания ${topic.zadaniya.join(", ")}`}
                          </span>
                        </div>
                        <p className="text-brand-text-muted text-sm leading-relaxed flex-1">
                          {topic.description}
                        </p>
                        {publishedTopicSlugs.has(topic.slug) ? (
                          <Link
                            href={`/ege/temy/${topic.slug}`}
                            className="text-xs font-medium text-brand-primary hover:text-brand-primary-hover transition-colors pt-1 border-t border-brand-border block"
                          >
                            Подробный разбор &rarr;
                          </Link>
                        ) : (
                          <p className="text-xs text-brand-text-muted pt-1 border-t border-brand-border">
                            Подробный разбор готовится
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <p className="text-brand-text-muted text-sm mt-10 max-w-2xl leading-relaxed">
              Разобрать любую из тем на занятии можно уже на{" "}
              <Link
                href="/probnyj-urok"
                className="text-brand-primary hover:text-brand-primary-hover font-medium transition-colors"
              >
                бесплатном пробном уроке
              </Link>
              . Артём диагностирует уровень и составит план по темам с учётом
              целевого балла.
            </p>
          </div>
        </section>

        {/* Section 3: Strategy by target score */}
        <section className="py-14 sm:py-16 bg-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8" data-animate>
            <h2 className="font-heading font-bold text-2xl sm:text-3xl text-brand-dark mb-3">
              С каких тем начать подготовку к ЕГЭ
            </h2>
            <p className="text-brand-text-muted text-base leading-relaxed mb-8 max-w-3xl">
              Набор приоритетных тем зависит от целевого балла. Не нужно знать
              всё: важно точно понимать, что даёт максимум баллов при минимуме
              усилий именно для вашей цели.
            </p>
            <div className="grid sm:grid-cols-3 gap-6">
              {strategyItems.map((item) => (
                <div
                  key={item.target}
                  className={`rounded-2xl border p-6 ${item.colorBg} ${item.colorBorder}`}
                >
                  <p className={`font-heading text-xl font-bold mb-4 ${item.colorText}`}>
                    {item.target}
                  </p>
                  <p className="text-xs font-bold text-brand-dark mb-2 uppercase tracking-wide">
                    Приоритетные темы:
                  </p>
                  <ul className="space-y-1 mb-4">
                    {item.themes.map((theme) => (
                      <li key={theme} className="text-sm text-brand-dark flex items-start gap-2">
                        <span className="text-brand-accent font-bold shrink-0 mt-0.5" aria-hidden="true">-</span>
                        {theme}
                      </li>
                    ))}
                  </ul>
                  <p className="text-sm text-brand-text-muted leading-relaxed">
                    {item.tip}
                  </p>
                </div>
              ))}
            </div>
            <p className="text-brand-text-muted text-sm mt-8 max-w-3xl leading-relaxed">
              Конкретный маршрут по темам составляется после диагностики. На{" "}
              <Link
                href="/probnyj-urok"
                className="text-brand-primary hover:text-brand-primary-hover font-medium transition-colors"
              >
                пробном уроке
              </Link>{" "}
              Артём определяет текущий уровень и расставляет приоритеты по
              темам с учётом времени до экзамена и целевого балла. Примеры
              результатов - в разделе{" "}
              <Link
                href="/kejsy"
                className="text-brand-primary hover:text-brand-primary-hover font-medium transition-colors"
              >
                кейсы учеников
              </Link>
              .
            </p>
          </div>
        </section>

        {/* Section 4: Expert E-E-A-T */}
        <section className="py-14 sm:py-16 bg-brand-surface">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8" data-animate>
            <h2 className="font-heading font-bold text-2xl sm:text-3xl text-brand-dark mb-8">
              Как эксперт ЕГЭ разбирает темы на занятиях
            </h2>
            <div className="flex flex-col sm:flex-row gap-8 items-start">
              <div className="shrink-0">
                <Image
                  src={siteConfig.images.portrait_working_laptop}
                  alt="Артём Чернов - действующий эксперт ЕГЭ по математике, разбирает темы профиля"
                  width={260}
                  height={300}
                  priority
                  className="rounded-2xl object-cover w-full sm:w-[260px]"
                  sizes="(max-width: 640px) 100vw, 260px"
                />
              </div>
              <div className="max-w-2xl">
                <p className="font-heading text-xl font-bold text-brand-dark mb-0.5">
                  Артём Чернов
                </p>
                <p className="text-brand-text-muted text-sm mb-6">
                  Действующий эксперт ЕГЭ по математике. Репетиторствует с 2020 года.
                  Призёр Всероссийской олимпиады по математике (2020).
                </p>
                <ul className="space-y-5">
                  {[
                    {
                      title: "Темы через понимание, не заучивание",
                      text: `За ${teachingYears} лет работы Артём выработал подход: каждая тема разбирается так, чтобы ученик понял логику метода. Алгоритм не заучивается - он выводится из смысла. Это важно, когда на экзамене встречается нестандартный вариант задачи.`,
                    },
                    {
                      title: "Знает критерии оценивания изнутри",
                      text: "Как действующий эксперт ЕГЭ Артём проверяет экзаменационные работы. Это значит, что он точно знает, что именно проверяют в каждой теме второй части, и учит записывать решение так, как требуют критерии.",
                    },
                    {
                      title: "Таблица прогресса по темам",
                      text: "По каждой теме ведётся отдельный счётчик. Видно, что уже отработано, а что ещё требует внимания. Это позволяет не тратить время на то, что уже знаешь, и сосредоточиться на слабых местах.",
                    },
                    {
                      title: "Сложные темы - не повод отступать",
                      text: "Параметры и делимость считаются запретными зонами для большинства учеников. Артём целенаправленно разбирает эти темы: алгоритмы построения доказательств, работа с геометрическим смыслом параметра. В ЕГЭ-2026 двое учеников набрали 100 баллов.",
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
              Частые вопросы о темах ЕГЭ по математике
            </h2>
            <FAQAccordion items={faqItems} bgWhite={false} />
          </div>
        </section>

        {/* CTA Bottom */}
        <section className="py-16 sm:py-20 bg-brand-primary text-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="font-heading text-2xl sm:text-3xl font-bold mb-4">
              Разберём нужные темы на пробном уроке
            </h2>
            <p className="text-white/80 text-lg mb-8 max-w-xl mx-auto leading-relaxed">
              Выберите 2-3 темы, которые не получаются, и Артём разберёт их
              на бесплатном первом занятии с объяснением логики метода.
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
