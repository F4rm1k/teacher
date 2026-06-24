import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  siteConfig,
  clientData,
  getTelegramCTAUrl,
  TELEGRAM_USERNAME,
} from "@/lib/site";
import ContactCTA from "@/components/contact/ContactCTA";
import BreadcrumbSchema from "@/components/seo/BreadcrumbSchema";
import FAQSchema from "@/components/seo/FAQSchema";
import JsonLd from "@/components/seo/JsonLd";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import FAQAccordion from "@/components/ui/FAQAccordion";

const SITE_URL = siteConfig.brand.site_url ?? "https://example.com";
const PAGE_URL = `${SITE_URL}/ege/zadaniya`;

export const metadata: Metadata = {
  title: {
    absolute:
      "Задания профильного ЕГЭ по математике: 19 номеров | Артём Чернов",
  },
  description:
    "Все 19 заданий профильного ЕГЭ по математике: темы, баллы, сложность. Готовится с экспертом ЕГЭ: средний балл учеников 86,8. Пробный урок бесплатен.",
  alternates: {
    canonical: PAGE_URL,
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "19 заданий профильного ЕГЭ по математике: разборы по номерам",
    description:
      "Полный справочник по 19 заданиям профильного ЕГЭ по математике: тема, сложность, баллы, что проверяет. Разбирает действующий эксперт ЕГЭ Артём Чернов. Пробный урок бесплатен.",
    url: PAGE_URL,
    siteName: "Артём Чернов - репетитор по математике",
    locale: "ru_RU",
    type: "website",
    images: [
      {
        url: `${SITE_URL}/opengraph-image`,
        width: 1200,
        height: 630,
        alt: "Артём Чернов - разборы 19 заданий профильного ЕГЭ по математике",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "19 заданий профильного ЕГЭ по математике: разборы по номерам",
    description:
      "Полный справочник: тема, сложность, баллы каждого из 19 заданий. Действующий эксперт ЕГЭ, средний балл учеников 86,8.",
    images: [
      {
        url: `${SITE_URL}/opengraph-image`,
        alt: "Артём Чернов - разборы 19 заданий профильного ЕГЭ по математике",
      },
    ],
  },
  other: {
    "theme-color": siteConfig.brand.colors.primary,
  },
};

const teachingYears =
  new Date().getFullYear() - clientData.credentials.tutoring_since_year;

const telegramMessage =
  "Здравствуйте, хочу записаться на пробный урок по подготовке к ЕГЭ профильная математика";

interface TaskCard {
  number: number;
  topic: string;
  description: string;
  part: 1 | 2;
  difficulty: "базовый" | "повышенный" | "высокий";
  points: string;
}

const tasks: TaskCard[] = [
  {
    number: 1,
    topic: "Планиметрия",
    description:
      "Задачи на треугольники, четырёхугольники, окружности. Нахождение углов, длин, площадей по заданным условиям.",
    part: 1,
    difficulty: "базовый",
    points: "1",
  },
  {
    number: 2,
    topic: "Векторы",
    description:
      "Операции с векторами: сложение, скалярное произведение, нахождение длины вектора по координатам.",
    part: 1,
    difficulty: "базовый",
    points: "1",
  },
  {
    number: 3,
    topic: "Стереометрия",
    description:
      "Объёмы и площади поверхностей пространственных тел: куба, цилиндра, пирамиды, конуса, шара.",
    part: 1,
    difficulty: "базовый",
    points: "1",
  },
  {
    number: 4,
    topic: "Теория вероятностей",
    description:
      "Задачи с реальными данными: таблицы, диаграммы, нахождение вероятности события по условию.",
    part: 1,
    difficulty: "базовый",
    points: "1",
  },
  {
    number: 5,
    topic: "Вероятность событий",
    description:
      "Теоремы о вероятностях: независимые события, условная вероятность, сложение и умножение.",
    part: 1,
    difficulty: "базовый",
    points: "1",
  },
  {
    number: 6,
    topic: "Простейшие уравнения",
    description:
      "Базовое уравнение: показательное, логарифмическое, тригонометрическое или иррациональное.",
    part: 1,
    difficulty: "базовый",
    points: "1",
  },
  {
    number: 7,
    topic: "Вычисления и преобразования",
    description:
      "Преобразование выражений с корнями, степенями, логарифмами. Подстановка значений, упрощение.",
    part: 1,
    difficulty: "базовый",
    points: "1",
  },
  {
    number: 8,
    topic: "Производная и первообразная",
    description:
      "Работа с графиком функции: нахождение производной, первообразной, точек экстремума по графику.",
    part: 1,
    difficulty: "повышенный",
    points: "1",
  },
  {
    number: 9,
    topic: "Задачи с физическим смыслом",
    description:
      "Движение, скорость, ускорение, расстояние. Применение производной к прикладным задачам.",
    part: 1,
    difficulty: "повышенный",
    points: "1",
  },
  {
    number: 10,
    topic: "Текстовые задачи",
    description:
      "Задачи на работу, движение, проценты, смеси, экономику. Составление и решение уравнений по условию.",
    part: 1,
    difficulty: "повышенный",
    points: "1",
  },
  {
    number: 11,
    topic: "Графики функций",
    description:
      "Чтение и анализ графика: нахождение значений, промежутков монотонности, точек пересечения.",
    part: 1,
    difficulty: "повышенный",
    points: "1",
  },
  {
    number: 12,
    topic: "Наибольшее и наименьшее значение",
    description:
      "Нахождение экстремумов функции на отрезке с помощью производной. Практические задачи на оптимизацию.",
    part: 1,
    difficulty: "повышенный",
    points: "1",
  },
  {
    number: 13,
    topic: "Уравнения",
    description:
      "Тригонометрические, показательные или логарифмические уравнения с развёрнутым решением и отбором корней.",
    part: 2,
    difficulty: "повышенный",
    points: "2",
  },
  {
    number: 14,
    topic: "Стереометрия",
    description:
      "Доказательство геометрических утверждений и вычисление углов, расстояний, объёмов в пространственных фигурах.",
    part: 2,
    difficulty: "повышенный",
    points: "3",
  },
  {
    number: 15,
    topic: "Неравенства",
    description:
      "Показательные, логарифмические или тригонометрические неравенства. Метод интервалов, ОДЗ, запись ответа.",
    part: 2,
    difficulty: "повышенный",
    points: "3",
  },
  {
    number: 16,
    topic: "Финансовая задача",
    description:
      "Задачи на кредиты, вклады, последовательности выплат. Составление и исследование формул прироста.",
    part: 2,
    difficulty: "повышенный",
    points: "2",
  },
  {
    number: 17,
    topic: "Задача на планиметрию",
    description:
      "Доказательство и вычисление в плоских фигурах: углы, длины, площади. Требует аргументации каждого шага.",
    part: 2,
    difficulty: "повышенный",
    points: "3",
  },
  {
    number: 18,
    topic: "Задача с параметром",
    description:
      "Уравнение или неравенство с параметром: нахождение значений параметра, при которых выполняется условие.",
    part: 2,
    difficulty: "высокий",
    points: "4",
  },
  {
    number: 19,
    topic: "Свойства чисел",
    description:
      "Делимость, остатки, натуральные числа. Задача с доказательством: нужно не просто найти ответ, но обосновать его.",
    part: 2,
    difficulty: "высокий",
    points: "4",
  },
];

const part1Tasks = tasks.filter((t) => t.part === 1);
const part2Tasks = tasks.filter((t) => t.part === 2);

const difficultyColors: Record<string, string> = {
  базовый: "bg-blue-50 text-blue-700 border-blue-200",
  повышенный: "bg-orange-50 text-orange-700 border-orange-200",
  высокий: "bg-red-50 text-red-700 border-red-200",
};

const strategyItems = [
  {
    target: "60-70 баллов",
    subtitle: "Базовый результат",
    colorBg: "bg-blue-50",
    colorBorder: "border-blue-200",
    colorText: "text-blue-800",
    tasks: "Задания 1-12 без ошибок + задание 13",
    tip: "Приоритет: задания 1-7 (базовый уровень). Они дают 7 первичных баллов без особых усилий. Добавьте задания 8-12 и задание 13.",
  },
  {
    target: "80-85 баллов",
    subtitle: "Уверенный результат",
    colorBg: "bg-orange-50",
    colorBorder: "border-orange-200",
    colorText: "text-orange-800",
    tasks: "Задания 1-12 + задания 13, 14, 15",
    tip: "Нужно сдать часть 1 почти без потерь. Из части 2 уверенно решать задания 13-15 хотя бы частично: за неполное решение тоже дают баллы.",
  },
  {
    target: "90+ баллов",
    subtitle: "Высокий результат",
    colorBg: "bg-brand-surface",
    colorBorder: "border-brand-border",
    colorText: "text-brand-dark",
    tasks: "Часть 1 полностью + задания 13-17",
    tip: "Часть 1 - без ошибок. Из второй части нужны задания 13-17 в полном или частичном виде. Задания 18-19 желательны, но не обязательны для 90+.",
  },
];

const faqItems = [
  {
    question: "Сколько всего заданий в профильном ЕГЭ по математике?",
    answer:
      "В профильном ЕГЭ по математике 19 заданий: 12 заданий в первой части с кратким ответом и 7 заданий во второй части с развёрнутым решением. Максимальный первичный балл - 32: 12 за первую часть и 20 за вторую.",
  },
  {
    question: "Какие задания профильного ЕГЭ самые сложные?",
    answer:
      "Самые сложные - задания 18 (с параметром) и 19 (свойства чисел). Они оцениваются в 4 первичных балла каждое и требуют строгого математического доказательства. Среди заданий 13-17 наиболее сложными считаются 14 (стереометрия с доказательством) и 17 (планиметрия с доказательством).",
  },
  {
    question: "Какие задания самые лёгкие и с чего начать подготовку?",
    answer:
      "Задания 1-7 первой части - базовый уровень. Они охватывают планиметрию, векторы, стереометрию, вероятность и простые уравнения. Именно с них стоит начинать подготовку: 7 гарантированных первичных баллов при уверенном знании школьной программы.",
  },
  {
    question: "Чем отличается первая и вторая часть профильного ЕГЭ?",
    answer:
      "Первая часть (задания 1-12): краткий ответ - число или выражение. Проверяется компьютером, либо 1 балл, либо 0. Вторая часть (задания 13-19): развёрнутое решение с обоснованием. Проверяется экспертами по критериям, баллы от 0 до максимума задания. За неполное, но верное решение тоже дают баллы.",
  },
  {
    question: "Как оцениваются задания второй части профильной математики ЕГЭ?",
    answer:
      "Задания 13-17 оцениваются от 2 до 3 первичных баллов каждое. Задания 18-19 (высокий уровень) - по 4 балла. За каждое задание второй части есть критерии оценивания: в зависимости от полноты и правильности решения присваивается 0, 1, 2 или максимальный балл задания. Именно поэтому важно не просто получить ответ, но и правильно его оформить.",
  },
  {
    question: "Изменилась ли структура профильного ЕГЭ по математике в 2026 году?",
    answer:
      "Структура осталась прежней: 19 заданий, максимум 32 первичных балла. В 2026 году ФИПИ скорректировал контекст заданий 4-5 (вероятность и статистика): там чаще стали встречаться реальные данные - таблицы переписей, опросов, финансовые расчёты. Форматы и баллы по остальным заданиям не изменились.",
  },
];

const itemListSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Задания профильного ЕГЭ по математике",
  description: "Все 19 заданий профильного ЕГЭ по математике: темы, баллы, уровень сложности",
  numberOfItems: 19,
  itemListElement: tasks.map((t) => ({
    "@type": "ListItem",
    position: t.number,
    name: `Задание ${t.number}: ${t.topic}`,
    description: t.description,
  })),
};

export default function EgeZadaniyaPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Главная", href: "/" },
          { name: "ЕГЭ профиль", href: "/ege/profil" },
          { name: "Задания ЕГЭ профиль", href: "/ege/zadaniya" },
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
                <li className="text-white/80">Все задания</li>
              </ol>
            </nav>

            <h1 className="font-heading font-bold text-3xl sm:text-4xl lg:text-5xl leading-tight mb-6 max-w-4xl">
              Разборы всех 19 заданий профильного ЕГЭ по математике
            </h1>
            <p className="text-white/80 text-lg leading-relaxed max-w-3xl mb-8">
              Здесь собраны все 19 заданий профильного ЕГЭ по математике: тема,
              уровень сложности, за что начисляются баллы и что именно проверяет
              каждое задание. Разборы готовит действующий эксперт ЕГЭ Артём
              Чернов, который сам сдавал профильную математику на 100 и 98
              баллов.
            </p>

            {/* Stats row */}
            <div className="flex flex-wrap gap-6 mb-10">
              {[
                { value: "19", label: "заданий в экзамене" },
                { value: "32", label: "первичных балла максимум" },
                { value: "3ч 55м", label: "продолжительность" },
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

        {/* Section 1: Exam structure */}
        <section className="py-14 sm:py-16 bg-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8" data-animate>
            <h2 className="font-heading font-bold text-2xl sm:text-3xl text-brand-dark mb-8">
              Структура профильного ЕГЭ по математике
            </h2>
            <div className="grid sm:grid-cols-2 gap-6 mb-10">
              <div className="rounded-2xl border border-brand-border p-6 bg-brand-surface">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-brand-primary text-white font-heading font-bold text-sm flex items-center justify-center shrink-0">
                    1
                  </div>
                  <h3 className="font-heading font-bold text-brand-dark text-lg">
                    Первая часть: задания 1-12
                  </h3>
                </div>
                <p className="text-brand-text-muted text-sm leading-relaxed mb-3">
                  Краткий ответ: число или выражение. Каждое задание оценивается
                  в 1 первичный балл. Проверяется компьютером: либо правильно,
                  либо нет. Итого за первую часть - 12 баллов.
                </p>
                <p className="text-brand-text-muted text-sm leading-relaxed">
                  Охватывает планиметрию, стереометрию, вероятность, уравнения,
                  производную, функции и текстовые задачи.
                </p>
              </div>
              <div className="rounded-2xl border border-brand-border p-6 bg-brand-surface">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-brand-primary text-white font-heading font-bold text-sm flex items-center justify-center shrink-0">
                    2
                  </div>
                  <h3 className="font-heading font-bold text-brand-dark text-lg">
                    Вторая часть: задания 13-19
                  </h3>
                </div>
                <p className="text-brand-text-muted text-sm leading-relaxed mb-3">
                  Развёрнутое решение с обоснованием. Проверяется экспертами
                  предметной комиссии по критериям. За частичное решение тоже
                  дают баллы. Итого за вторую часть - 20 баллов.
                </p>
                <p className="text-brand-text-muted text-sm leading-relaxed">
                  Задания 13-17 (повышенный уровень): уравнения, стереометрия,
                  неравенства, финансы, планиметрия. Задания 18-19 (высокий
                  уровень): параметр и свойства чисел - по 4 балла каждое.
                </p>
              </div>
            </div>

            {/* Score table */}
            <div className="overflow-x-auto rounded-2xl border border-brand-border">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-brand-primary text-white">
                    <th className="text-left px-4 py-3 font-heading font-bold">Часть</th>
                    <th className="text-left px-4 py-3 font-heading font-bold">Задания</th>
                    <th className="text-left px-4 py-3 font-heading font-bold">Тип ответа</th>
                    <th className="text-left px-4 py-3 font-heading font-bold">Первичных баллов</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-t border-brand-border bg-white">
                    <td className="px-4 py-3 font-medium text-brand-dark">Часть 1</td>
                    <td className="px-4 py-3 text-brand-text-muted">1-12 (12 заданий)</td>
                    <td className="px-4 py-3 text-brand-text-muted">Краткий ответ</td>
                    <td className="px-4 py-3 font-bold text-brand-dark">12 (по 1 за каждое)</td>
                  </tr>
                  <tr className="border-t border-brand-border bg-brand-surface">
                    <td className="px-4 py-3 font-medium text-brand-dark">Часть 2</td>
                    <td className="px-4 py-3 text-brand-text-muted">13-19 (7 заданий)</td>
                    <td className="px-4 py-3 text-brand-text-muted">Развёрнутое решение</td>
                    <td className="px-4 py-3 font-bold text-brand-dark">20</td>
                  </tr>
                  <tr className="border-t-2 border-brand-primary bg-blue-50">
                    <td className="px-4 py-3 font-bold text-brand-primary" colSpan={3}>
                      Итого
                    </td>
                    <td className="px-4 py-3 font-bold text-brand-primary">32 первичных балла</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Section 2: Part 1 tasks grid */}
        <section className="py-14 sm:py-16 bg-brand-surface">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8" data-animate>
            <h2 className="font-heading font-bold text-2xl sm:text-3xl text-brand-dark mb-3">
              Задания первой части: номера 1-12
            </h2>
            <p className="text-brand-text-muted text-base leading-relaxed mb-8 max-w-3xl">
              Каждое задание оценивается в 1 первичный балл. Ответ - число или
              выражение. Задания 1-7 - базовый уровень сложности, задания 8-12 -
              повышенный.
            </p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {part1Tasks.map((task) => (
                <div
                  key={task.number}
                  className="rounded-2xl border border-brand-border bg-white p-5 flex flex-col gap-3"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-3">
                      <span className="w-9 h-9 rounded-full bg-brand-primary text-white font-heading font-bold text-sm flex items-center justify-center shrink-0">
                        {task.number}
                      </span>
                      <h3 className="font-heading font-bold text-brand-dark text-base leading-tight">
                        {task.topic}
                      </h3>
                    </div>
                    <span
                      className={`shrink-0 text-xs font-medium px-2 py-1 rounded-full border ${difficultyColors[task.difficulty]}`}
                    >
                      {task.difficulty}
                    </span>
                  </div>
                  <p className="text-brand-text-muted text-sm leading-relaxed flex-1">
                    {task.description}
                  </p>
                  <div className="pt-1 border-t border-brand-border flex items-center justify-between">
                    <span className="text-xs text-brand-text-muted">
                      Первичных баллов:
                    </span>
                    <span className="font-heading font-bold text-brand-primary text-sm">
                      {task.points}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Section 3: Part 2 tasks grid */}
        <section className="py-14 sm:py-16 bg-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8" data-animate>
            <h2 className="font-heading font-bold text-2xl sm:text-3xl text-brand-dark mb-3">
              Задания второй части: номера 13-19
            </h2>
            <p className="text-brand-text-muted text-base leading-relaxed mb-8 max-w-3xl">
              Развёрнутое решение с полным обоснованием. Проверяется экспертами
              ЕГЭ. Задания 13-17 - повышенный уровень (2-3 балла), задания 18-19 -
              высокий уровень (4 балла каждое). За частичное правильное решение
              начисляются промежуточные баллы.
            </p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {part2Tasks.map((task) => (
                <div
                  key={task.number}
                  className={`rounded-2xl border p-5 flex flex-col gap-3 ${
                    task.difficulty === "высокий"
                      ? "border-red-200 bg-red-50/30"
                      : "border-brand-border bg-brand-surface"
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-3">
                      <span
                        className={`w-9 h-9 rounded-full font-heading font-bold text-sm flex items-center justify-center shrink-0 text-white ${
                          task.difficulty === "высокий"
                            ? "bg-red-600"
                            : "bg-brand-primary"
                        }`}
                      >
                        {task.number}
                      </span>
                      <h3 className="font-heading font-bold text-brand-dark text-base leading-tight">
                        {task.topic}
                      </h3>
                    </div>
                    <span
                      className={`shrink-0 text-xs font-medium px-2 py-1 rounded-full border ${difficultyColors[task.difficulty]}`}
                    >
                      {task.difficulty}
                    </span>
                  </div>
                  <p className="text-brand-text-muted text-sm leading-relaxed flex-1">
                    {task.description}
                  </p>
                  <div className="pt-1 border-t border-brand-border flex items-center justify-between">
                    <span className="text-xs text-brand-text-muted">
                      Первичных баллов:
                    </span>
                    <span
                      className={`font-heading font-bold text-sm ${
                        task.difficulty === "высокий"
                          ? "text-red-600"
                          : "text-brand-primary"
                      }`}
                    >
                      {task.points}
                    </span>
                  </div>
                </div>
              ))}
            </div>
            <p className="text-brand-text-muted text-sm mt-6 max-w-2xl">
              Подробные разборы уже доступны:{" "}
              <Link
                href="/ege/zadaniya/1"
                className="text-brand-primary hover:text-brand-primary-hover font-medium transition-colors"
              >
                задание 1 (планиметрия)
              </Link>
              {" "},{" "}
              <Link
                href="/ege/zadaniya/2"
                className="text-brand-primary hover:text-brand-primary-hover font-medium transition-colors"
              >
                задание 2 (векторы)
              </Link>
              {" "},{" "}
              <Link
                href="/ege/zadaniya/3"
                className="text-brand-primary hover:text-brand-primary-hover font-medium transition-colors"
              >
                задание 3 (стереометрия)
              </Link>
              {" "},{" "}
              <Link
                href="/ege/zadaniya/11"
                className="text-brand-primary hover:text-brand-primary-hover font-medium transition-colors"
              >
                задание 11 (графики функций)
              </Link>
              {" "},{" "}
              <Link
                href="/ege/zadaniya/13"
                className="text-brand-primary hover:text-brand-primary-hover font-medium transition-colors"
              >
                задание 13 (уравнения с отбором корней)
              </Link>
              {" "},{" "}
              <Link
                href="/ege/zadaniya/16"
                className="text-brand-primary hover:text-brand-primary-hover font-medium transition-colors"
              >
                задание 16 (финансовая математика)
              </Link>
              {" "}и{" "}
              <Link
                href="/ege/zadaniya/19"
                className="text-brand-primary hover:text-brand-primary-hover font-medium transition-colors"
              >
                задание 19 (теория чисел)
              </Link>
              . Остальные подробные разборы готовятся - или разберите нужные
              задания на{" "}
              <Link
                href="/probnyj-urok"
                className="text-brand-primary hover:text-brand-primary-hover font-medium transition-colors"
              >
                бесплатном пробном уроке
              </Link>
              .
            </p>
          </div>
        </section>

        {/* Section 4: Strategy */}
        <section className="py-14 sm:py-16 bg-brand-surface">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8" data-animate>
            <h2 className="font-heading font-bold text-2xl sm:text-3xl text-brand-dark mb-3">
              С каких заданий начать подготовку
            </h2>
            <p className="text-brand-text-muted text-base leading-relaxed mb-8 max-w-3xl">
              Стратегия зависит от целевого балла. Ниже - три основных сценария
              для 11-классников, которые начинают подготовку.
            </p>
            <div className="grid sm:grid-cols-3 gap-6">
              {strategyItems.map((item) => (
                <div
                  key={item.target}
                  className={`rounded-2xl border p-6 ${item.colorBg} ${item.colorBorder}`}
                >
                  <p className={`font-heading text-xl font-bold mb-0.5 ${item.colorText}`}>
                    {item.target}
                  </p>
                  <p className={`text-sm font-medium mb-4 ${item.colorText} opacity-80`}>
                    {item.subtitle}
                  </p>
                  <p className="text-xs font-bold text-brand-dark mb-2 uppercase tracking-wide">
                    Ключевые задания:
                  </p>
                  <p className="text-sm font-medium text-brand-dark mb-3">
                    {item.tasks}
                  </p>
                  <p className="text-sm text-brand-text-muted leading-relaxed">
                    {item.tip}
                  </p>
                </div>
              ))}
            </div>
            <p className="text-brand-text-muted text-sm mt-8 max-w-3xl leading-relaxed">
              Конкретный план - только после диагностики. На{" "}
              <Link
                href="/probnyj-urok"
                className="text-brand-primary hover:text-brand-primary-hover font-medium transition-colors"
              >
                пробном уроке
              </Link>{" "}
              Артём оценивает текущий уровень и составляет маршрут по заданиям с
              учётом целевого балла и времени до экзамена. Подготовку начинают с
              10-го или 11-го класса: результаты учеников за{" "}
              <Link
                href="/kejsy"
                className="text-brand-primary hover:text-brand-primary-hover font-medium transition-colors"
              >
                прошлый сезон
              </Link>{" "}
              подтверждают, что оба варианта рабочие.
            </p>
          </div>
        </section>

        {/* Section 5: Expert block (E-E-A-T) */}
        <section className="py-14 sm:py-16 bg-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8" data-animate>
            <h2 className="font-heading font-bold text-2xl sm:text-3xl text-brand-dark mb-8">
              Как эксперт ЕГЭ разбирает задания на занятиях
            </h2>
            <div className="flex flex-col sm:flex-row gap-8 items-start">
              <div className="shrink-0">
                <Image
                  src={siteConfig.images.portrait_thinking}
                  alt="Артём Чернов - действующий эксперт ЕГЭ по математике, разбирает задания профиля"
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
                      title: "Знает критерии изнутри",
                      text: "Артём проверяет экзаменационные работы участников ЕГЭ как действующий эксперт. Это значит, что он точно знает, за что снимают баллы во второй части, и учит оформлять решение именно так, как этого ждут проверяющие.",
                    },
                    {
                      title: "Акцент на разборе каждого задания отдельно",
                      text: `За ${teachingYears} лет работы Артём выработал подход: каждое из 19 заданий - отдельная тема с типичными ошибками и рабочими методами. Ученик понимает не просто \"как решать\", но и \"почему именно так\".`,
                    },
                    {
                      title: "Задания 18 и 19 - не запретные",
                      text: "Большинство учеников боятся параметров и теории чисел. Артём целенаправленно готовит к этим заданиям: разбирает алгоритмы, учит строить доказательство. В ЕГЭ-2026 двое учеников набрали 100 баллов.",
                    },
                    {
                      title: "Мини-группы и онлайн-доска",
                      text: "Занятия в формате мини-групп 3-5 человек онлайн. У каждого ученика - свой холст на онлайн-доске, где разбирается его конкретная задача. Записи занятий остаются.",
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

        {/* Section 6: FAQ */}
        <section className="py-14 sm:py-16 bg-brand-surface" id="faq">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8" data-animate>
            <h2 className="font-heading font-bold text-2xl sm:text-3xl text-brand-dark text-center mb-10">
              Частые вопросы о заданиях профильного ЕГЭ
            </h2>
            <FAQAccordion items={faqItems} bgWhite />
          </div>
        </section>

        {/* CTA Bottom */}
        <section className="py-16 sm:py-20 bg-brand-primary text-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="font-heading text-2xl sm:text-3xl font-bold mb-4">
              Разберём нужные задания на пробном уроке
            </h2>
            <p className="text-white/80 text-lg mb-8 max-w-xl mx-auto leading-relaxed">
              Выберите любые 2-3 задания, которые не получаются, и Артём разберёт
              их методику на бесплатном первом занятии. Без обязательств.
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
