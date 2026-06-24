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
const PAGE_URL = `${SITE_URL}/ege/zadaniya/13`;

// title: 62 символа
// description: 149 символов
export const metadata: Metadata = {
  title: {
    absolute:
      "13 задание ЕГЭ математика профиль: разбор типов | Артём Чернов",
  },
  description:
    "Задание 13 ЕГЭ по профильной математике - уравнения с отбором корней. Разбор всех типов, баллы, оформление. Пробный урок с экспертом ЕГЭ - бесплатно.",
  alternates: {
    canonical: PAGE_URL,
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Задание 13 ЕГЭ математика профиль: разбор, типы, баллы",
    description:
      "Все типы уравнений в задании 13 профильного ЕГЭ: тригонометрические, показательные, логарифмические. Пошаговое решение с примером. Действующий эксперт ЕГЭ Артём Чернов.",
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
        alt: "Задание 13 ЕГЭ профильная математика - разбор типов уравнений",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Задание 13 ЕГЭ математика профиль: разбор, типы, баллы",
    description:
      "Типы уравнений, пошаговое решение, критерии оценки и оформление. Действующий эксперт ЕГЭ Артём Чернов.",
    images: [
      {
        url: `${SITE_URL}/opengraph-image`,
        alt: "Задание 13 ЕГЭ профильная математика - разбор типов уравнений",
      },
    ],
  },
  other: {
    "theme-color": siteConfig.brand.colors.primary,
  },
};

const telegramUrl = getTelegramCTAUrl(
  "Здравствуйте! Хочу разобрать задание 13 ЕГЭ по математике и подготовиться к профилю."
);

const howToSchema = {
  "@context": "https://schema.org",
  "@type": "HowTo",
  name: "Как решить задание 13 ЕГЭ по профильной математике",
  description:
    "Пошаговый алгоритм решения тригонометрического уравнения с отбором корней на заданном промежутке.",
  totalTime: "PT10M",
  step: [
    {
      "@type": "HowToStep",
      name: "Выбрать уравнение из двух предложенных",
      text: "В задании 13 всегда два уравнения на выбор. Выберите то, которое знаете лучше: тригонометрическое или показательное/логарифмическое. Решать нужно только одно.",
    },
    {
      "@type": "HowToStep",
      name: "Применить формулы преобразования",
      text: "Для тригонометрических уравнений примените формулу двойного угла: cos(2x) = 1 - 2sin^2(x) или cos(2x) = 2cos^2(x) - 1. Выбор зависит от того, какая функция стоит в другом слагаемом.",
    },
    {
      "@type": "HowToStep",
      name: "Сделать замену переменной",
      text: "Введите t = sin(x) или t = cos(x). Решите получившееся квадратное уравнение. Обязательно проверьте ОДЗ: |t| не более 1.",
    },
    {
      "@type": "HowToStep",
      name: "Записать общее решение",
      text: "sin(x) = a: x = (-1)^n * arcsin(a) + pi*n, n принадлежит Z. cos(x) = a: x = +/- arccos(a) + 2*pi*n, n принадлежит Z. Указывать n обязательно.",
    },
    {
      "@type": "HowToStep",
      name: "Отобрать корни на заданном промежутке",
      text: "Подставляйте n = 0, 1, 2, -1 и т.д. пока значения не выходят за пределы промежутка. Выпишите все подходящие x.",
    },
    {
      "@type": "HowToStep",
      name: "Оформить ответ",
      text: "Запишите ответ полным списком значений. Убедитесь, что ОДЗ указано, каждый шаг пронумерован, в формуле общего решения есть n принадлежит Z.",
    },
  ],
};

const faqSchemaData = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Сколько баллов дают за задание 13 ЕГЭ по математике профиль?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "За задание 13 профильного ЕГЭ можно получить максимум 2 балла. 2 балла - за полное верное решение с обоснованием. 1 балл - если решение верное, но допущена вычислительная ошибка или пропущен один корень при отборе. 0 баллов - за неверное решение или отсутствие обоснования шагов.",
      },
    },
    {
      "@type": "Question",
      name: "Какие типы уравнений встречаются в задании 13 ЕГЭ?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Тригонометрические (sin, cos, tg), показательные (переменная в показателе степени), логарифмические и иррациональные уравнения. Чаще всего встречаются тригонометрические - в большинстве вариантов. Реже - показательно-логарифмические комбинации.",
      },
    },
    {
      "@type": "Question",
      name: "Что такое отбор корней в задании 13?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Отбор корней - нахождение тех решений уравнения, которые лежат в указанном промежутке. Сначала вы получаете общую формулу всех решений, затем подставляете целые значения n (0, 1, 2, -1, ...) и выписываете только те x, которые попадают в нужный отрезок.",
      },
    },
    {
      "@type": "Question",
      name: "Как оформить решение задания 13, чтобы получить 2 балла?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Укажите ОДЗ если уравнение логарифмическое или дробное. Показывайте все преобразования пошагово без пропусков. Записывайте общую формулу с n принадлежит Z. Проверяйте каждое значение n при отборе корней. Записывайте ответ полным списком значений, а не формулой.",
      },
    },
  ],
};

const faqItems = [
  {
    question: "Сколько баллов дают за задание 13 ЕГЭ по математике профиль?",
    answer:
      "За задание 13 профильного ЕГЭ можно получить максимум 2 балла. 2 балла - за полное верное решение с обоснованием. 1 балл - если решение верное, но допущена вычислительная ошибка или пропущен один корень при отборе. 0 баллов - за неверное решение или отсутствие обоснования шагов.",
  },
  {
    question: "Какие типы уравнений встречаются в задании 13 ЕГЭ?",
    answer:
      "Тригонометрические (sin, cos, tg), показательные (переменная в показателе степени), логарифмические и иррациональные уравнения. Чаще всего встречаются тригонометрические - в большинстве вариантов. Реже - показательно-логарифмические комбинации.",
  },
  {
    question: "Что такое отбор корней в задании 13?",
    answer:
      "Отбор корней - нахождение тех решений уравнения, которые лежат в указанном промежутке. Сначала вы получаете общую формулу всех решений, затем подставляете целые значения n (0, 1, 2, -1, ...) и выписываете только те x, которые попадают в нужный отрезок. Пропустить хотя бы один корень - минус 1 балл.",
  },
  {
    question: "Как оформить решение задания 13, чтобы получить 2 балла?",
    answer:
      "Укажите ОДЗ (если есть логарифм или дробь). Показывайте все преобразования пошагово. Записывайте общую формулу с n принадлежит Z. Проверяйте каждое значение n при отборе корней. Записывайте ответ полным списком. Эксперт ЕГЭ снимает балл за пропущенный корень или отсутствие обоснования.",
  },
];

export default function Task13Page() {
  const teachingYears =
    new Date().getFullYear() - clientData.credentials.tutoring_since_year;

  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Главная", href: "/" },
          { name: "Задания профильного ЕГЭ", href: "/ege/zadaniya" },
          { name: "Задание 13", href: "/ege/zadaniya/13" },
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
                <li className="text-white/80">Задание 13</li>
              </ol>
            </nav>

            <div className="flex flex-wrap gap-3 mb-6">
              {[
                { label: "2 балла", sub: "за задание" },
                { label: "Часть 2", sub: "с решением" },
                { label: "Повышенный", sub: "уровень" },
                { label: "43%", sub: "среднее выполнение" },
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
              Задание 13 ЕГЭ по профильной математике: разбор всех типов
            </h1>
            <p className="text-white/80 text-lg leading-relaxed mb-4 max-w-2xl">
              Задание 13 открывает вторую часть профильного ЕГЭ и требует
              развернутого письменного решения. Здесь предлагают два уравнения
              на выбор: тригонометрическое, показательное или логарифмическое.
              Нужно решить одно и, как правило, отобрать корни на заданном
              промежутке. За полное верное решение - 2 балла. Средний процент
              выполнения по стране - 43%.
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
              Разобрать задание 13 с экспертом ЕГЭ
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
              Что проверяет задание 13 профильного ЕГЭ
            </h2>
            <p className="text-brand-text-muted text-lg mb-8">
              Задание 13 - первое задание второй части профильного ЕГЭ с
              развернутым ответом. Оно проверяет умение решать уравнения
              повышенного уровня. В варианте всегда два уравнения: нужно
              выбрать одно и решить полностью, расписывая каждый шаг.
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
                      "Часть 2, первое задание с развернутым ответом",
                    ],
                    [
                      "Темы",
                      "Тригонометрические, показательные, логарифмические и иррациональные уравнения",
                    ],
                    [
                      "Формат условия",
                      "Два уравнения на выбор + часто отбор корней на промежутке",
                    ],
                    [
                      "Максимальный балл",
                      "2 балла (за полное верное решение с обоснованием)",
                    ],
                    ["Уровень сложности", "Повышенный"],
                    [
                      "Среднее выполнение",
                      "43% (по данным открытого банка ФИПИ)",
                    ],
                    ["Рекомендуемое время", "8-12 минут"],
                    [
                      "Роль в стратегии",
                      "Входит в «джентльменский набор» второй части - нужен для результата 70+",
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

        {/* Все типы уравнений */}
        <section className="py-14 md:py-16 bg-brand-surface">
          <div
            className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8"
            data-animate
          >
            <h2 className="font-heading font-bold text-2xl md:text-3xl text-brand-dark mb-3">
              Все типы уравнений в задании 13 ЕГЭ
            </h2>
            <p className="text-brand-text-muted mb-10">
              В задании 13 встречается четыре основных типа уравнений. Чаще
              всего - тригонометрические: они есть примерно в 60-70% вариантов.
            </p>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white rounded-xl p-6 border border-brand-border">
                <h3 className="font-heading font-bold text-lg text-brand-dark mb-3">
                  Тригонометрические уравнения
                </h3>
                <p className="text-brand-text-muted text-sm mb-4">
                  Самый распространённый тип. Содержат sin, cos или tg.
                  Обычно требуют применения формул двойного угла и замены
                  переменной t = sin(x) или t = cos(x).
                </p>
                <div className="bg-brand-surface rounded-lg p-4 text-sm font-mono text-brand-dark leading-relaxed">
                  <span className="block text-xs font-sans text-brand-text-muted mb-2 font-bold not-italic">
                    Типичный вид:
                  </span>
                  cos(2x) + sin(x) = 0<br />
                  2sin²(x) - cos(2x) = 1
                </div>
                <p className="text-brand-text-muted text-xs mt-3">
                  Ключевая формула: cos(2x) = 1 - 2sin²(x). После замены
                  уравнение сводится к квадратному.
                </p>
              </div>

              <div className="bg-white rounded-xl p-6 border border-brand-border">
                <h3 className="font-heading font-bold text-lg text-brand-dark mb-3">
                  Показательные уравнения
                </h3>
                <p className="text-brand-text-muted text-sm mb-4">
                  Переменная стоит в показателе степени. Решаются заменой
                  t = a^x (где a - основание, t больше 0) и сведением
                  к квадратному уравнению.
                </p>
                <div className="bg-brand-surface rounded-lg p-4 text-sm font-mono text-brand-dark leading-relaxed">
                  <span className="block text-xs font-sans text-brand-text-muted mb-2 font-bold not-italic">
                    Типичный вид:
                  </span>
                  4^x - 3 · 2^x - 4 = 0<br />
                  9^x + 6 · 3^x - 27 = 0
                </div>
                <p className="text-brand-text-muted text-xs mt-3">
                  После замены t = 2^x получается квадратное уравнение.
                  ОДЗ не нужна, но t больше 0 проверять обязательно.
                </p>
              </div>

              <div className="bg-white rounded-xl p-6 border border-brand-border">
                <h3 className="font-heading font-bold text-lg text-brand-dark mb-3">
                  Логарифмические уравнения
                </h3>
                <p className="text-brand-text-muted text-sm mb-4">
                  Содержат log или ln. Обязательно нужно указывать ОДЗ:
                  аргумент логарифма строго больше нуля. Применяется замена или
                  потенцирование.
                </p>
                <div className="bg-brand-surface rounded-lg p-4 text-sm font-mono text-brand-dark leading-relaxed">
                  <span className="block text-xs font-sans text-brand-text-muted mb-2 font-bold not-italic">
                    Типичный вид:
                  </span>
                  log₂(x+3) + log₂(x-1) = 3<br />
                  lg²(x) - 3 · lg(x) + 2 = 0
                </div>
                <p className="text-brand-text-muted text-xs mt-3">
                  ОДЗ - главный источник потери балла. Все найденные решения
                  проверяйте на соответствие ОДЗ перед записью в ответ.
                </p>
              </div>

              <div className="bg-white rounded-xl p-6 border border-brand-border">
                <h3 className="font-heading font-bold text-lg text-brand-dark mb-3">
                  Иррациональные уравнения
                </h3>
                <p className="text-brand-text-muted text-sm mb-4">
                  Переменная стоит под знаком корня. Решаются возведением обеих
                  частей в степень. После этого обязательна проверка корней в
                  исходном уравнении.
                </p>
                <div className="bg-brand-surface rounded-lg p-4 text-sm font-mono text-brand-dark leading-relaxed">
                  <span className="block text-xs font-sans text-brand-text-muted mb-2 font-bold not-italic">
                    Типичный вид:
                  </span>
                  sqrt(2x+3) = x - 1<br />
                  sqrt(x+5) + sqrt(x) = 5
                </div>
                <p className="text-brand-text-muted text-xs mt-3">
                  Подставляйте каждый найденный корень в исходное уравнение.
                  Без проверки посторонние корни войдут в ответ - минус балл.
                </p>
              </div>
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
              Разбор 13 задания ЕГЭ: пошаговое решение примера
            </h2>
            <p className="text-brand-text-muted mb-8">
              Разберём типичный тригонометрический вариант с двумя частями:
              нахождение общего решения и отбор корней на промежутке.
            </p>

            <div className="bg-brand-surface rounded-xl p-6 border border-brand-border mb-8">
              <div className="text-xs font-bold text-brand-text-muted uppercase tracking-wide mb-3">
                Условие задания
              </div>
              <p className="text-brand-dark font-medium mb-2">
                а) Решите уравнение:{" "}
                <code className="bg-white px-2 py-0.5 rounded border border-brand-border text-brand-primary font-mono">
                  cos(2x) + sin(x) = 0
                </code>
              </p>
              <p className="text-brand-dark font-medium">
                б) Найдите все корни, принадлежащие отрезку{" "}
                <code className="bg-white px-2 py-0.5 rounded border border-brand-border text-brand-primary font-mono">
                  [0; 2pi]
                </code>
              </p>
            </div>

            <div className="space-y-8">
              {[
                {
                  num: "1",
                  title: "Применяем формулу двойного угла",
                  body: (
                    <>
                      <p className="text-brand-text-muted text-sm mb-3">
                        В уравнении есть sin(x), поэтому заменяем cos(2x) через
                        sin(x) по формуле: cos(2x) = 1 - 2sin²(x).
                      </p>
                      <pre className="bg-brand-surface rounded-lg p-4 text-sm font-mono text-brand-dark overflow-x-auto">
                        {`1 - 2sin²(x) + sin(x) = 0
2sin²(x) - sin(x) - 1 = 0`}
                      </pre>
                    </>
                  ),
                },
                {
                  num: "2",
                  title: "Вводим замену переменной",
                  body: (
                    <>
                      <p className="text-brand-text-muted text-sm mb-3">
                        Пусть t = sin(x), где |t| не превышает 1. Подставляем
                        и решаем квадратное уравнение:
                      </p>
                      <pre className="bg-brand-surface rounded-lg p-4 text-sm font-mono text-brand-dark overflow-x-auto">
                        {`2t² - t - 1 = 0
D = 1 + 8 = 9
t₁ = (1 + 3) / 4 = 1      (|1| <= 1, подходит)
t₂ = (1 - 3) / 4 = -1/2   (|-1/2| <= 1, подходит)`}
                      </pre>
                    </>
                  ),
                },
                {
                  num: "3",
                  title: "Записываем общее решение",
                  body: (
                    <>
                      <p className="text-brand-text-muted text-sm mb-3">
                        Делаем обратную замену и записываем ответ в стандартной
                        форме. Не забываем n принадлежит Z.
                      </p>
                      <pre className="bg-brand-surface rounded-lg p-4 text-sm font-mono text-brand-dark overflow-x-auto">
                        {`sin(x) = 1:
  x = pi/2 + 2*pi*n,  n принадлежит Z

sin(x) = -1/2:
  x = -pi/6 + 2*pi*n,  n принадлежит Z
  x = pi + pi/6 + 2*pi*n = 7pi/6 + 2*pi*n,  n принадлежит Z`}
                      </pre>
                    </>
                  ),
                },
                {
                  num: "4",
                  title: "Отбираем корни на [0; 2pi]",
                  body: (
                    <>
                      <p className="text-brand-text-muted text-sm mb-3">
                        Подставляем n = 0, 1, -1 в каждую серию и проверяем,
                        лежит ли x в [0; 2pi].
                      </p>
                      <pre className="bg-brand-surface rounded-lg p-4 text-sm font-mono text-brand-dark overflow-x-auto">
                        {`Из x = pi/2 + 2*pi*n:
  n=0: x = pi/2 ≈ 1.57  -> в [0; 2pi] (подходит)
  n=1: x = 5pi/2 ≈ 7.85 -> не в [0; 2pi]

Из x = -pi/6 + 2*pi*n:
  n=0: x = -pi/6 ≈ -0.52 -> не в [0; 2pi]
  n=1: x = 11pi/6 ≈ 5.76 -> в [0; 2pi] (подходит)

Из x = 7pi/6 + 2*pi*n:
  n=0: x = 7pi/6 ≈ 3.67  -> в [0; 2pi] (подходит)
  n=1: x = 7pi/6 + 2pi ≈ 9.95 -> не в [0; 2pi]`}
                      </pre>
                    </>
                  ),
                },
                {
                  num: "5",
                  title: "Записываем ответ",
                  body: (
                    <pre className="bg-brand-surface rounded-lg p-4 text-sm font-mono text-brand-dark overflow-x-auto">
                      {`а) x = pi/2 + 2*pi*n;  x = -pi/6 + 2*pi*n;  x = 7pi/6 + 2*pi*n,  n принадлежит Z

б) x = pi/2;  x = 7pi/6;  x = 11pi/6`}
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
                Проверка (подставим x = pi/2):
              </p>
              <p className="text-brand-text-muted text-sm mt-1 font-mono">
                cos(2 · pi/2) + sin(pi/2) = cos(pi) + 1 = -1 + 1 = 0 - верно
              </p>
            </div>
          </div>
        </section>

        {/* Критерии оценивания */}
        <section className="py-14 md:py-16 bg-brand-surface">
          <div
            className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8"
            data-animate
          >
            <h2 className="font-heading font-bold text-2xl md:text-3xl text-brand-dark mb-6">
              ЕГЭ математика 13 задание: баллы и критерии оценивания
            </h2>
            <div className="grid md:grid-cols-3 gap-5 mb-8">
              {[
                {
                  score: "2 балла",
                  color: "bg-green-50 border-green-200",
                  hcolor: "text-green-700",
                  text: "Верное и полное решение с обоснованием каждого шага. Все корни на промежутке найдены и перечислены.",
                },
                {
                  score: "1 балл",
                  color: "bg-yellow-50 border-yellow-200",
                  hcolor: "text-yellow-700",
                  text: "Верная последовательность шагов, но: допущена вычислительная ошибка, пропущен один корень при отборе, или не указано ОДЗ.",
                },
                {
                  score: "0 баллов",
                  color: "bg-red-50 border-red-200",
                  hcolor: "text-red-700",
                  text: "Неверный метод решения. Ответ без обоснования. Грубая ошибка в первых шагах, из-за которой дальнейшее решение бессмысленно.",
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
            <p className="text-brand-text-muted text-sm">
              Как действующий эксперт ЕГЭ по математике, Артём знает изнутри,
              на что обращают внимание при проверке и за что чаще снимают баллы.
              Подробнее о подготовке - на странице{" "}
              <Link
                href="/ege/profil"
                className="text-brand-primary hover:underline font-medium"
              >
                подготовки к профильному ЕГЭ по математике
              </Link>
              .
            </p>
          </div>
        </section>

        {/* Оформление и ошибки */}
        <section className="py-14 md:py-16 bg-white">
          <div
            className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8"
            data-animate
          >
            <h2 className="font-heading font-bold text-2xl md:text-3xl text-brand-dark mb-8">
              Оформление 13 задания ЕГЭ: что проверяет эксперт
            </h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="font-heading font-bold text-lg text-brand-dark mb-4">
                  Обязательные элементы оформления
                </h3>
                <ul className="space-y-3">
                  {[
                    "ОДЗ указана и проверена (обязательно для лог. уравнений)",
                    "Каждый шаг преобразования пронумерован и обоснован",
                    "Замена t = sin(x) с указанием ОДЗ: |t| не более 1",
                    "Общая формула решения содержит n принадлежит Z",
                    "При отборе корней показаны все проверенные значения n",
                    "Ответ записан полным списком значений, не формулой",
                  ].map((item, i) => (
                    <li key={i} className="flex gap-3 text-brand-text-muted text-sm">
                      <svg
                        className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        aria-hidden="true"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="font-heading font-bold text-lg text-brand-dark mb-4">
                  Типичные ошибки, которые снимают балл
                </h3>
                <ul className="space-y-3">
                  {[
                    "Пропущен один из корней при отборе на промежутке",
                    "Не указана ОДЗ в логарифмическом уравнении",
                    "Нет n принадлежит Z в формуле общего решения",
                    "Замена переменной без контроля: |t| не более 1",
                    "В ответ записана формула вместо конкретных значений",
                    "Нет проверки посторонних корней в иррациональном уравнении",
                  ].map((item, i) => (
                    <li key={i} className="flex gap-3 text-brand-text-muted text-sm">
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
              Как готовиться к заданию 13 ЕГЭ по математике
            </h2>
            <div className="grid md:grid-cols-3 gap-5 mb-8">
              {[
                {
                  n: "1",
                  title: "Повторить теорию",
                  text: "Формулы двойного угла, алгоритм решения квадратных тригонометрических уравнений, логарифмические свойства. Без теоретической базы практика не закрепляется.",
                },
                {
                  n: "2",
                  title: "Прорешать прототипы",
                  text: "Открытый банк ФИПИ содержит несколько сотен прототипов задания 13. Начните с тригонометрических - они встречаются чаще всего в реальных вариантах.",
                },
                {
                  n: "3",
                  title: "Отработать оформление",
                  text: "Правильного ответа недостаточно. Эксперт ЕГЭ проверяет каждый шаг. Важно уметь расписывать решение так, чтобы не потерять балл на оформлении.",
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
                href="/ege/temy/trigonometriya"
                className="text-brand-primary hover:underline font-medium"
              >
                тригонометрия в ЕГЭ: формулы и уравнения
              </Link>
              ,{" "}
              <Link
                href="/ege/temy"
                className="text-brand-primary hover:underline font-medium"
              >
                все темы профильного ЕГЭ
              </Link>{" "}
              и{" "}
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
                  <li>
                    Сам сдал профильную математику на 100 баллов
                  </li>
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
              Частые вопросы о задании 13 ЕГЭ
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
              Разобрать задание 13 вместе с экспертом ЕГЭ
            </h2>
            <p className="text-white/80 mb-8 text-lg">
              Артём - действующий эксперт ЕГЭ. Расскажет, как правильно
              оформить решение и не потерять баллы. Пробный урок бесплатен.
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
