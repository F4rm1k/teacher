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
const PAGE_URL = `${SITE_URL}/ege/zadaniya/16`;

// title: 60 символов
// description: 150 символов
export const metadata: Metadata = {
  title: {
    absolute:
      "16 задание ЕГЭ профиль: финансовая математика | Артём Чернов",
  },
  description:
    "Задание 16 ЕГЭ профиль - финансовая математика. Кредиты, вклады, оптимальный выбор. Разбор 3 типов с примером от эксперта ЕГЭ. Пробный урок бесплатен.",
  alternates: {
    canonical: PAGE_URL,
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Задание 16 ЕГЭ профиль: разбор финансовой математики",
    description:
      "Кредиты с аннуитетными платежами, вклады, оптимальный выбор - все типы задания 16 профильного ЕГЭ. Алгоритм таблицы, частичные баллы, типичные ошибки. Действующий эксперт ЕГЭ Артём Чернов.",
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
        alt: "Задание 16 ЕГЭ профильная математика - разбор финансовых задач",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Задание 16 ЕГЭ профиль: разбор финансовой математики",
    description:
      "Кредиты, вклады, оптимальный выбор. Таблица, критерии, типичные ошибки. Действующий эксперт ЕГЭ Артём Чернов.",
    images: [
      {
        url: `${SITE_URL}/opengraph-image`,
        alt: "Задание 16 ЕГЭ профильная математика - разбор финансовых задач",
      },
    ],
  },
  other: {
    "theme-color": siteConfig.brand.colors.primary,
  },
};

const telegramUrl = getTelegramCTAUrl(
  "Здравствуйте! Хочу разобрать задание 16 ЕГЭ по математике и подготовиться к профилю."
);

const howToSchema = {
  "@context": "https://schema.org",
  "@type": "HowTo",
  name: "Как решить задание 16 ЕГЭ по профильной математике - задача на кредит",
  description:
    "Алгоритм решения экономической задачи на кредит с аннуитетными платежами через таблицу изменения долга.",
  totalTime: "PT20M",
  step: [
    {
      "@type": "HowToStep",
      name: "Прочитать условие и выделить параметры",
      text: "Найдите ключевые слова: кредит или вклад, аннуитетные платежи (равные) или дифференцированные (убывающие). Выпишите три параметра: начальная сумма (S), процентная ставка (r), размер платежа или срок. Всё остальное найдёте через таблицу.",
    },
    {
      "@type": "HowToStep",
      name: "Нарисовать таблицу с заголовками",
      text: "Для кредита: столбцы - Год, Долг на начало, Долг с процентами (умножить на 1+r), Платёж, Остаток. Для вклада: Год, Сумма на начало, Начислено проценты, Снято/добавлено, Итог. Таблица показывает эксперту правильную математическую модель - это 1 балл даже без точного ответа.",
    },
    {
      "@type": "HowToStep",
      name: "Заполнять строки по формуле",
      text: "Каждая строка: Остаток(n) = Остаток(n-1) умножить на (1 + r) минус Платёж. Пример: кредит 100 000 руб., ставка 20%, платёж 50 000 руб./год. Год 1: 100 000 x 1.2 - 50 000 = 70 000. Год 2: 70 000 x 1.2 - 50 000 = 34 000. Год 3: 34 000 x 1.2 = 40 800, что меньше 50 000 - кредит погашен на третьем году.",
    },
    {
      "@type": "HowToStep",
      name: "Найти ответ и записать вывод",
      text: "Определите нужный момент: когда остаток стал нулевым или отрицательным (срок кредита), когда сумма достигла цели (вклад), или сравните два варианта (оптимальный выбор). Запишите ответ с единицами: через 3 года, вклад выгоднее на 15 000 руб.",
    },
    {
      "@type": "HowToStep",
      name: "Оформить решение для эксперта",
      text: "Таблица должна быть видна полностью, каждый шаг прокомментирован (1-2 слова: начислено проценты, платёж), математическая модель записана формулой. Ошибка в знаке (плюс вместо минус) превращает 2 балла в 0 - проверяйте.",
    },
  ],
};

const faqSchemaData = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Сколько баллов дают за задание 16 ЕГЭ профильной математики?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "За задание 16 профильного ЕГЭ по математике можно получить 2 балла. Это задание из второй части с развернутым ответом, поэтому возможны частичные баллы: 1 балл дают за правильную математическую модель (корректную таблицу), даже если итоговый ответ неверен. 0 баллов - если подход неверен.",
      },
    },
    {
      "@type": "Question",
      name: "Какие типы задач встречаются в задании 16 ЕГЭ математика профиль?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "В задании 16 профильного ЕГЭ три основных типа: 1) задачи на кредиты (аннуитетные или дифференцированные платежи) - найти срок, сумму или ставку; 2) задачи на вклады - накопительный счёт с регулярными пополнениями или снятиями; 3) задачи на оптимальный выбор - сравнить два финансовых предложения. Все три типа решаются через таблицу.",
      },
    },
    {
      "@type": "Question",
      name: "Почему выполнение задания 16 такое низкое - около 18 процентов?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Финансовая математика почти не разбирается в школьных учебниках, поэтому формат кажется непривычным. Само решение несложное: таблица по простой формуле. Большинство ошибок - путаница в знаках или неверное округление. 15-20 задач по алгоритму - и уровень выполнения существенно вырастает.",
      },
    },
    {
      "@type": "Question",
      name: "Нужно ли задание 16 при цели 70-75 баллов на ЕГЭ?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "При цели 70-75 баллов задание 16 желательно, но не критично: 70+ можно получить без него, стабильно беря задания 1-12 и частично задания второй части. При цели 80+ задание 16 нужно решать хотя бы на 1 балл из 2.",
      },
    },
  ],
};

const faqItems = [
  {
    question: "Сколько баллов дают за задание 16 ЕГЭ профильной математики?",
    answer:
      "2 балла - максимум. Это задание из второй части с развернутым ответом. Частичные баллы возможны: 1 балл получают за правильную математическую модель (корректную таблицу) даже при ошибке в итоговом ответе. 0 баллов - при неверном подходе.",
  },
  {
    question: "Какие типы задач встречаются в задании 16 ЕГЭ профиль?",
    answer:
      "Три основных типа: кредит (аннуитетные или дифференцированные платежи - найти срок, сумму или ставку), вклады (накопительный счёт с регулярными операциями), оптимальный выбор (сравнить два финансовых предложения). Все решаются через таблицу изменения суммы по годам.",
  },
  {
    question: "Почему у задания 16 такое низкое выполнение (около 18%)?",
    answer:
      "Финансовая математика почти не разбирается в школьных учебниках, поэтому формат кажется непривычным. Само решение несложное: таблица по простой формуле. Большинство ошибок - перепутаны знаки или неверное округление. 15-20 задач по алгоритму - и уровень выполнения существенно вырастает.",
  },
  {
    question: "Нужно ли задание 16 при цели 70-75 баллов?",
    answer:
      "При цели 70-75 баллов задание 16 желательно, но не критично. При цели 80+ - нужно брать хотя бы 1 балл из 2. Стратегия: сначала стабилизировать задания 1-12 первой части, потом добавлять задания второй, начиная с задания 13.",
  },
];

const taskTypes = [
  {
    title: "Задачи на кредит",
    badge: "Самый частый тип",
    formula: "Остаток(n) = Остаток(n-1) x (1 + r) - Платёж",
    desc: "В условии задан: размер кредита, процентная ставка, платёж. Нужно найти срок погашения, сумму ежегодного платежа или процентную ставку. Платежи бывают аннуитетными (фиксированными) или дифференцированными (убывающими).",
    hint: "Заполняйте таблицу построчно. Когда остаток стал меньше очередного платежа с процентами - кредит погашается в этом году.",
  },
  {
    title: "Задачи на вклад",
    badge: "Накопительный счёт",
    formula: "Вклад(n) = Вклад(n-1) x (1 + r) + Пополнение (или - Снятие)",
    desc: "В условии: начальная сумма, ставка, регулярное пополнение или снятие. Нужно найти: за сколько лет накопится нужная сумма, или когда вклад исчерпается, или сколько можно снимать ежегодно без потери основного вклада.",
    hint: "Следите за знаком: пополнение прибавляется, снятие вычитается. Ошибка в знаке - потеря балла.",
  },
  {
    title: "Оптимальный выбор",
    badge: "Сравнение условий",
    formula: "Считаем оба варианта, сравниваем итог",
    desc: "В условии: два банка или два кредитных предложения. Нужно сравнить итоговые суммы или переплаты и указать, что выгоднее и насколько (в рублях).",
    hint: "Считайте обе таблицы до одного момента времени. Выгоднее тот вариант, где меньше переплата по кредиту или больше накоплено по вкладу.",
  },
];

const mistakes = [
  {
    wrong: "Умножают платёж на процент, а не долг",
    right:
      "Процент начисляется на остаток долга, а не на размер платежа: Остаток x r, не Платёж x r.",
  },
  {
    wrong: "Путают порядок: сначала платёж, потом начисление процентов",
    right:
      "Проценты начисляются первыми на текущий остаток, затем вычитается платёж: Остаток x (1 + r) - Платёж.",
  },
  {
    wrong: "Не указывают единицы в ответе",
    right:
      "Ответ должен содержать единицы: «через 4 года», «переплата составит 35 000 рублей». Без единиц - потеря балла.",
  },
  {
    wrong: "Не оформляют таблицу, пишут только ответ",
    right:
      "Таблица - это математическая модель задачи. Без неё эксперт не может проверить правильность подхода и не поставит 1 балл за модель.",
  },
];

const criteria = [
  {
    score: "2",
    title: "Полное решение",
    desc: "Правильная математическая модель (таблица), верные вычисления, правильный итоговый ответ с единицами.",
    borderColor: "border-l-green-500",
    badgeBg: "bg-green-100 text-green-800",
  },
  {
    score: "1",
    title: "Верная модель, ошибка в расчёте",
    desc: "Таблица составлена правильно (верные заголовки и первые строки), но допущена арифметическая ошибка или итоговый ответ неверен.",
    borderColor: "border-l-yellow-500",
    badgeBg: "bg-yellow-100 text-yellow-800",
  },
  {
    score: "0",
    title: "Неверный подход",
    desc: "Математическая модель составлена неверно, решения нет, или применён неправильный алгоритм.",
    borderColor: "border-l-red-400",
    badgeBg: "bg-red-100 text-red-800",
  },
];

export default function Task16Page() {
  const teachingYears =
    new Date().getFullYear() - clientData.credentials.tutoring_since_year;

  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Главная", href: "/" },
          { name: "Задания профильного ЕГЭ", href: "/ege/zadaniya" },
          { name: "Задание 16", href: "/ege/zadaniya/16" },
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
                <li className="text-white/80">Задание 16</li>
              </ol>
            </nav>

            <div className="flex flex-wrap gap-3 mb-6">
              {[
                { label: "2 балла", sub: "за задание" },
                { label: "Часть 2", sub: "развернутый ответ" },
                { label: "Повышенный", sub: "уровень" },
                { label: "~18%", sub: "среднее выполнение" },
              ].map((s) => (
                <div
                  key={s.label}
                  className="bg-white/10 rounded-lg px-4 py-2 text-center min-w-[100px]"
                >
                  <div className="font-heading font-bold text-white text-sm">
                    {s.label}
                  </div>
                  <div className="text-white/50 text-xs">{s.sub}</div>
                </div>
              ))}
            </div>

            <h1 className="font-heading font-extrabold text-3xl md:text-4xl text-white mb-5 max-w-3xl">
              Задание 16 ЕГЭ по профильной математике: финансовая математика
            </h1>
            <p className="text-white/80 text-lg leading-relaxed mb-4 max-w-2xl">
              Задание 16 - экономическая задача из второй части профильного ЕГЭ.
              Даёт 2 балла и оценивается частично: верная таблица без правильного
              ответа приносит 1 балл. Среднее выполнение по стране около 18% -
              не потому что задача сложная алгебраически, а потому что финансовую
              математику почти не разбирают в школе. Выучить алгоритм таблицы
              реально за 2-3 занятия.
            </p>
            <p className="text-white/60 text-sm mb-8 max-w-2xl">
              Хотите разбирать финансовые задачи с действующим экспертом ЕГЭ?{" "}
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
              Разобрать задание 16 с экспертом ЕГЭ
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
              Что проверяет задание 16 профильного ЕГЭ
            </h2>
            <p className="text-brand-text-muted text-lg mb-8">
              Задание 16 относится ко второй части профильного ЕГЭ и проверяет
              умение решать практические задачи из области управления личными
              финансами: рассчитывать выплаты по кредиту, оценивать доходность
              вклада, сравнивать условия разных банков. Ответ записывается с
              развернутым решением.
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
                      "Часть 2, задание с развернутым ответом",
                    ],
                    [
                      "Темы",
                      "Кредиты (аннуитетные и дифференцированные платежи), вклады, оптимальный выбор банковских предложений",
                    ],
                    [
                      "Формат ответа",
                      "Полное решение с таблицей, промежуточными вычислениями и выводом",
                    ],
                    [
                      "Максимальный балл",
                      "2 балла (1 балл за верную математическую модель при ошибке в расчёте)",
                    ],
                    ["Уровень сложности", "Повышенный"],
                    [
                      "Среднее выполнение",
                      "около 18% по открытым данным ФИПИ",
                    ],
                    ["Рекомендуемое время", "20-25 минут"],
                    [
                      "Роль в стратегии",
                      "При цели 80+ нужно брать хотя бы 1 балл из 2. При цели до 75 - можно пропустить",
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

        {/* 3 типа задачи */}
        <section className="py-14 md:py-16 bg-brand-surface">
          <div
            className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8"
            data-animate
          >
            <h2 className="font-heading font-bold text-2xl md:text-3xl text-brand-dark mb-3">
              Все типы задания 16 ЕГЭ математика профиль
            </h2>
            <p className="text-brand-text-muted mb-10">
              В задании 16 встречаются три типа финансовых задач. Все три
              решаются одним инструментом - таблицей изменения суммы по годам.
              Разница только в том, что именно вы ищете.
            </p>
            <div className="grid md:grid-cols-3 gap-6">
              {taskTypes.map((item) => (
                <div
                  key={item.title}
                  className="bg-white rounded-xl p-6 border border-brand-border flex flex-col"
                >
                  <div className="mb-3">
                    <span className="inline-block bg-brand-primary/10 text-brand-primary text-xs font-bold px-3 py-1 rounded-full">
                      {item.badge}
                    </span>
                  </div>
                  <h3 className="font-heading font-bold text-lg text-brand-dark mb-2">
                    {item.title}
                  </h3>
                  <div className="bg-brand-surface rounded-lg px-3 py-2 text-xs font-mono text-brand-primary mb-3">
                    {item.formula}
                  </div>
                  <p className="text-brand-text-muted text-sm mb-4 flex-1">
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
        <section className="py-14 md:py-16 bg-white" id="razrabor">
          <div
            className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8"
            data-animate
          >
            <h2 className="font-heading font-bold text-2xl md:text-3xl text-brand-dark mb-3">
              Разбор 16 задания ЕГЭ: алгоритм на примере кредита
            </h2>
            <p className="text-brand-text-muted mb-8">
              Разберём самый частый тип: задача на кредит с аннуитетными
              (одинаковыми) платежами. Алгоритм универсален - он работает для
              всех вариантов задания 16 профиля.
            </p>

            <div className="bg-brand-surface rounded-xl p-6 border border-brand-border mb-8">
              <div className="text-xs font-bold text-brand-text-muted uppercase tracking-wide mb-3">
                Условие задания
              </div>
              <p className="text-brand-dark font-medium mb-2">
                Максим взял кредит{" "}
                <code className="bg-white px-2 py-0.5 rounded border border-brand-border text-brand-primary font-mono">
                  100 000 руб.
                </code>{" "}
                под{" "}
                <code className="bg-white px-2 py-0.5 rounded border border-brand-border text-brand-primary font-mono">
                  20% годовых
                </code>
                . В конце каждого года он погашает{" "}
                <code className="bg-white px-2 py-0.5 rounded border border-brand-border text-brand-primary font-mono">
                  50 000 руб.
                </code>
                . Через сколько лет кредит будет полностью погашен?
              </p>
              <p className="text-brand-text-muted text-sm mt-2">
                Схема начисления: в конце года долг увеличивается на 20%, затем
                вычитается платёж.
              </p>
            </div>

            <div className="space-y-8">
              {[
                {
                  num: "1",
                  title: "Выделяем параметры задачи",
                  body: (
                    <p className="text-brand-text-muted text-sm">
                      Начальный долг:{" "}
                      <code className="bg-brand-surface px-2 py-0.5 rounded text-brand-dark font-mono text-xs">
                        S = 100 000
                      </code>
                      . Ставка:{" "}
                      <code className="bg-brand-surface px-2 py-0.5 rounded text-brand-dark font-mono text-xs">
                        r = 20% = 0.20
                      </code>
                      , значит коэффициент роста{" "}
                      <code className="bg-brand-surface px-2 py-0.5 rounded text-brand-dark font-mono text-xs">
                        1 + r = 1.2
                      </code>
                      . Ежегодный платёж:{" "}
                      <code className="bg-brand-surface px-2 py-0.5 rounded text-brand-dark font-mono text-xs">
                        P = 50 000
                      </code>
                      . Ищем: через сколько лет долг перестанет расти и будет
                      полностью выплачен.
                    </p>
                  ),
                },
                {
                  num: "2",
                  title: "Составляем таблицу",
                  body: (
                    <>
                      <p className="text-brand-text-muted text-sm mb-4">
                        Заголовки столбцов: Год - Долг на начало года - Долг с
                        процентами (x 1.2) - Платёж - Остаток. Заполняем
                        построчно:
                      </p>
                      <div className="overflow-x-auto">
                        <table className="w-full border-collapse text-sm">
                          <thead>
                            <tr className="bg-brand-primary text-white">
                              <th className="p-2 border border-brand-border/30 font-heading font-bold text-center">
                                Год
                              </th>
                              <th className="p-2 border border-brand-border/30 font-heading font-bold text-right">
                                Долг на начало
                              </th>
                              <th className="p-2 border border-brand-border/30 font-heading font-bold text-right">
                                x 1.2
                              </th>
                              <th className="p-2 border border-brand-border/30 font-heading font-bold text-right">
                                Платёж
                              </th>
                              <th className="p-2 border border-brand-border/30 font-heading font-bold text-right">
                                Остаток
                              </th>
                            </tr>
                          </thead>
                          <tbody>
                            {[
                              ["1", "100 000", "120 000", "50 000", "70 000"],
                              ["2", "70 000", "84 000", "50 000", "34 000"],
                              [
                                "3",
                                "34 000",
                                "40 800",
                                "40 800 (< 50 000)",
                                "0",
                              ],
                            ].map((row, i) => (
                              <tr
                                key={i}
                                className={`${i === 2 ? "bg-green-50 font-medium" : i % 2 === 0 ? "bg-white" : "bg-brand-surface"}`}
                              >
                                {row.map((cell, j) => (
                                  <td
                                    key={j}
                                    className={`p-2 border border-brand-border text-brand-dark font-mono text-sm ${j === 0 ? "text-center" : "text-right"} ${i === 2 ? "text-green-800" : ""}`}
                                  >
                                    {cell}
                                  </td>
                                ))}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </>
                  ),
                },
                {
                  num: "3",
                  title: "Интерпретируем результат",
                  body: (
                    <p className="text-brand-text-muted text-sm">
                      На третьем году долг с процентами составил 40 800 руб.,
                      что{" "}
                      <strong className="text-brand-dark">
                        меньше планового платежа 50 000 руб.
                      </strong>{" "}
                      Это значит, что кредит погашается в третьем году -
                      Максим заплатит 40 800 руб. вместо полного платежа.
                    </p>
                  ),
                },
                {
                  num: "4",
                  title: "Записываем ответ",
                  body: (
                    <div className="bg-brand-dark rounded-xl p-4">
                      <p className="text-white/60 text-xs mb-2">
                        Формулировка ответа для бланка:
                      </p>
                      <pre className="text-white text-sm font-mono whitespace-pre-wrap">
                        {`Кредит будет полностью погашен через 3 года.
На третий год итоговая сумма долга составит
34 000 x 1,2 = 40 800 руб.,
что меньше размера платежа.
Ответ: 3 года.`}
                      </pre>
                    </div>
                  ),
                },
              ].map((step) => (
                <div key={step.num} className="flex gap-5">
                  <div className="flex-shrink-0 w-10 h-10 bg-brand-primary rounded-xl flex items-center justify-center">
                    <span className="font-heading font-bold text-white text-lg">
                      {step.num}
                    </span>
                  </div>
                  <div className="flex-1 pt-1">
                    <h3 className="font-heading font-bold text-brand-dark mb-3 text-lg">
                      {step.title}
                    </h3>
                    {step.body}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Критерии оценки */}
        <section className="py-14 md:py-16 bg-brand-surface">
          <div
            className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8"
            data-animate
          >
            <h2 className="font-heading font-bold text-2xl md:text-3xl text-brand-dark mb-3">
              Критерии оценки задания 16 ЕГЭ математика профиль
            </h2>
            <p className="text-brand-text-muted mb-8">
              Задание 16 - из второй части, поэтому оценивается по критериям.
              Частичный балл за верную модель - это реальная возможность забрать
              1 первичный балл даже без правильного ответа.
            </p>
            <div className="grid md:grid-cols-3 gap-6">
              {criteria.map((c) => (
                <div
                  key={c.score}
                  className={`bg-white rounded-xl p-6 border-l-4 border border-brand-border ${c.borderColor}`}
                >
                  <div className="flex items-center gap-3 mb-4">
                    <span
                      className={`inline-flex items-center justify-center w-10 h-10 rounded-full font-heading font-bold text-lg ${c.badgeBg}`}
                    >
                      {c.score}
                    </span>
                    <span className="font-heading font-bold text-brand-dark text-sm">
                      {c.title}
                    </span>
                  </div>
                  <p className="text-brand-text-muted text-sm">{c.desc}</p>
                </div>
              ))}
            </div>
            <div className="mt-6 bg-brand-primary/5 border border-brand-primary/20 rounded-xl p-5">
              <p className="text-brand-dark font-medium text-sm">
                Вывод для стратегии: если видите, что в конце не сходится -
                не бросайте задание. Покажите таблицу с верным алгоритмом и
                первыми строками - это уже 1 балл. Эксперт ЕГЭ оценивает
                математическую модель, а не только итоговую цифру.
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
            <h2 className="font-heading font-bold text-2xl md:text-3xl text-brand-dark mb-3">
              Типичные ошибки в задании 16 - на что обращает внимание эксперт
            </h2>
            <p className="text-brand-text-muted mb-8">
              Четыре ошибки, которые встречаются в большинстве неверных решений.
              Зная их заранее, вы сохраните оба балла.
            </p>
            <div className="space-y-4">
              {mistakes.map((m, i) => (
                <div
                  key={i}
                  className="bg-brand-surface rounded-xl p-5 border border-brand-border"
                >
                  <div className="flex gap-4">
                    <div className="flex-shrink-0">
                      <div className="w-8 h-8 rounded-full bg-red-100 flex items-center justify-center">
                        <svg
                          className="w-4 h-4 text-red-500"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M6 18L18 6M6 6l12 12"
                          />
                        </svg>
                      </div>
                    </div>
                    <div className="flex-1">
                      <p className="text-brand-text-muted text-sm mb-2">
                        <span className="font-medium text-red-600">
                          Ошибка:
                        </span>{" "}
                        {m.wrong}
                      </p>
                      <div className="flex gap-2">
                        <div className="flex-shrink-0">
                          <div className="w-5 h-5 rounded-full bg-green-100 flex items-center justify-center mt-0.5">
                            <svg
                              className="w-3 h-3 text-green-600"
                              fill="none"
                              viewBox="0 0 24 24"
                              stroke="currentColor"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M5 13l4 4L19 7"
                              />
                            </svg>
                          </div>
                        </div>
                        <p className="text-brand-dark text-sm">
                          <span className="font-medium text-green-700">
                            Как правильно:
                          </span>{" "}
                          {m.right}
                        </p>
                      </div>
                    </div>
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
              Как готовиться к заданию 16 ЕГЭ математика профиль
            </h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="font-heading font-bold text-lg text-brand-dark mb-4">
                  Что нужно знать
                </h3>
                <ul className="space-y-3">
                  {[
                    "Смысл понятий: кредит, вклад, процентная ставка, аннуитет, дифференцированный платёж.",
                    "Базовая формула роста: сумма x (1 + r) - как начисляются проценты за период.",
                    "Разница между аннуитетным платежом (фиксированным) и дифференцированным (уменьшающимся).",
                    "Как читать условие задачи: что дано, что ищем, в каком порядке происходят события.",
                    "Правила оформления второй части: таблица с подписанными столбцами, вывод с единицами.",
                  ].map((item, i) => (
                    <li key={i} className="flex gap-3">
                      <span className="flex-shrink-0 w-6 h-6 rounded-full bg-brand-primary/10 flex items-center justify-center mt-0.5">
                        <span className="text-brand-primary font-bold text-xs">
                          {i + 1}
                        </span>
                      </span>
                      <p className="text-brand-text-muted text-sm">{item}</p>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="font-heading font-bold text-lg text-brand-dark mb-4">
                  Как практиковаться
                </h3>
                <ul className="space-y-3">
                  {[
                    "Начните с простых задач на кредит: сумма кредита, ставка и платёж даны, найдите срок. 5-7 таких задач дают понимание метода.",
                    "Добавьте задачи на вклады: те же столбцы в таблице, только знак у операции меняется.",
                    "Разберите 3-4 задачи на оптимальный выбор: считать оба варианта и сравнивать итог.",
                    "Практикуйтесь оформлять таблицу аккуратно: заголовки, промежуточные значения, вывод.",
                    "Решите 15-20 задач из открытого банка ФИПИ - там встречаются все варианты формулировок.",
                  ].map((item, i) => (
                    <li key={i} className="flex gap-3">
                      <span className="flex-shrink-0 w-6 h-6 rounded-full bg-brand-accent/10 flex items-center justify-center mt-0.5">
                        <span className="text-brand-accent font-bold text-xs">
                          {i + 1}
                        </span>
                      </span>
                      <p className="text-brand-text-muted text-sm">{item}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-10 bg-white rounded-xl p-6 border border-brand-border">
              <h3 className="font-heading font-bold text-lg text-brand-dark mb-3">
                Связанные разделы сайта
              </h3>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/ege/zadaniya/13"
                  className="inline-block bg-brand-surface border border-brand-border rounded-lg px-4 py-2 text-sm text-brand-primary hover:bg-brand-primary hover:text-white transition-colors font-medium"
                >
                  Задание 13 - уравнения
                </Link>
                <Link
                  href="/ege/zadaniya/11"
                  className="inline-block bg-brand-surface border border-brand-border rounded-lg px-4 py-2 text-sm text-brand-primary hover:bg-brand-primary hover:text-white transition-colors font-medium"
                >
                  Задание 11 - графики функций
                </Link>
                <Link
                  href="/ege/zadaniya"
                  className="inline-block bg-brand-surface border border-brand-border rounded-lg px-4 py-2 text-sm text-brand-primary hover:bg-brand-primary hover:text-white transition-colors font-medium"
                >
                  Все 19 заданий профильного ЕГЭ
                </Link>
                <Link
                  href="/ege/profil"
                  className="inline-block bg-brand-surface border border-brand-border rounded-lg px-4 py-2 text-sm text-brand-primary hover:bg-brand-primary hover:text-white transition-colors font-medium"
                >
                  Подготовка к профильному ЕГЭ
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-14 md:py-16 bg-white" id="faq">
          <div
            className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8"
            data-animate
          >
            <h2 className="font-heading font-bold text-2xl md:text-3xl text-brand-dark text-center mb-10">
              Частые вопросы о задании 16 ЕГЭ
            </h2>
            <FAQAccordion items={faqItems} bgWhite={false} />
          </div>
        </section>

        {/* О репетиторе + CTA */}
        <section className="py-14 md:py-16 bg-brand-dark">
          <div
            className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8"
            data-animate
          >
            <div className="grid md:grid-cols-2 gap-10 items-center">
              <div>
                <p className="text-brand-accent text-sm font-bold uppercase tracking-wide mb-3">
                  Действующий эксперт ЕГЭ
                </p>
                <h2 className="font-heading font-bold text-2xl md:text-3xl text-white mb-5">
                  Разберём задание 16 так, чтобы вы брали оба балла стабильно
                </h2>
                <p className="text-white/70 mb-4">
                  {clientData.brand.person_name_short} - действующий эксперт ЕГЭ
                  по математике. Сам сдал профильный ЕГЭ на 100 и 98 баллов.
                  Преподаёт {teachingYears} лет. Знает, как оформить задание 16,
                  чтобы эксперт засчитал максимум.
                </p>
                <div className="grid grid-cols-2 gap-4 mb-6">
                  {[
                    {
                      num: `${clientData.results.average_score_last_season}`,
                      label: "средний балл учеников ЕГЭ-2026",
                    },
                    {
                      num: `${clientData.results.ege_100_count}`,
                      label: "стобалльника в сезоне 2026",
                    },
                    {
                      num: `${clientData.results.ege_80_plus_count}`,
                      label: "учеников набрали 80+ баллов",
                    },
                    {
                      num: `${clientData.results.students_total_career}`,
                      label: "учеников за всё время",
                    },
                  ].map((s) => (
                    <div key={s.label} className="bg-white/5 rounded-xl p-4">
                      <div className="font-heading font-bold text-2xl text-brand-accent">
                        {s.num}
                      </div>
                      <div className="text-white/60 text-xs mt-1">{s.label}</div>
                    </div>
                  ))}
                </div>
                <a
                  href={telegramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block bg-brand-accent text-white font-heading font-bold px-8 py-4 rounded-xl hover:bg-brand-accent-dark transition-colors text-lg"
                >
                  Записаться на пробный урок
                </a>
                <p className="text-white/40 text-xs mt-3">
                  Пробный урок бесплатен. Онлайн, в удобное время.
                </p>
              </div>
              <div className="flex justify-center">
                <div className="relative">
                  <Image
                    src="/images/client/artem-portrait-1.webp"
                    alt="Артём Чернов, репетитор по математике и действующий эксперт ЕГЭ"
                    width={340}
                    height={400}
                    className="rounded-2xl object-cover"
                    priority={false}
                    sizes="(max-width: 768px) 280px, 340px"
                  />
                  <div className="absolute -bottom-4 -left-4 bg-brand-accent rounded-xl px-4 py-3 shadow-lg">
                    <p className="text-white font-heading font-bold text-sm">
                      Эксперт ЕГЭ
                    </p>
                    <p className="text-white/80 text-xs">
                      проверяет работы выпускников
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Нижний CTA */}
        <section className="py-12 bg-brand-surface">
          <div
            className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
            data-animate
          >
            <h2 className="font-heading font-bold text-xl md:text-2xl text-brand-dark mb-4">
              Нужен разбор конкретного варианта задания 16?
            </h2>
            <p className="text-brand-text-muted mb-6">
              На пробном уроке Артём разберёт ваши задачи из задания 16 и
              покажет, как оформлять таблицу так, чтобы эксперт поставил
              максимальный балл. Занятие онлайн, бесплатно.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a
                href={telegramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-brand-primary text-white font-heading font-bold px-8 py-4 rounded-xl hover:bg-brand-primary-dark transition-colors"
              >
                Написать в Telegram
              </a>
              <Link
                href="/probnyj-urok"
                className="inline-block bg-white border-2 border-brand-primary text-brand-primary font-heading font-bold px-8 py-4 rounded-xl hover:bg-brand-primary hover:text-white transition-colors"
              >
                Узнать про пробный урок
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
