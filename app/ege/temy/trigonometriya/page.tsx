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
const PAGE_URL = `${SITE_URL}/ege/temy/trigonometriya`;
const TELEGRAM_MSG =
  "Здравствуйте, хочу разобрать тригонометрию и задания 7 и 13 ЕГЭ";

// title: 69 символов [50-70], description: 143 символа [140-160]
export const metadata: Metadata = {
  title: {
    absolute:
      "Тригонометрия в ЕГЭ по математике: формулы и уравнения | Артём Чернов",
  },
  description:
    "Тригонометрия в ЕГЭ по профильной математике: формулы, таблица значений, виды уравнений и отбор корней из промежутка. Эксперт ЕГЭ Артём Чернов.",
  alternates: { canonical: PAGE_URL },
  robots: { index: true, follow: true },
  openGraph: {
    title:
      "Тригонометрия в ЕГЭ: формулы, таблица значений и уравнения для профиля",
    description:
      "Все обязательные формулы, таблица sin/cos/tg для 9 углов, три вида уравнений и метод отбора корней из промежутка. Задания 7 и 13 профильного ЕГЭ.",
    url: PAGE_URL,
    siteName: "Артём Чернов - репетитор по математике",
    locale: "ru_RU",
    type: "article",
    images: [
      {
        url: `${SITE_URL}/opengraph-image`,
        width: 1200,
        height: 630,
        alt: "Тригонометрия в ЕГЭ по профильной математике: формулы и уравнения",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Тригонометрия в ЕГЭ: формулы, таблица значений и уравнения для профиля",
    description:
      "Тригонометрия в ЕГЭ по профильной математике: формулы, таблица значений, виды уравнений и отбор корней из промежутка. Эксперт ЕГЭ Артём Чернов.",
    images: [
      {
        url: `${SITE_URL}/opengraph-image`,
        alt: "Тригонометрия в ЕГЭ по профильной математике - формулы и уравнения",
      },
    ],
  },
  other: {
    "theme-color": siteConfig.brand.colors.primary,
  },
};

const faqItems = [
  {
    question: "В каких заданиях профильного ЕГЭ встречается тригонометрия?",
    answer:
      "Тригонометрия встречается в двух заданиях профильного ЕГЭ. Задание 7 (1 балл, Часть 1): вычислить или упростить тригонометрическое выражение, применяя формулы тождеств. Задание 13 (2 балла, Часть 2): решить тригонометрическое уравнение, как правило, с отбором корней на заданном промежутке. Суммарно тригонометрия может принести до 3 баллов в одном варианте. В базовом ЕГЭ тригонометрия встречается в задании 14.",
  },
  {
    question:
      "Нужно ли учить таблицу значений тригонометрических функций наизусть?",
    answer:
      "Да, таблицу значений для углов 0, 30, 45, 60, 90 градусов нужно знать наизусть. В КИМ профильного ЕГЭ тригонометрическая таблица не выдаётся. Задание 7 часто содержит ровно эти стандартные значения: sin30 = 1/2, cos45 = sqrt(2)/2, tg60 = sqrt(3). Знание таблицы для углов 120, 135, 150, 180 градусов значительно ускоряет отбор корней в задании 13.",
  },
  {
    question: "Как отбирать корни тригонометрического уравнения из промежутка?",
    answer:
      "Стандартный метод - двойное неравенство. Шаги: (1) запишите общее решение уравнения; (2) для каждой серии корней составьте двойное неравенство, приравняв выражение к границам промежутка; (3) разделите на 2*pi (или pi для tg/ctg); (4) найдите целые значения n, попадающие в получившийся промежуток; (5) подставьте n и запишите конкретные x. По критериям ЕГЭ нужно показать все шаги - запись только ответа без вычислений оценивается в 0 баллов.",
  },
  {
    question: "Какие формулы тригонометрии самые важные для ЕГЭ?",
    answer:
      "Для ЕГЭ обязательны пять групп: (1) основное тождество sin^2 + cos^2 = 1 и производные от него; (2) формулы приведения для угла pi/2 плюс-минус альфа и pi плюс-минус альфа; (3) формулы сложения для sin(a+b) и cos(a+b); (4) формулы двойного угла sin(2a) и cos(2a) в трёх видах; (5) стандартные формулы общего решения для sin x = a, cos x = a, tg x = a. Знание этих пяти групп закрывает задания 7 и 13 полностью.",
  },
];

export default function TrigonometriyaPage() {
  const avgScore = clientData.results.average_score_last_season
    .toString()
    .replace(".", ",");
  const seasonLabel = clientData.results.season_label;

  const learningResourceSchema = {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    name: "Тригонометрия в ЕГЭ по профильной математике: формулы, таблица значений и уравнения",
    description:
      "Разбор темы тригонометрии для профильного ЕГЭ: обязательные формулы, таблица значений sin/cos/tg для 9 углов, три вида тригонометрических уравнений и метод отбора корней из промежутка.",
    url: PAGE_URL,
    inLanguage: "ru",
    educationalLevel: "HighSchool",
    teaches:
      "Тригонометрические формулы, таблица значений, решение тригонометрических уравнений, отбор корней из промежутка для ЕГЭ",
    author: {
      "@type": "Person",
      name: "Чернов Артём Сергеевич",
      url: `${SITE_URL}/o-repetitore`,
    },
  };

  const howToSchema = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: "Как отобрать корни тригонометрического уравнения на промежутке",
    description:
      "Алгоритм отбора корней тригонометрического уравнения на заданном промежутке методом двойного неравенства для задания 13 профильного ЕГЭ",
    step: [
      {
        "@type": "HowToStep",
        name: "Записать общее решение уравнения",
        text: "Решить тригонометрическое уравнение и записать общее решение. Для sin x = a: x = (-1)^n * arcsin(a) + pi*n. Для cos x = a: x = +-arccos(a) + 2*pi*n. Для tg x = a: x = arctg(a) + pi*n.",
        position: 1,
      },
      {
        "@type": "HowToStep",
        name: "Составить двойное неравенство",
        text: "Для каждой серии корней записать: левая граница промежутка <= формула корня <= правая граница. Подставить формулу корня вместо x.",
        position: 2,
      },
      {
        "@type": "HowToStep",
        name: "Найти допустимые значения n",
        text: "Вычесть из всех частей неравенства свободный член, затем разделить на коэффициент при n. Найти все целые числа n, попадающие в получившийся промежуток.",
        position: 3,
      },
      {
        "@type": "HowToStep",
        name: "Вычислить конкретные корни",
        text: "Подставить каждое найденное значение n в формулу корня и вычислить конкретные значения x. Это корни данной серии.",
        position: 4,
      },
      {
        "@type": "HowToStep",
        name: "Повторить для второй серии и записать ответ",
        text: "Если общее решение состоит из двух серий (как у уравнения sin x = a), выполнить шаги 2-4 для каждой серии отдельно. Объединить найденные корни в итоговый ответ.",
        position: 5,
      },
    ],
  };

  const formulaGroups = [
    {
      title: "1. Основное тригонометрическое тождество",
      accent: "border-brand-primary/30 bg-brand-primary/5",
      formulas: [
        {
          f: "sin^2(a) + cos^2(a) = 1",
          note: "Главное тождество - основа всех преобразований",
        },
        {
          f: "1 + tg^2(a) = 1 / cos^2(a)",
          note: "Делим основное тождество на cos^2(a)",
        },
        {
          f: "1 + ctg^2(a) = 1 / sin^2(a)",
          note: "Делим основное тождество на sin^2(a)",
        },
      ],
    },
    {
      title: "2. Связь тригонометрических функций",
      accent: "border-brand-accent/30 bg-brand-accent/5",
      formulas: [
        {
          f: "tg(a) = sin(a) / cos(a)",
          note: "Тангенс через синус и косинус",
        },
        {
          f: "ctg(a) = cos(a) / sin(a)",
          note: "Котангенс через косинус и синус",
        },
        {
          f: "tg(a) * ctg(a) = 1",
          note: "Произведение тангенса и котангенса всегда равно 1",
        },
      ],
    },
    {
      title: "3. Формулы приведения",
      accent: "border-green-300/50 bg-green-50",
      formulas: [
        {
          f: "sin(pi/2 - a) = cos(a),   sin(pi/2 + a) = cos(a)",
          note: "При добавлении pi/2 синус меняется на косинус",
        },
        {
          f: "cos(pi/2 - a) = sin(a),   cos(pi/2 + a) = -sin(a)",
          note: "При добавлении pi/2 косинус меняется на синус",
        },
        {
          f: "sin(pi - a) = sin(a),     sin(pi + a) = -sin(a)",
          note: "При добавлении pi функция не меняется, знак - по четверти",
        },
        {
          f: "cos(pi - a) = -cos(a),    cos(pi + a) = -cos(a)",
          note: "При добавлении pi функция не меняется, знак - по четверти",
        },
        {
          f: "sin(-a) = -sin(a),        cos(-a) = cos(a)",
          note: "Синус - нечётная функция, косинус - чётная",
        },
      ],
    },
    {
      title: "4. Формулы сложения",
      accent: "border-purple-300/50 bg-purple-50",
      formulas: [
        {
          f: "sin(a + b) = sin(a)*cos(b) + cos(a)*sin(b)",
          note: "Синус суммы",
        },
        {
          f: "sin(a - b) = sin(a)*cos(b) - cos(a)*sin(b)",
          note: "Синус разности",
        },
        {
          f: "cos(a + b) = cos(a)*cos(b) - sin(a)*sin(b)",
          note: "Косинус суммы",
        },
        {
          f: "cos(a - b) = cos(a)*cos(b) + sin(a)*sin(b)",
          note: "Косинус разности",
        },
      ],
    },
    {
      title: "5. Формулы двойного угла",
      accent: "border-blue-300/50 bg-blue-50",
      formulas: [
        {
          f: "sin(2a) = 2*sin(a)*cos(a)",
          note: "Синус двойного угла",
        },
        {
          f: "cos(2a) = cos^2(a) - sin^2(a)",
          note: "Первая форма - через разность квадратов",
        },
        {
          f: "cos(2a) = 2*cos^2(a) - 1",
          note: "Вторая форма - когда уравнение содержит cos^2",
        },
        {
          f: "cos(2a) = 1 - 2*sin^2(a)",
          note: "Третья форма - когда уравнение содержит sin^2",
        },
        {
          f: "tg(2a) = 2*tg(a) / (1 - tg^2(a))",
          note: "Тангенс двойного угла",
        },
      ],
    },
  ];

  const angleValues = [
    { angle: "0", sin: "0", cos: "1", tg: "0", ctg: "нет" },
    {
      angle: "30 (pi/6)",
      sin: "1/2",
      cos: "sqrt(3)/2",
      tg: "sqrt(3)/3",
      ctg: "sqrt(3)",
    },
    {
      angle: "45 (pi/4)",
      sin: "sqrt(2)/2",
      cos: "sqrt(2)/2",
      tg: "1",
      ctg: "1",
    },
    {
      angle: "60 (pi/3)",
      sin: "sqrt(3)/2",
      cos: "1/2",
      tg: "sqrt(3)",
      ctg: "sqrt(3)/3",
    },
    { angle: "90 (pi/2)", sin: "1", cos: "0", tg: "нет", ctg: "0" },
    {
      angle: "120 (2pi/3)",
      sin: "sqrt(3)/2",
      cos: "-1/2",
      tg: "-sqrt(3)",
      ctg: "-sqrt(3)/3",
    },
    {
      angle: "135 (3pi/4)",
      sin: "sqrt(2)/2",
      cos: "-sqrt(2)/2",
      tg: "-1",
      ctg: "-1",
    },
    {
      angle: "150 (5pi/6)",
      sin: "1/2",
      cos: "-sqrt(3)/2",
      tg: "-sqrt(3)/3",
      ctg: "-sqrt(3)",
    },
    { angle: "180 (pi)", sin: "0", cos: "-1", tg: "0", ctg: "нет" },
  ];

  const equationTypes = [
    {
      name: "sin x = a",
      condition: "при |a| <= 1",
      formula: "x = (-1)^n * arcsin(a) + pi*n,  n - любое целое",
      specialCases: [
        "sin x = 0  =>  x = pi*n",
        "sin x = 1  =>  x = pi/2 + 2*pi*n",
        "sin x = -1  =>  x = -pi/2 + 2*pi*n",
        "sin x = 1/2  =>  x = pi/6 + 2*pi*n  или  x = 5*pi/6 + 2*pi*n",
      ],
      bg: "border-brand-primary/20 bg-brand-primary/5",
    },
    {
      name: "cos x = a",
      condition: "при |a| <= 1",
      formula: "x = +-arccos(a) + 2*pi*n,  n - любое целое",
      specialCases: [
        "cos x = 0  =>  x = pi/2 + pi*n",
        "cos x = 1  =>  x = 2*pi*n",
        "cos x = -1  =>  x = pi + 2*pi*n",
        "cos x = sqrt(3)/2  =>  x = +-pi/6 + 2*pi*n",
      ],
      bg: "border-brand-accent/20 bg-brand-accent/5",
    },
    {
      name: "tg x = a",
      condition: "x не равно pi/2 + pi*n",
      formula: "x = arctg(a) + pi*n,  n - любое целое",
      specialCases: [
        "tg x = 0  =>  x = pi*n",
        "tg x = 1  =>  x = pi/4 + pi*n",
        "tg x = -1  =>  x = -pi/4 + pi*n",
        "tg x = sqrt(3)  =>  x = pi/3 + pi*n",
      ],
      bg: "border-gray-200 bg-gray-50",
    },
  ];

  const commonErrors = [
    {
      title: "Потеря второй серии корней при sin x = a",
      badge: "потеря баллов",
      badgeBg: "bg-red-100 text-red-700",
      text: "Самая частая ошибка в задании 13: записывают только x = arcsin(a) + 2*pi*n, забывая второе семейство x = pi - arcsin(a) + 2*pi*n. Универсальная запись через (-1)^n автоматически учитывает обе серии. При отборе корней из промежутка потеря второй серии ведёт к неполному ответу и снижению балла.",
    },
    {
      title: "Ошибка знака в формулах приведения",
      badge: "неверный ответ",
      badgeBg: "bg-red-100 text-red-700",
      text: "При применении формул приведения часто путают знак результата. Правило: знак определяется четвертью, в которой находится угол, если считать a острым. Например, cos(pi - a) = -cos(a), потому что при остром a угол (pi - a) лежит во II четверти, где косинус отрицателен.",
    },
    {
      title: "Неправильно выбранная форма cos(2a)",
      badge: "потеря времени",
      badgeBg: "bg-orange-100 text-orange-700",
      text: "Формула двойного угла для косинуса имеет три записи. Выбор зависит от уравнения: если в уравнении есть sin^2(x), используйте cos(2x) = 1 - 2*sin^2(x); если cos^2(x) - используйте cos(2x) = 2*cos^2(x) - 1; если оба слагаемых - используйте cos^2 - sin^2. Неправильный выбор не упростит уравнение.",
    },
    {
      title: "Неполное оформление отбора корней",
      badge: "потеря балла",
      badgeBg: "bg-orange-100 text-orange-700",
      text: "В задании 13 проверяющий должен видеть все шаги: общее решение, двойное неравенство, нахождение допустимых n, конкретные значения x. Запись только ответа без двойного неравенства оценивается в 0 баллов по критерию К2. Каждый шаг оформления обязателен.",
    },
  ];

  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Главная", href: "/" },
          { name: "ЕГЭ профиль", href: "/ege/profil" },
          { name: "Темы ЕГЭ по математике", href: "/ege/temy" },
          { name: "Тригонометрия", href: "/ege/temy/trigonometriya" },
        ]}
      />
      <FAQSchema items={faqItems} />
      <JsonLd data={learningResourceSchema} />
      <JsonLd data={howToSchema} />
      <Header />
      <main id="main-content">

        {/* Hero */}
        <section className="bg-brand-dark text-white py-14 sm:py-20">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8" data-animate>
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
                <li>
                  <Link href="/ege/temy" className="hover:text-white/80 transition-colors">
                    Темы
                  </Link>
                </li>
                <li aria-hidden="true" className="text-white/30">/</li>
                <li className="text-white/80">Тригонометрия</li>
              </ol>
            </nav>

            <div className="inline-flex items-center gap-2 bg-white/10 rounded-full px-3 py-1 text-xs text-white/70 mb-4">
              <span>Задания 7 и 13 профильного ЕГЭ</span>
              <span aria-hidden="true">-</span>
              <span>до 3 баллов</span>
            </div>

            <h1 className="font-heading font-bold text-3xl sm:text-4xl lg:text-5xl leading-tight mb-6 max-w-3xl">
              Тригонометрия в ЕГЭ по математике: формулы и уравнения
            </h1>
            <p className="text-white/80 text-lg leading-relaxed max-w-3xl mb-8">
              Тригонометрия встречается в двух заданиях профильного ЕГЭ: задание
              7 (вычислить выражение, 1 балл) и задание 13 (уравнение с отбором
              корней из промежутка, 2 балла). В базовом ЕГЭ тригонометрия входит
              в задание 14. Разбираем 5 обязательных групп формул, таблицу
              значений sin/cos/tg для 9 углов и три вида стандартных уравнений.
            </p>

            <div className="flex flex-wrap gap-6 mb-10">
              {[
                { value: "5", label: "групп обязательных формул" },
                { value: "9", label: "угловых точек в таблице значений" },
                { value: "до 3", label: "баллов за тригонометрию в профиле" },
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
              aria-label={`Разобрать тригонометрию с репетитором в Telegram @${TELEGRAM_USERNAME}`}
              className="inline-flex items-center justify-center gap-2 font-body font-medium rounded-lg transition-colors px-7 py-3.5 text-base bg-brand-accent text-white hover:bg-brand-accent-dark focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-brand-dark"
            >
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.894 8.221-1.97 9.28c-.145.658-.537.818-1.084.508l-3-2.21-1.447 1.394c-.16.16-.295.295-.605.295l.213-3.053 5.56-5.023c.242-.213-.054-.333-.373-.12L7.16 13.67l-2.965-.924c-.645-.204-.657-.645.136-.953l11.57-4.461c.537-.194 1.006.131.993.889z" />
              </svg>
              Разобрать на пробном уроке
            </a>
          </div>
        </section>

        {/* Section 1: Задания ЕГЭ */}
        <section className="py-14 sm:py-16 bg-brand-surface">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8" data-animate>
            <h2 className="font-heading font-bold text-2xl sm:text-3xl text-brand-dark mb-4">
              Тригонометрия в заданиях профильного ЕГЭ по математике
            </h2>
            <p className="text-brand-text-muted text-base leading-relaxed mb-8 max-w-3xl">
              Тригонометрия в профильном ЕГЭ охватывает два задания с разными
              требованиями и уровнем сложности. Задание 13 по тригонометрии
              встречается в 60-70% вариантов реального экзамена.
            </p>

            <div className="grid sm:grid-cols-2 gap-4 mb-6">
              {[
                {
                  task: "Задание 7",
                  badge: "1 балл",
                  badgeBg: "bg-brand-primary/10 text-brand-primary",
                  level: "Часть 1",
                  text: "Вычислить значение или упростить тригонометрическое выражение. Обычно требуется применить 2-3 формулы одновременно: основное тождество, формулы приведения или двойного угла. Ответ - число или простое выражение. Развёрнутое решение не требуется.",
                },
                {
                  task: "Задание 13",
                  badge: "2 балла",
                  badgeBg: "bg-brand-primary/10 text-brand-primary",
                  level: "Часть 2",
                  text: "Решить тригонометрическое уравнение с отбором корней на заданном промежутке вида [a, b]. Нужно записать общее решение, применить метод двойного неравенства и вывести конкретные значения x. Требует полного развёрнутого решения с показом всех шагов.",
                },
              ].map((card) => (
                <div
                  key={card.task}
                  className="rounded-2xl border border-brand-border bg-white p-5"
                >
                  <div className="flex items-center gap-2 mb-3">
                    <span className="font-heading font-bold text-brand-dark text-base">
                      {card.task}
                    </span>
                    <span
                      className={`text-xs font-medium px-2 py-0.5 rounded-full ${card.badgeBg}`}
                    >
                      {card.badge}
                    </span>
                    <span className="text-xs text-brand-text-muted">
                      {card.level}
                    </span>
                  </div>
                  <p className="text-brand-text-muted text-sm leading-relaxed">
                    {card.text}
                  </p>
                </div>
              ))}
            </div>

            <div className="rounded-2xl border border-brand-accent/30 bg-brand-accent/5 p-5">
              <p className="text-brand-text-muted text-sm leading-relaxed">
                <span className="font-heading font-bold text-brand-dark">
                  Логика подготовки:
                </span>{" "}
                сначала выучить обязательные формулы и таблицу значений (это
                закрывает задание 7), затем освоить три вида стандартных
                уравнений и метод отбора корней (задание 13). Именно в такой
                последовательности выстроены разделы ниже.
              </p>
            </div>
          </div>
        </section>

        {/* Section 2: Формулы */}
        <section className="py-14 sm:py-16 bg-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8" data-animate>
            <h2 className="font-heading font-bold text-2xl sm:text-3xl text-brand-dark mb-4">
              Обязательные формулы тригонометрии для ЕГЭ
            </h2>
            <p className="text-brand-text-muted text-base leading-relaxed mb-8 max-w-3xl">
              Таблица тригонометрических формул в КИМ не выдаётся - все группы
              нужно знать наизусть. Пять групп ниже закрывают задания 7 и 13
              полностью. Шестую группу (формулы сложения) используют для вывода
              остальных - достаточно понять логику.
            </p>

            <div className="space-y-5">
              {formulaGroups.map((group) => (
                <div
                  key={group.title}
                  className={`rounded-2xl border p-5 ${group.accent}`}
                >
                  <h3 className="font-heading font-bold text-brand-dark text-base mb-3">
                    {group.title}
                  </h3>
                  <div className="space-y-2">
                    {group.formulas.map((f) => (
                      <div
                        key={f.f}
                        className="flex flex-col sm:flex-row sm:items-start gap-2 py-1.5 border-t border-black/5 first:border-t-0"
                      >
                        <code className="font-mono text-brand-dark text-sm font-medium shrink-0 sm:w-80">
                          {f.f}
                        </code>
                        <span className="text-brand-text-muted text-xs leading-relaxed">
                          {f.note}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Section 3: Таблица значений */}
        <section className="py-14 sm:py-16 bg-brand-surface">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8" data-animate>
            <h2 className="font-heading font-bold text-2xl sm:text-3xl text-brand-dark mb-4">
              Таблица значений тригонометрических функций для ЕГЭ
            </h2>
            <p className="text-brand-text-muted text-base leading-relaxed mb-6 max-w-3xl">
              Значения sin, cos, tg и ctg для стандартных углов от 0 до 180
              градусов. Углы 0-90 - обязательный минимум для задания 7. Углы
              120-180 ускоряют отбор корней в задании 13: не нужно считать через
              формулы приведения, достаточно посмотреть в таблицу.
            </p>

            <div className="overflow-x-auto rounded-2xl border border-brand-border bg-white">
              <table className="w-full min-w-[640px] text-sm">
                <thead>
                  <tr className="bg-brand-primary text-white">
                    <th className="text-left px-4 py-3 font-heading font-bold text-sm">
                      Угол alpha
                    </th>
                    {angleValues.map((row) => (
                      <th
                        key={row.angle}
                        className="text-center px-3 py-3 font-mono text-xs font-medium whitespace-nowrap"
                      >
                        {row.angle}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {(
                    [
                      { fn: "sin alpha", key: "sin" },
                      { fn: "cos alpha", key: "cos" },
                      { fn: "tg alpha", key: "tg" },
                      { fn: "ctg alpha", key: "ctg" },
                    ] as const
                  ).map(({ fn, key }, rowIdx) => (
                    <tr
                      key={fn}
                      className={rowIdx % 2 === 0 ? "bg-brand-surface" : "bg-white"}
                    >
                      <td className="px-4 py-2.5 font-heading font-bold text-brand-dark text-sm whitespace-nowrap">
                        {fn}
                      </td>
                      {angleValues.map((row) => (
                        <td
                          key={row.angle}
                          className={`text-center px-3 py-2.5 font-mono text-xs ${
                            row[key] === "нет"
                              ? "text-brand-text-muted italic"
                              : "text-brand-dark font-medium"
                          }`}
                        >
                          {row[key]}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="text-brand-text-muted text-xs mt-3 leading-relaxed">
              Справка: sqrt(2) ≈ 1,414; sqrt(3) ≈ 1,732; sqrt(2)/2 ≈ 0,707;
              sqrt(3)/2 ≈ 0,866; sqrt(3)/3 ≈ 0,577. Значение &quot;нет&quot; означает,
              что функция не определена в данной точке.
            </p>
          </div>
        </section>

        {/* Section 4: Виды уравнений */}
        <section className="py-14 sm:py-16 bg-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8" data-animate>
            <h2 className="font-heading font-bold text-2xl sm:text-3xl text-brand-dark mb-4">
              Три вида тригонометрических уравнений в ЕГЭ
            </h2>
            <p className="text-brand-text-muted text-base leading-relaxed mb-8 max-w-3xl">
              Любое тригонометрическое уравнение в задании 13 сводится к одному
              из трёх стандартных видов. Зная формулы общего решения для каждого
              вида, можно решить уравнение за 3-5 шагов.
            </p>

            <div className="space-y-5">
              {equationTypes.map((eq) => (
                <div
                  key={eq.name}
                  className={`rounded-2xl border p-5 ${eq.bg}`}
                >
                  <div className="flex items-center gap-3 mb-3 flex-wrap">
                    <code className="font-mono font-bold text-brand-dark text-base">
                      {eq.name}
                    </code>
                    <span className="text-xs text-brand-text-muted">
                      {eq.condition}
                    </span>
                  </div>
                  <div className="rounded-xl bg-white/70 px-4 py-2.5 mb-4">
                    <code className="font-mono text-brand-dark text-sm font-medium">
                      {eq.formula}
                    </code>
                  </div>
                  <p className="text-brand-text-muted text-xs font-medium mb-2">
                    Табличные частные случаи:
                  </p>
                  <div className="grid sm:grid-cols-2 gap-1.5">
                    {eq.specialCases.map((sc) => (
                      <code
                        key={sc}
                        className="font-mono text-xs text-brand-text-muted bg-white/60 rounded px-2 py-1"
                      >
                        {sc}
                      </code>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 rounded-2xl border border-brand-primary/20 bg-brand-primary/5 p-5">
              <p className="text-brand-text-muted text-sm leading-relaxed">
                <span className="font-heading font-bold text-brand-dark">
                  Когда уравнение не простое:
                </span>{" "}
                если в задании 13 стоит уравнение вида 2*sin^2(x) + sin(x) - 1 = 0,
                нужно сделать замену t = sin(x) и решить квадратное уравнение
                2*t^2 + t - 1 = 0. Для каждого подходящего значения t затем
                записывается стандартное общее решение.
              </p>
            </div>
          </div>
        </section>

        {/* Section 5: Отбор корней */}
        <section className="py-14 sm:py-16 bg-brand-surface">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8" data-animate>
            <h2 className="font-heading font-bold text-2xl sm:text-3xl text-brand-dark mb-4">
              Отбор корней из промежутка: алгоритм и пример
            </h2>
            <p className="text-brand-text-muted text-base leading-relaxed mb-8 max-w-3xl">
              Задание 13 профильного ЕГЭ почти всегда требует найти корни на
              конкретном промежутке. Метод двойного неравенства позволяет
              сделать это точно и не пропустить ни одного корня.
            </p>

            <div className="space-y-3 mb-8">
              {[
                {
                  n: "1",
                  title: "Записать общее решение уравнения",
                  text: "Решить тригонометрическое уравнение и записать все серии корней в общем виде. Для sin x = a будет две серии; для cos x = a - тоже две; для tg x = a - одна серия.",
                },
                {
                  n: "2",
                  title: "Составить двойное неравенство для каждой серии",
                  text: "Записать: левая граница <= формула корня <= правая граница. Например, для серии x = pi/6 + 2*pi*n на промежутке [0, 2*pi]: 0 <= pi/6 + 2*pi*n <= 2*pi.",
                },
                {
                  n: "3",
                  title: "Найти допустимые значения n",
                  text: "Вычесть из всех частей неравенства свободный член (pi/6), затем разделить на 2*pi: -1/12 <= n <= 11/12. Целые значения n в этом промежутке: только n = 0.",
                },
                {
                  n: "4",
                  title: "Вычислить конкретные корни",
                  text: "Подставить каждое найденное n в формулу. При n = 0: x = pi/6. Повторить шаги 2-4 для второй серии корней.",
                },
                {
                  n: "5",
                  title: "Объединить все корни в ответ",
                  text: "Собрать корни из всех серий в один ответ. При желании - проверить: подставить каждый найденный x в исходное уравнение. Ответ: перечисление всех корней через запятую.",
                },
              ].map((step) => (
                <div
                  key={step.n}
                  className="flex gap-4 rounded-2xl border border-brand-border bg-white p-4"
                >
                  <span className="font-heading font-bold text-2xl text-brand-primary/30 leading-none mt-0.5 w-6 shrink-0">
                    {step.n}
                  </span>
                  <div>
                    <p className="font-heading font-bold text-brand-dark text-sm mb-1">
                      {step.title}
                    </p>
                    <p className="text-brand-text-muted text-sm leading-relaxed">
                      {step.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="rounded-2xl border border-brand-primary/20 bg-white p-5">
              <h3 className="font-heading font-bold text-brand-dark text-base mb-4">
                Разбор примера: 2*sin(x) = sqrt(2), промежуток [0, 2*pi]
              </h3>
              <div className="space-y-0">
                {[
                  {
                    step: "Упростить",
                    content: "sin(x) = sqrt(2)/2",
                  },
                  {
                    step: "Общее решение",
                    content:
                      "x = pi/4 + 2*pi*n  (серия 1)   |   x = 3*pi/4 + 2*pi*n  (серия 2)",
                  },
                  {
                    step: "Серия 1: неравенство",
                    content:
                      "0 <= pi/4 + 2*pi*n <= 2*pi  =>  -1/8 <= n <= 7/8  =>  n = 0",
                  },
                  {
                    step: "Серия 1: корень",
                    content: "x = pi/4",
                  },
                  {
                    step: "Серия 2: неравенство",
                    content:
                      "0 <= 3*pi/4 + 2*pi*n <= 2*pi  =>  -3/8 <= n <= 5/8  =>  n = 0",
                  },
                  {
                    step: "Серия 2: корень",
                    content: "x = 3*pi/4",
                  },
                  {
                    step: "Ответ",
                    content: "x = pi/4,  x = 3*pi/4",
                  },
                ].map((row) => (
                  <div
                    key={row.step}
                    className="flex flex-col sm:flex-row gap-2 py-2 border-t border-gray-100 first:border-t-0"
                  >
                    <span className="font-heading font-bold text-xs text-brand-primary shrink-0 w-36">
                      {row.step}
                    </span>
                    <code className="font-mono text-brand-dark text-sm leading-relaxed">
                      {row.content}
                    </code>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Section 6: Типичные ошибки */}
        <section className="py-14 sm:py-16 bg-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8" data-animate>
            <h2 className="font-heading font-bold text-2xl sm:text-3xl text-brand-dark mb-4">
              Типичные ошибки в тригонометрии на ЕГЭ
            </h2>
            <p className="text-brand-text-muted text-base leading-relaxed mb-8 max-w-3xl">
              Разбор ошибок основан на критериях проверки ЕГЭ. Артём Чернов как
              действующий эксперт ЕГЭ по математике видит эти ошибки в работах
              выпускников при проверке каждый год.
            </p>

            <div className="grid sm:grid-cols-2 gap-4">
              {commonErrors.map((err) => (
                <div
                  key={err.title}
                  className="rounded-2xl border border-brand-border bg-brand-surface p-5"
                >
                  <span
                    className={`inline-block text-xs font-medium px-2 py-0.5 rounded-full mb-3 ${err.badgeBg}`}
                  >
                    {err.badge}
                  </span>
                  <p className="font-heading font-bold text-brand-dark text-sm mb-2">
                    {err.title}
                  </p>
                  <p className="text-brand-text-muted text-sm leading-relaxed">
                    {err.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Section 7: Связанные разделы */}
        <section className="py-14 sm:py-16 bg-brand-surface">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8" data-animate>
            <h2 className="font-heading font-bold text-2xl sm:text-3xl text-brand-dark mb-4">
              Продолжить подготовку
            </h2>
            <p className="text-brand-text-muted text-base leading-relaxed mb-8 max-w-3xl">
              После тригонометрии имеет смысл разобрать задание 13 подробнее,
              изучить метод интервалов для тригонометрических неравенств и
              просмотреть другие темы ЕГЭ.
            </p>

            <div className="grid sm:grid-cols-3 gap-4">
              {[
                {
                  title: "Разбор задания 13 ЕГЭ",
                  href: "/ege/zadaniya/13",
                  desc: "Полный разбор задания 13 профиля: типы уравнений, пошаговый пример с тригонометрией, критерии оценки.",
                },
                {
                  title: "Метод интервалов",
                  href: "/ege/temy/metod-intervalov",
                  desc: "Метод интервалов нужен для тригонометрических неравенств в задании 15 - следующий шаг после уравнений.",
                },
                {
                  title: "Все темы ЕГЭ по математике",
                  href: "/ege/temy",
                  desc: "Полный каталог тем профильного ЕГЭ: логарифмы, производная, стереометрия, параметры и другие.",
                },
              ].map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="rounded-2xl border border-brand-border bg-white p-5 flex flex-col gap-2 hover:border-brand-primary/50 transition-colors group"
                >
                  <span className="font-heading font-bold text-brand-primary text-sm group-hover:text-brand-primary-hover transition-colors">
                    {link.title}
                  </span>
                  <span className="text-brand-text-muted text-xs leading-relaxed">
                    {link.desc}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Section 8: FAQ */}
        <section className="py-14 md:py-16 bg-white" id="faq">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8" data-animate>
            <h2 className="font-heading font-bold text-2xl md:text-3xl text-brand-dark text-center mb-10">
              Частые вопросы
            </h2>
            <FAQAccordion items={faqItems} bgWhite={false} />
          </div>
        </section>

        {/* Final CTA */}
        <section className="py-14 sm:py-20 bg-brand-dark text-white">
          <div
            className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
            data-animate
          >
            <h2 className="font-heading font-bold text-2xl sm:text-3xl mb-4">
              Разобрать тригонометрию на занятии
            </h2>
            <p className="text-white/70 text-base leading-relaxed mb-8 max-w-xl mx-auto">
              Артём Чернов - действующий эксперт ЕГЭ по математике, сам сдавал
              профильную математику на 100 и 98 баллов. Средний балл учеников
              в {seasonLabel} - {avgScore}.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a
                href={getTelegramCTAUrl(TELEGRAM_MSG)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Записаться на пробный урок по тригонометрии в Telegram @${TELEGRAM_USERNAME}`}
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
                Пробный урок бесплатно
              </a>
              <Link
                href="/probnyj-urok"
                className="inline-flex items-center justify-center gap-2 font-body font-medium rounded-lg transition-colors px-7 py-3.5 text-base border border-white/30 text-white hover:border-white/60 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-brand-dark"
              >
                Узнать подробнее
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
