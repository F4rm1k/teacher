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
const PAGE_URL = `${SITE_URL}/ege/zadaniya/11`;

// title: 65 символов
// description: 146 символов
export const metadata: Metadata = {
  title: {
    absolute:
      "11 задание ЕГЭ математика профиль: графики функций | Артём Чернов",
  },
  description:
    "Задание 11 ЕГЭ профиль - графики функций. Парабола, гипербола, тригонометрия. Разбор 6 типов от действующего эксперта ЕГЭ. Пробный урок бесплатен.",
  alternates: {
    canonical: PAGE_URL,
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Задание 11 ЕГЭ профиль: разбор графиков функций",
    description:
      "Все 6 типов графиков в задании 11 профильного ЕГЭ: парабола, гипербола, тригонометрия, показательная, логарифм, модуль. Пошаговый разбор с примером. Действующий эксперт ЕГЭ Артём Чернов.",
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
        alt: "Задание 11 ЕГЭ профильная математика - разбор типов графиков функций",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Задание 11 ЕГЭ профиль: разбор графиков функций",
    description:
      "Парабола, гипербола, тригонометрия, модуль. Пошаговый разбор примера и типичные ошибки. Действующий эксперт ЕГЭ Артём Чернов.",
    images: [
      {
        url: `${SITE_URL}/opengraph-image`,
        alt: "Задание 11 ЕГЭ профильная математика - разбор типов графиков функций",
      },
    ],
  },
  other: {
    "theme-color": siteConfig.brand.colors.primary,
  },
};

const telegramUrl = getTelegramCTAUrl(
  "Здравствуйте! Хочу разобрать задание 11 ЕГЭ по математике и подготовиться к профилю."
);

const howToSchema = {
  "@context": "https://schema.org",
  "@type": "HowTo",
  name: "Как решить задание 11 ЕГЭ по профильной математике - определение параметров функции по графику",
  description:
    "Алгоритм нахождения коэффициентов функции по её графику на примере квадратичной функции (параболы).",
  totalTime: "PT8M",
  step: [
    {
      "@type": "HowToStep",
      name: "Определить тип функции по форме графика",
      text: "Посмотрите на форму кривой: парабола (ветви вверх или вниз), гипербола (две ветви в разных четвертях), прямая (линейная функция), синусоида (волнообразная). Тип функции задаёт вид формулы и количество неизвестных коэффициентов.",
    },
    {
      "@type": "HowToStep",
      name: "Найти точки с чёткими координатами",
      text: "Выберите 2-3 точки, координаты которых можно точно прочитать по сетке: корни (пересечения с осью Ox), точка пересечения с осью Oy, вершина параболы (если видна) или другие точки на целочисленных пересечениях сетки.",
    },
    {
      "@type": "HowToStep",
      name: "Записать общий вид функции с неизвестными коэффициентами",
      text: "Для параболы: y = ax^2 + bx + c. Если известны два корня x1 и x2, удобнее писать y = a(x - x1)(x - x2). Для гиперболы: y = k/x + b. Число неизвестных должно совпадать с числом найденных точек.",
    },
    {
      "@type": "HowToStep",
      name: "Подставить координаты точек и составить уравнения",
      text: "Для каждой найденной точки (xi, yi) подставьте в формулу: yi = f(xi). Получится система уравнений относительно неизвестных коэффициентов. Если корни параболы известны, нужна всего одна дополнительная точка для нахождения a.",
    },
    {
      "@type": "HowToStep",
      name: "Решить уравнения и записать требуемый коэффициент",
      text: "Решите систему. Для параболы с двумя известными корнями это одно уравнение с одним неизвестным a. После нахождения a раскройте скобки и прочитайте нужный коэффициент (b, c или другой). Проверьте: подставьте найденные параметры обратно в уравнение и убедитесь, что ключевые точки лежат на полученном графике.",
    },
  ],
};

const faqSchemaData = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Сколько баллов дают за задание 11 ЕГЭ профильной математики?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "За задание 11 профильного ЕГЭ по математике начисляют 1 балл. Это задание первой части с кратким ответом - целым числом или конечной десятичной дробью. Частичных баллов нет: либо 1, либо 0.",
      },
    },
    {
      "@type": "Question",
      name: "Какие типы графиков встречаются в задании 11 ЕГЭ профиль?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "В задании 11 профильного ЕГЭ встречаются 6 основных типов: парабола (y = ax^2 + bx + c), гипербола и корень (y = k/x, y = sqrt(x)), функция с модулем (y = |f(x)|), тригонометрические функции (sin, cos, tg), показательная и логарифмическая. Самый распространённый тип - парабола.",
      },
    },
    {
      "@type": "Question",
      name: "Как решить задание 11 ЕГЭ математика профиль - с чего начать?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Алгоритм: 1) определить тип функции по форме кривой на графике, 2) найти 2-3 точки с чёткими координатами (корни, пересечение с Oy, вершина), 3) записать общую формулу с неизвестными коэффициентами, 4) подставить точки и составить уравнения, 5) решить и записать требуемое значение. Проверьте подстановкой.",
      },
    },
    {
      "@type": "Question",
      name: "Чем задание 11 ЕГЭ профиль отличается от задания 11 базы?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "В профиле задание 11 - это работа с графиками функций: парабола, гипербола, тригонометрия, показательная и логарифмическая. В базе задание 11 - прикладная стереометрия: задачи про цилиндр, конус или многогранник. Темы совершенно разные, несмотря на одинаковый номер задания.",
      },
    },
  ],
};

const faqItems = [
  {
    question: "Сколько баллов дают за задание 11 ЕГЭ профильной математики?",
    answer:
      "За задание 11 профильного ЕГЭ начисляют 1 балл. Это задание первой части с кратким ответом (целое число или конечная десятичная дробь). Частичных баллов нет: либо 1, либо 0. Путь решения эксперт не проверяет - важен только результат.",
  },
  {
    question:
      "Какие типы графиков встречаются в задании 11 ЕГЭ профиль?",
    answer:
      "В задании 11 профиля встречаются 6 основных типов: парабола (y = ax^2 + bx + c), гипербола и корень (y = k/x, y = sqrt(x)), функция с модулем (y = |f(x)|), тригонометрические функции (sin, cos, tg), показательная и логарифмическая. Самый частый тип - парабола.",
  },
  {
    question: "Как решить задание 11 ЕГЭ математика профиль - с чего начать?",
    answer:
      "Алгоритм: 1) определить тип функции по форме кривой, 2) найти 2-3 точки с чёткими координатами (корни, пересечение с Oy, вершина), 3) записать общую формулу с неизвестными, 4) подставить точки и составить уравнения, 5) решить систему и записать ответ. Проверьте подстановкой.",
  },
  {
    question: "Чем задание 11 ЕГЭ профиль отличается от базы?",
    answer:
      "В профиле задание 11 - это графики функций (парабола, гипербола, тригонометрия). В базе задание 11 - прикладная стереометрия: цилиндр, конус, многогранник. Темы совершенно разные, хотя номер одинаковый.",
  },
];

const graphTypes = [
  {
    title: "Парабола",
    formula: "y = ax² + bx + c",
    desc: "Самый распространённый тип в задании 11. Направление ветвей говорит о знаке a: ветви вверх - a положительно, вниз - a отрицательно. Вершина и корни дают координаты для составления системы.",
    hint: "Найдите два корня x1, x2 и любую третью точку - этого достаточно для нахождения a, b и c.",
  },
  {
    title: "Гипербола и корень",
    formula: "y = k/x + b,  y = √x",
    desc: "Гипербола расположена в двух противоположных четвертях: при k больше нуля - в I и III, при k меньше нуля - во II и IV. Ветвь корня всегда в I четверти и начинается в начале координат.",
    hint: "Для гиперболы определите четверти (знак k) и найдите смещение b по пересечению с осью Oy.",
  },
  {
    title: "Функция с модулем",
    formula: "y = |f(x)|",
    desc: "График модуля симметричен: части, где f(x) принимает отрицательные значения, отражаются вверх. Характерный вид - буква V или W. Значения y никогда не бывают отрицательными.",
    hint: "Точка минимума V-образной кривой - это нуль аргумента под модулем.",
  },
  {
    title: "Тригонометрические функции",
    formula: "y = A·sin(ωx + φ) + d",
    desc: "Характерная волнообразная форма. Амплитуда A определяется по максимуму и минимуму: A = (max - min) / 2. Период T связан с угловой частотой через T = 2pi / omega. Синус и косинус отличаются сдвигом.",
    hint: "Найдите максимум, минимум и период по графику - этого достаточно для нахождения A, omega и d.",
  },
  {
    title: "Показательная функция",
    formula: "y = aˣ,  a > 0, a ≠ 1",
    desc: "Всегда положительна. При a больше 1 функция возрастает и проходит через (0; 1). При a от 0 до 1 убывает, тоже через (0; 1). Асимптота - ось Ox (снизу или сверху).",
    hint: "Возрастает и проходит через (0; 1) - основание больше 1. Убывает - от 0 до 1. Найдите ещё одну точку для точного значения основания.",
  },
  {
    title: "Логарифмическая функция",
    formula: "y = logₐ(x),  a > 0, a ≠ 1",
    desc: "Область определения - только x больше нуля (правая полуплоскость). Всегда проходит через (1; 0). При a больше 1 возрастает, при a от 0 до 1 убывает. Вертикальная асимптота - ось Oy.",
    hint: "Пересечение с осью Ox - всегда точка (1; 0). Возрастает - a больше 1, убывает - a от 0 до 1.",
  },
];

export default function Task11Page() {
  const teachingYears =
    new Date().getFullYear() - clientData.credentials.tutoring_since_year;

  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Главная", href: "/" },
          { name: "Задания профильного ЕГЭ", href: "/ege/zadaniya" },
          { name: "Задание 11", href: "/ege/zadaniya/11" },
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
                <li className="text-white/80">Задание 11</li>
              </ol>
            </nav>

            <div className="flex flex-wrap gap-3 mb-6">
              {[
                { label: "1 балл", sub: "за задание" },
                { label: "Часть 1", sub: "краткий ответ" },
                { label: "Повышенный", sub: "уровень" },
                { label: "79%", sub: "среднее выполнение" },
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
              Задание 11 ЕГЭ по профильной математике: разбор графиков функций
            </h1>
            <p className="text-white/80 text-lg leading-relaxed mb-4 max-w-2xl">
              Задание 11 входит в первую часть профильного ЕГЭ и даёт 1 балл за
              верный краткий ответ. Оно проверяет умение работать с графиками
              функций: определять параметры по координатам точек, читать свойства
              кривых, находить число решений через пересечение графиков. Среднее
              выполнение по стране - 79%.
            </p>
            <p className="text-white/60 text-sm mb-8 max-w-2xl">
              Хотите разбирать такие задачи с действующим экспертом ЕГЭ?{" "}
              <Link
                href="/ege/profil"
                className="text-brand-accent hover:text-white transition-colors font-medium"
              >
                Подготовка к профильному ЕГЭ
              </Link>{" "}
              онлайн - индивидуально или в мини-группе.
            </p>
            <a
              href={telegramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-brand-accent text-white font-heading font-bold px-8 py-4 rounded-xl hover:bg-brand-accent-dark transition-colors text-lg"
            >
              Разобрать задание 11 с экспертом ЕГЭ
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
              Что проверяет задание 11 профильного ЕГЭ
            </h2>
            <p className="text-brand-text-muted text-lg mb-8">
              Задание 11 относится к первой части профильного ЕГЭ и проверяет
              умение работать с графиками функций: определять вид функции по форме
              кривой, находить коэффициенты по координатам точек, устанавливать
              число решений уравнений через пересечение двух графиков. Ответ
              записывается в бланк числом.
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
                      "Темы",
                      "Графики функций: парабола, гипербола, тригонометрия, показательная, логарифм, модуль",
                    ],
                    [
                      "Формат ответа",
                      "Целое число или конечная десятичная дробь",
                    ],
                    [
                      "Максимальный балл",
                      "1 балл (частичных баллов нет - ответ или верный, или нет)",
                    ],
                    ["Уровень сложности", "Повышенный"],
                    [
                      "Среднее выполнение",
                      "79% (по данным открытого банка ФИПИ)",
                    ],
                    ["Рекомендуемое время", "5-7 минут"],
                    [
                      "Роль в стратегии",
                      "При цели 70+ нужно решать стабильно - задание часто решаемо при знании типов",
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

        {/* 6 типов графиков */}
        <section className="py-14 md:py-16 bg-brand-surface">
          <div
            className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8"
            data-animate
          >
            <h2 className="font-heading font-bold text-2xl md:text-3xl text-brand-dark mb-3">
              Все типы задания 11 ЕГЭ профиль: разбор каждого
            </h2>
            <p className="text-brand-text-muted mb-10">
              В задании 11 профиля встречаются 6 типов графиков. Самый частый -
              парабола. Ниже - особенности каждого типа и ключевые ориентиры.
            </p>
            <div className="grid md:grid-cols-2 gap-6">
              {graphTypes.map((item) => (
                <div
                  key={item.title}
                  className="bg-white rounded-xl p-6 border border-brand-border"
                >
                  <h3 className="font-heading font-bold text-lg text-brand-dark mb-2">
                    {item.title}
                  </h3>
                  <div className="bg-brand-surface rounded-lg px-4 py-2 text-sm font-mono text-brand-primary mb-3 inline-block">
                    {item.formula}
                  </div>
                  <p className="text-brand-text-muted text-sm mb-3">
                    {item.desc}
                  </p>
                  <div className="border-l-4 border-brand-accent pl-3">
                    <p className="text-brand-dark text-xs font-medium">
                      Совет:
                    </p>
                    <p className="text-brand-text-muted text-xs">{item.hint}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Пошаговый разбор */}
        <section className="py-14 md:py-16 bg-white">
          <div
            className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8"
            data-animate
          >
            <h2 className="font-heading font-bold text-2xl md:text-3xl text-brand-dark mb-3">
              Разбор 11 задания ЕГЭ: алгоритм на примере параболы
            </h2>
            <p className="text-brand-text-muted mb-8">
              Разберём самый распространённый тип - нахождение коэффициента
              квадратичной функции по её графику. Алгоритм работает для любой
              параболической задачи в задании 11 профиля.
            </p>

            <div className="bg-brand-surface rounded-xl p-6 border border-brand-border mb-8">
              <div className="text-xs font-bold text-brand-text-muted uppercase tracking-wide mb-3">
                Условие задания
              </div>
              <p className="text-brand-dark font-medium mb-2">
                На рисунке изображён график квадратичной функции{" "}
                <code className="bg-white px-2 py-0.5 rounded border border-brand-border text-brand-primary font-mono">
                  y = ax&#178; + bx + c
                </code>
                . Найдите значение b.
              </p>
              <p className="text-brand-text-muted text-sm mt-2">
                По графику видно: парабола пересекает ось Ox в точках x = -1 и
                x = 3 (ветви направлены вниз). Пересечение с осью Oy - точка
                (0; 3).
              </p>
            </div>

            <div className="space-y-8">
              {[
                {
                  num: "1",
                  title: "Записываем функцию через корни",
                  body: (
                    <p className="text-brand-text-muted text-sm">
                      Знаем два корня x&#8321; = -1 и x&#8322; = 3. Это позволяет записать
                      функцию в корневой форме:{" "}
                      <code className="bg-brand-surface px-2 py-0.5 rounded text-brand-dark font-mono text-xs">
                        y = a(x + 1)(x - 3)
                      </code>
                      . Здесь a - неизвестный коэффициент, который определяем
                      из третьей точки.
                    </p>
                  ),
                },
                {
                  num: "2",
                  title: "Находим a через третью точку",
                  body: (
                    <>
                      <p className="text-brand-text-muted text-sm mb-3">
                        Подставляем точку (0; 3) в формулу:
                      </p>
                      <pre className="bg-brand-surface rounded-lg p-4 text-sm font-mono text-brand-dark overflow-x-auto">
                        {`y = a(x + 1)(x - 3)
3 = a(0 + 1)(0 - 3)
3 = a * 1 * (-3) = -3a
a = -1`}
                      </pre>
                    </>
                  ),
                },
                {
                  num: "3",
                  title: "Раскрываем скобки и читаем b",
                  body: (
                    <>
                      <p className="text-brand-text-muted text-sm mb-3">
                        Подставляем a = -1 и раскрываем произведение:
                      </p>
                      <pre className="bg-brand-surface rounded-lg p-4 text-sm font-mono text-brand-dark overflow-x-auto">
                        {`y = -1 * (x + 1)(x - 3)
y = -(x² - 3x + x - 3)
y = -(x² - 2x - 3)
y = -x² + 2x + 3`}
                      </pre>
                    </>
                  ),
                },
                {
                  num: "4",
                  title: "Записываем ответ и проверяем",
                  body: (
                    <>
                      <p className="text-brand-text-muted text-sm mb-3">
                        Из развёрнутой формы{" "}
                        <code className="bg-brand-surface px-1 py-0.5 rounded text-brand-dark font-mono text-xs">
                          y = -x&#178; + 2x + 3
                        </code>{" "}
                        читаем коэффициент при x:
                      </p>
                      <pre className="bg-brand-surface rounded-lg p-4 text-sm font-mono text-brand-dark overflow-x-auto">
                        {`a = -1,  b = 2,  c = 3

Ответ: b = 2`}
                      </pre>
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
                Проверка (подстановка корней):
              </p>
              <p className="text-brand-text-muted text-sm mt-1 font-mono">
                y(-1) = -(-1)&#178; + 2(-1) + 3 = -1 - 2 + 3 = 0 - корень верный.
                <br />
                y(3) = -(3)&#178; + 2(3) + 3 = -9 + 6 + 3 = 0 - корень верный.
                <br />
                y(0) = 0 + 0 + 3 = 3 - пересечение с Oy верное.
              </p>
            </div>
          </div>
        </section>

        {/* Баллы и критерии */}
        <section className="py-14 md:py-16 bg-brand-surface">
          <div
            className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8"
            data-animate
          >
            <h2 className="font-heading font-bold text-2xl md:text-3xl text-brand-dark mb-6">
              Задание 11 ЕГЭ математика профиль: баллы и оценивание
            </h2>
            <p className="text-brand-text-muted mb-8">
              Задание 11 оценивается по принципу «всё или ничего» - это задание
              первой части с кратким ответом. Путь решения эксперт не видит:
              проверяется только итоговое число в бланке.
            </p>
            <div className="grid md:grid-cols-2 gap-5 mb-8">
              {[
                {
                  score: "1 балл",
                  color: "bg-green-50 border-green-200",
                  hcolor: "text-green-700",
                  text: "Верный ответ - целое число или конечная десятичная дробь, совпадающее с эталоном. Способ решения не важен: можно использовать любой подход, главное - правильный результат.",
                },
                {
                  score: "0 баллов",
                  color: "bg-red-50 border-red-200",
                  hcolor: "text-red-700",
                  text: "Неверный ответ или ответ не записан. Частая причина: верный алгоритм, но арифметическая ошибка на последнем шаге. Обязательно проверяйте подстановкой найденных значений.",
                },
              ].map((item) => (
                <div
                  key={item.score}
                  className={`rounded-xl p-5 border ${item.color}`}
                >
                  <div
                    className={`font-heading font-extrabold text-2xl mb-3 ${item.hcolor}`}
                  >
                    {item.score}
                  </div>
                  <p className="text-sm text-brand-text-muted">{item.text}</p>
                </div>
              ))}
            </div>
            <div className="bg-white rounded-xl p-5 border border-brand-border">
              <p className="text-brand-dark text-sm font-medium mb-2">
                Задание 11 в стратегии набора баллов
              </p>
              <p className="text-brand-text-muted text-sm">
                Среднее выполнение 79% показывает: большинство хорошо
                подготовленных учеников берут этот балл. Если вы регулярно
                ошибаетесь - значит, есть пробел в конкретном типе функций.
                Выясните, на каком типе теряете, и отработайте именно его. О
                системной подготовке к первой и второй части - на странице{" "}
                <Link
                  href="/ege/profil"
                  className="text-brand-primary hover:underline font-medium"
                >
                  подготовки к профильному ЕГЭ
                </Link>
                .
              </p>
            </div>
          </div>
        </section>

        {/* Ошибки */}
        <section className="py-14 md:py-16 bg-white">
          <div
            className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8"
            data-animate
          >
            <h2 className="font-heading font-bold text-2xl md:text-3xl text-brand-dark mb-8">
              Типичные ошибки в задании 11 ЕГЭ профиль
            </h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="font-heading font-bold text-lg text-brand-dark mb-4">
                  Ошибки при чтении графика
                </h3>
                <ul className="space-y-3">
                  {[
                    "Ошибиться на ±1 при считывании координат точек с сетки",
                    "Перепутать корни (x-пересечения) с пересечением оси Oy",
                    "Неверно определить направление ветвей параболы (знак a)",
                    "Спутать гиперболу с логарифмической или показательной",
                    "Не заметить горизонтальный или вертикальный сдвиг кривой",
                  ].map((item, i) => (
                    <li
                      key={i}
                      className="flex gap-3 text-brand-text-muted text-sm"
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
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="font-heading font-bold text-lg text-brand-dark mb-4">
                  Ошибки в вычислениях
                </h3>
                <ul className="space-y-3">
                  {[
                    "Ошибка при раскрытии скобок (x - x1)(x - x2) - потеря знака",
                    "Подставить точку в формулу с ошибкой в знаке координаты",
                    "Перепутать коэффициент b с c или a - записать не то значение",
                    "Не упростить результат до целого числа или конечной дроби",
                    "Пропустить проверку подстановкой и не заметить ошибку",
                  ].map((item, i) => (
                    <li
                      key={i}
                      className="flex gap-3 text-brand-text-muted text-sm"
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
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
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
              Как готовиться к 11 задаче ЕГЭ по математике
            </h2>
            <div className="grid md:grid-cols-3 gap-5 mb-8">
              {[
                {
                  n: "1",
                  title: "Повторить свойства всех типов функций",
                  text: "Для каждого из 6 типов (парабола, гипербола, тригонометрия, показательная, логарифм, модуль) - запомнить: область определения, поведение при разных коэффициентах, ключевые точки. Без этой базы задачи «угадываются», а не решаются.",
                },
                {
                  n: "2",
                  title: "Прорешать задания по типам отдельно",
                  text: "Откройте банк ФИПИ и прорешайте сначала все задания на параболу, потом на гиперболу и т.д. Так быстрее найдёте слабый тип. После серии по каждому типу - смешанный прогон без подсказок.",
                },
                {
                  n: "3",
                  title: "Отработать скорость и обязательную проверку",
                  text: "Задание 11 должно занимать 5-7 минут. Потренируйтесь всегда проверять: подставьте найденные коэффициенты обратно в формулу и убедитесь, что ключевые точки лежат на полученном графике.",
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
              Полезные разделы сайта:{" "}
              <Link
                href="/ege/temy"
                className="text-brand-primary hover:underline font-medium"
              >
                темы профильного ЕГЭ
              </Link>{" "}
              (тригонометрия, логарифмы, функции) и{" "}
              <Link
                href="/materialy"
                className="text-brand-primary hover:underline font-medium"
              >
                формулы для ЕГЭ по математике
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
                  alt="Артём Чернов, действующий эксперт ЕГЭ по математике и репетитор"
                  width={200}
                  height={260}
                  className="rounded-2xl object-cover"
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
                    Проверяет экзаменационные работы ЕГЭ - знает критерии
                    оценивания изнутри
                  </li>
                  <li>Сам сдал профильную математику на 100 баллов</li>
                  <li>
                    {teachingYears} лет преподавания, 300+ учеников за карьеру
                  </li>
                  <li>
                    ЕГЭ-2026: 56 учеников, средний балл 86,8; двое - 100 баллов
                  </li>
                  <li>
                    Призёр Всероссийской олимпиады по математике (2020)
                  </li>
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
              Частые вопросы о задании 11 ЕГЭ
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
              Разобрать задание 11 вместе с экспертом ЕГЭ
            </h2>
            <p className="text-white/80 mb-8 text-lg">
              Артём - действующий эксперт ЕГЭ. Разберёт все типы графиков,
              покажет, где чаще теряют балл, и научит проверять себя за 5
              секунд. Пробный урок бесплатен.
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
