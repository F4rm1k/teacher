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
const PAGE_URL = `${SITE_URL}/ege/temy/logarifmy`;
const TELEGRAM_MSG =
  "Здравствуйте, хочу разобрать логарифмы и задания 7 и 13 ЕГЭ";

// title: 66 символов [50-70], description: 144 символа [140-160]
export const metadata: Metadata = {
  title: {
    absolute:
      "Логарифмы в ЕГЭ по математике: свойства и уравнения | Артём Чернов",
  },
  description:
    "Логарифмы в профильном ЕГЭ: 8 свойств, методы решения уравнений и неравенств, разбор задания 7 и 13. Без пропуска ОДЗ. Эксперт ЕГЭ Артём Чернов.",
  alternates: { canonical: PAGE_URL },
  robots: { index: true, follow: true },
  openGraph: {
    title:
      "Логарифмы в ЕГЭ: 8 свойств, уравнения и неравенства для профиля",
    description:
      "Все нужные свойства логарифмов, три метода решения уравнений и правило неравенств с разбором задания 13. Как не потерять баллы на ОДЗ. Эксперт ЕГЭ Артём Чернов.",
    url: PAGE_URL,
    siteName: "Артём Чернов - репетитор по математике",
    locale: "ru_RU",
    type: "article",
    images: [
      {
        url: `${SITE_URL}/opengraph-image`,
        width: 1200,
        height: 630,
        alt: "Логарифмы в ЕГЭ по профильной математике: свойства и уравнения",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Логарифмы в ЕГЭ: 8 свойств, уравнения и неравенства для профиля",
    description:
      "Логарифмы в профильном ЕГЭ: 8 свойств, методы решения уравнений и неравенств, разбор задания 7 и 13. Без пропуска ОДЗ. Эксперт ЕГЭ Артём Чернов.",
    images: [
      {
        url: `${SITE_URL}/opengraph-image`,
        alt: "Логарифмы в ЕГЭ по профильной математике: свойства и уравнения",
      },
    ],
  },
  other: {
    "theme-color": siteConfig.brand.colors.primary,
  },
};

const faqItems = [
  {
    question: "Что такое логарифм и как понять его определение?",
    answer:
      "Логарифм - это степень, в которую нужно возвести основание a, чтобы получить число b. Запись log_a(b) = c означает: a^c = b. Например, log_2(8) = 3, потому что 2^3 = 8. Область допустимых значений (ОДЗ): a > 0, a не равно 1, b > 0. Если хотя бы одно из этих условий не выполнено, выражение с логарифмом не определено.",
  },
  {
    question: "В каких заданиях профильного ЕГЭ встречаются логарифмы?",
    answer:
      "Логарифмы встречаются в трёх заданиях профильного ЕГЭ. Задание 7: вычислить или упростить логарифмическое выражение (1 балл, Часть 1). Задание 13: решить логарифмическое уравнение с обязательной проверкой ОДЗ (2 балла). Задание 15: логарифмические неравенства через метод рационализации и метод интервалов (до 3 баллов). В базовом ЕГЭ логарифмы встречаются в задании 16.",
  },
  {
    question: "Почему нельзя пропускать ОДЗ в логарифмических уравнениях?",
    answer:
      "Потому что логарифм определён только при строго положительном подлогарифмическом выражении. После алгебраических преобразований могут появляться посторонние корни, нарушающие ОДЗ. Например, в уравнении log_3(x) + log_3(x - 2) = 1 алгебраически получаем x = 3 и x = -1, но x = -1 не входит в ОДЗ (x > 2). По критериям ЕГЭ пропуск проверки ОДЗ ведёт к потере баллов.",
  },
  {
    question: "Как сложить логарифмы с разными основаниями?",
    answer:
      "Напрямую нельзя: формулы для суммы логарифмов с разными основаниями не существует. Нужно привести оба логарифма к одному основанию через формулу перехода: log_a(b) = log_c(b) / log_c(a), где c - любое удобное основание (обычно 2, 3 или 10). После приведения применяют стандартные свойства. На ЕГЭ в задании 7 чаще всего основания связаны (одно является степенью другого), что упрощает вычисления.",
  },
];

export default function LogarifmyPage() {
  const teachingYears =
    new Date().getFullYear() - clientData.credentials.tutoring_since_year;

  const learningResourceSchema = {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    name: "Логарифмы в ЕГЭ по профильной математике: свойства, уравнения, неравенства",
    description:
      "Разбор темы логарифмов для профильного ЕГЭ: 8 свойств, три метода решения уравнений, правило неравенств, разбор задания 13 с проверкой ОДЗ.",
    url: PAGE_URL,
    inLanguage: "ru",
    educationalLevel: "HighSchool",
    teaches:
      "Свойства логарифмов, решение логарифмических уравнений и неравенств, проверка ОДЗ для ЕГЭ",
    author: {
      "@type": "Person",
      name: "Чернов Артём Сергеевич",
      url: `${SITE_URL}/o-repetitore`,
    },
  };

  const howToSchema = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: "Как решать логарифмические уравнения на ЕГЭ",
    description:
      "Алгоритм решения логарифмических уравнений в задании 13 профильного ЕГЭ с обязательной проверкой ОДЗ",
    step: [
      {
        "@type": "HowToStep",
        name: "Найти ОДЗ",
        text: "Запишите условия, при которых все логарифмические выражения определены: каждое подлогарифмическое выражение должно быть строго больше нуля.",
        position: 1,
      },
      {
        "@type": "HowToStep",
        name: "Применить метод",
        text: "Выберите метод: потенцирование (оба логарифма одного основания), замена переменной (несколько степеней одного логарифма) или сведение к одному основанию (основания связаны).",
        position: 2,
      },
      {
        "@type": "HowToStep",
        name: "Решить полученное уравнение",
        text: "После применения метода получается алгебраическое уравнение. Решите его стандартными методами.",
        position: 3,
      },
      {
        "@type": "HowToStep",
        name: "Проверить корни по ОДЗ",
        text: "Подставьте каждый найденный корень в условие ОДЗ. Корни, нарушающие ОДЗ, отбрасываются.",
        position: 4,
      },
    ],
  };

  const logProperties = [
    {
      name: "Произведение",
      formula: "log_a(m * n) = log_a(m) + log_a(n)",
      note: "Логарифм произведения - сумма логарифмов",
    },
    {
      name: "Частное",
      formula: "log_a(m / n) = log_a(m) - log_a(n)",
      note: "Логарифм дроби - разность логарифмов",
    },
    {
      name: "Степень",
      formula: "log_a(m^n) = n * log_a(m)",
      note: "Показатель степени выносится перед логарифмом",
    },
    {
      name: "Степень основания",
      formula: "log_(a^n)(m) = (1/n) * log_a(m)",
      note: "Показатель степени основания уходит в знаменатель",
    },
    {
      name: "Основное тождество",
      formula: "a^(log_a(m)) = m",
      note: "Основание в степени логарифма равно аргументу",
    },
    {
      name: "Смена основания",
      formula: "log_a(b) = log_c(b) / log_c(a)",
      note: "Переход к удобному основанию c",
    },
    {
      name: "Логарифм единицы",
      formula: "log_a(1) = 0",
      note: "Логарифм 1 по любому основанию равен нулю",
    },
    {
      name: "Логарифм основания",
      formula: "log_a(a) = 1",
      note: "Логарифм основания по себе равен единице",
    },
  ];

  const taskCards = [
    {
      task: "Задание 7",
      level: "профиль",
      badge: "1 балл",
      badgeBg: "bg-brand-primary/10 text-brand-primary",
      text: "Вычислить значение или упростить логарифмическое выражение. Обычно требует одновременного применения 2-3 свойств: смены основания, свойства степени и основного тождества. Задание из Части 1, развёрнутое решение не требуется.",
    },
    {
      task: "Задание 13",
      level: "профиль",
      badge: "2 балла",
      badgeBg: "bg-brand-primary/10 text-brand-primary",
      text: "Решить логарифмическое уравнение. Обязательна запись ОДЗ и проверка каждого найденного корня. Без проверки ОДЗ балл снижается. Задание из Части 2, требует полного оформления.",
    },
    {
      task: "Задание 15",
      level: "профиль",
      badge: "до 3 баллов",
      badgeBg: "bg-brand-accent/15 text-brand-accent",
      text: "Логарифмические неравенства решаются методом рационализации (замена на рациональное неравенство), затем методом интервалов. Задание оценивается по частичным критериям.",
    },
    {
      task: "Задание 16",
      level: "база",
      badge: "1 балл",
      badgeBg: "bg-gray-100 text-gray-600",
      text: "В базовом ЕГЭ логарифмы встречаются в вычислительных заданиях. Требуется знание основных свойств и умение работать с десятичными (lg) и натуральными (ln) логарифмами.",
    },
  ];

  const commonErrors = [
    {
      title: "Пропущена проверка ОДЗ",
      badge: "потеря баллов",
      badgeBg: "bg-red-100 text-red-700",
      text: "Самая частая ошибка в задании 13. После нахождения корней не проверяют ОДЗ и записывают все корни в ответ, включая те, что делают подлогарифмическое выражение отрицательным или нулевым. По критериям ЕГЭ это влечёт снижение итогового балла.",
    },
    {
      title: "Свойство произведения применяют к сумме",
      badge: "неверный ответ",
      badgeBg: "bg-red-100 text-red-700",
      text: "log_a(m + n) не равно log_a(m) + log_a(n). Свойство произведения работает только для умножения: log_a(m * n) = log_a(m) + log_a(n). Применение свойства к сумме под знаком логарифма - грубая ошибка, полностью меняющая ответ.",
    },
    {
      title: "Перепутали числитель и знаменатель при смене основания",
      badge: "неверный ответ",
      badgeBg: "bg-red-100 text-red-700",
      text: "Формула: log_a(b) = log_c(b) / log_c(a). Часто путают: пишут log_c(a) / log_c(b) вместо log_c(b) / log_c(a). Запоминайте: в числителе - что ищем (аргумент), в знаменателе - из чего ищем (основание).",
    },
    {
      title: "Не сменили знак неравенства при основании меньше 1",
      badge: "потеря балла",
      badgeBg: "bg-orange-100 text-orange-700",
      text: "Логарифм при a > 1 монотонно возрастает: знак неравенства сохраняется. При 0 < a < 1 логарифм убывает: знак неравенства меняется на противоположный. Забыть сменить знак при a = 1/2 или a = 1/3 - типичная ошибка в задании 15.",
    },
  ];

  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Главная", href: "/" },
          { name: "ЕГЭ профиль", href: "/ege/profil" },
          { name: "Темы ЕГЭ по математике", href: "/ege/temy" },
          { name: "Логарифмы", href: "/ege/temy/logarifmy" },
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
                <li className="text-white/80">Логарифмы</li>
              </ol>
            </nav>

            <div className="inline-flex items-center gap-2 bg-white/10 rounded-full px-3 py-1 text-xs text-white/70 mb-4">
              <span>Задания 7 и 13 профильного ЕГЭ</span>
              <span aria-hidden="true">-</span>
              <span>до 3 баллов</span>
            </div>

            <h1 className="font-heading font-bold text-3xl sm:text-4xl lg:text-5xl leading-tight mb-6 max-w-3xl">
              Логарифмы в ЕГЭ по математике: свойства, уравнения, неравенства
            </h1>
            <p className="text-white/80 text-lg leading-relaxed max-w-3xl mb-8">
              Логарифмы появляются в трёх заданиях профильного ЕГЭ: задание 7
              (вычислить выражение, 1 балл), задание 13 (уравнение с проверкой
              ОДЗ, 2 балла) и задание 15 (неравенство через метод рационализации,
              до 3 баллов). В базовом ЕГЭ логарифмы входят в задание 16.
              Разбираем 8 свойств, три метода решения уравнений и правило
              работы с неравенствами.
            </p>

            <div className="flex flex-wrap gap-6 mb-10">
              {[
                { value: "8", label: "свойств логарифмов для ЕГЭ" },
                { value: "3", label: "метода решения уравнений" },
                { value: "до 6", label: "баллов за логарифмы в профиле" },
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
              aria-label={`Разобрать логарифмы с репетитором в Telegram @${TELEGRAM_USERNAME}`}
              className="inline-flex items-center justify-center gap-2 font-body font-medium rounded-lg transition-colors px-7 py-3.5 text-base bg-brand-accent text-white hover:bg-brand-accent-dark focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-brand-dark"
            >
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.894 8.221-1.97 9.28c-.145.658-.537.818-1.084.508l-3-2.21-1.447 1.394c-.16.16-.295.295-.605.295l.213-3.053 5.56-5.023c.242-.213-.054-.333-.373-.12L7.16 13.67l-2.965-.924c-.645-.204-.657-.645.136-.953l11.57-4.461c.537-.194 1.006.131.993.889z" />
              </svg>
              Разобрать на пробном уроке
            </a>
          </div>
        </section>

        {/* Section 1: Определение */}
        <section className="py-14 sm:py-16 bg-brand-surface">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8" data-animate>
            <h2 className="font-heading font-bold text-2xl sm:text-3xl text-brand-dark mb-4">
              Что такое логарифм: определение и область допустимых значений
            </h2>
            <p className="text-brand-text-muted text-base leading-relaxed mb-6 max-w-3xl">
              Логарифм числа b по основанию a - это показатель степени, в
              которую нужно возвести a, чтобы получить b. Запись log_a(b) = c
              означает: a^c = b. Именно из этого определения вытекает
              область допустимых значений и все основные свойства.
            </p>

            <div className="rounded-2xl border border-brand-border bg-white p-6 mb-6">
              <p className="font-heading font-bold text-brand-dark text-base mb-4">
                Пример: log_2(8) = 3, потому что 2^3 = 8
              </p>
              <div className="grid sm:grid-cols-3 gap-4">
                {[
                  {
                    label: "Основание",
                    value: "a = 2",
                    rule: "a > 0, a не равно 1",
                    border: "border-brand-primary/20 bg-brand-primary/5",
                  },
                  {
                    label: "Аргумент",
                    value: "b = 8",
                    rule: "b > 0 (строго)",
                    border: "border-brand-accent/20 bg-brand-accent/5",
                  },
                  {
                    label: "Значение",
                    value: "c = 3",
                    rule: "любое вещественное",
                    border: "border-gray-200 bg-gray-50",
                  },
                ].map((item) => (
                  <div key={item.label} className={`rounded-xl border p-4 ${item.border}`}>
                    <p className="font-heading font-bold text-brand-dark text-sm mb-1">{item.label}</p>
                    <p className="font-mono text-brand-dark text-lg font-bold mb-1">{item.value}</p>
                    <p className="text-brand-text-muted text-xs">{item.rule}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              {[
                {
                  title: "Основное логарифмическое тождество",
                  formula: "a^(log_a(b)) = b",
                  note: "Применяется в задании 7 для быстрого вычисления: 2^(log_2(5)) = 5, 10^(lg 7) = 7.",
                  accent: "border-brand-primary/30 bg-brand-primary/5",
                },
                {
                  title: "Специальные обозначения",
                  formula: "lg(b) = log_10(b)    ln(b) = log_e(b)",
                  note: "lg - десятичный логарифм (основание 10), ln - натуральный (основание e ≈ 2,718). Оба встречаются в задании 7.",
                  accent: "border-brand-accent/30 bg-brand-accent/5",
                },
              ].map((item) => (
                <div key={item.title} className={`rounded-2xl border p-5 ${item.accent}`}>
                  <p className="font-heading font-bold text-brand-dark text-sm mb-1">{item.title}</p>
                  <p className="font-mono text-brand-dark text-base font-medium mb-2">{item.formula}</p>
                  <p className="text-brand-text-muted text-sm leading-relaxed">{item.note}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Section 2: Свойства */}
        <section className="py-14 sm:py-16 bg-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8" data-animate>
            <h2 className="font-heading font-bold text-2xl sm:text-3xl text-brand-dark mb-4">
              8 свойств логарифмов для ЕГЭ: таблица
            </h2>
            <p className="text-brand-text-muted text-base leading-relaxed mb-8 max-w-3xl">
              Задание 7 требует применения 2-3 свойств одновременно. Задание 13
              использует свойства для преобразования уравнения к стандартной
              форме. Задание 15 опирается на них при применении метода
              рационализации. Все 8 свойств нужны для уверенной работы на
              профильном ЕГЭ.
            </p>

            <div className="grid sm:grid-cols-2 gap-3 mb-6">
              {logProperties.map((prop, idx) => (
                <div
                  key={prop.name}
                  className="rounded-2xl border border-brand-border bg-brand-surface p-4"
                >
                  <div className="flex items-center gap-2 mb-2">
                    <span className="font-heading font-bold text-xs bg-brand-primary/10 text-brand-primary rounded px-1.5 py-0.5">
                      {idx + 1}
                    </span>
                    <p className="font-heading font-bold text-brand-dark text-sm">{prop.name}</p>
                  </div>
                  <p className="font-mono text-brand-dark text-sm font-medium mb-1.5 break-words">{prop.formula}</p>
                  <p className="text-brand-text-muted text-xs leading-relaxed">{prop.note}</p>
                </div>
              ))}
            </div>

            <div className="rounded-2xl border border-brand-accent/30 bg-brand-accent/5 p-5">
              <p className="text-brand-text-muted text-sm leading-relaxed">
                Все формулы в удобном формате для повторения перед экзаменом
                собраны в{" "}
                <Link
                  href="/materialy"
                  className="text-brand-primary hover:text-brand-primary-hover font-medium transition-colors"
                >
                  шпаргалках для ЕГЭ по математике
                </Link>
                .
              </p>
            </div>
          </div>
        </section>

        {/* Section 3: В каких заданиях */}
        <section className="py-14 sm:py-16 bg-brand-surface">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8" data-animate>
            <h2 className="font-heading font-bold text-2xl sm:text-3xl text-brand-dark mb-4">
              Логарифмы в заданиях ЕГЭ: профиль и база
            </h2>
            <p className="text-brand-text-muted text-base leading-relaxed mb-8 max-w-3xl">
              В профильном ЕГЭ логарифмы охватывают три задания с суммарным
              весом до 6 баллов. Это делает тему одной из ключевых для
              подготовки: без неё сложно преодолеть порог 75-80 баллов.
            </p>

            <div className="space-y-4 mb-6">
              {taskCards.map((card) => (
                <div
                  key={card.task}
                  className="rounded-2xl border border-brand-border bg-white p-5 flex gap-4"
                >
                  <div className="shrink-0 min-w-[90px]">
                    <span className={`font-heading font-bold text-sm rounded-lg px-2 py-1 ${card.badgeBg}`}>
                      {card.task}
                    </span>
                    <p className="text-xs mt-2 text-gray-400">{card.level}</p>
                    <p className="text-xs mt-1 font-bold text-brand-primary">{card.badge}</p>
                  </div>
                  <p className="text-brand-text-muted text-sm leading-relaxed">{card.text}</p>
                </div>
              ))}
            </div>

            <div className="rounded-2xl border border-brand-primary/20 bg-white p-5">
              <p className="text-brand-text-muted text-sm leading-relaxed">
                Подробный разбор задания 13 с типовыми примерами из реального
                ЕГЭ - в отдельном материале:{" "}
                <Link
                  href="/ege/zadaniya/13"
                  className="text-brand-primary hover:text-brand-primary-hover font-medium transition-colors"
                >
                  Задание 13 профильного ЕГЭ
                </Link>
                .
              </p>
            </div>
          </div>
        </section>

        {/* Section 4: Методы решения уравнений */}
        <section className="py-14 sm:py-16 bg-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8" data-animate>
            <h2 className="font-heading font-bold text-2xl sm:text-3xl text-brand-dark mb-4">
              Три метода решения логарифмических уравнений
            </h2>
            <p className="text-brand-text-muted text-base leading-relaxed mb-8 max-w-3xl">
              Выбор метода зависит от структуры уравнения. В задании 13
              встречаются все три типа, поэтому важно уметь распознавать,
              какой метод применять в конкретной задаче.
            </p>

            <div className="space-y-4 mb-8">
              {[
                {
                  num: "01",
                  title: "Потенцирование",
                  when: "Оба логарифма имеют одинаковое основание",
                  formula: "log_a(f(x)) = log_a(g(x))  =>  f(x) = g(x)",
                  note: "После приравнивания аргументов обязательна проверка: f(x) > 0 и g(x) > 0. Это и есть ОДЗ. Метод прямой и быстрый, но пропуск ОДЗ ведёт к потере баллов.",
                },
                {
                  num: "02",
                  title: "Замена переменной",
                  when: "В уравнении несколько степеней одного логарифма",
                  formula: "t = log_a(x)  =>  решаем по t  =>  x = a^t",
                  note: "После обратной замены обязательна проверка ОДЗ: x > 0. Типичная форма: (log_2(x))^2 - 3*log_2(x) + 2 = 0 - квадратное по t = log_2(x).",
                },
                {
                  num: "03",
                  title: "Сведение к одному основанию",
                  when: "Основания логарифмов связаны (одно - степень другого)",
                  formula: "log_4(x) = log_2(x) / log_2(4) = log_2(x) / 2",
                  note: "Используется формула перехода: log_a(b) = log_c(b) / log_c(a). После сведения применяем потенцирование или замену переменной.",
                },
              ].map((method) => (
                <div key={method.num} className="rounded-2xl border border-brand-border bg-brand-surface p-5">
                  <div className="flex items-start gap-4">
                    <span className="font-heading font-bold text-2xl text-brand-primary/20 shrink-0 leading-none mt-0.5">
                      {method.num}
                    </span>
                    <div className="min-w-0">
                      <p className="font-heading font-bold text-brand-dark text-base mb-1">{method.title}</p>
                      <p className="text-brand-text-muted text-xs mb-3">Когда: {method.when}</p>
                      <p className="font-mono text-brand-dark text-sm font-medium mb-2 break-words">{method.formula}</p>
                      <p className="text-brand-text-muted text-sm leading-relaxed">{method.note}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Разбор примера */}
            <div className="rounded-2xl border border-brand-border bg-white p-6">
              <p className="font-heading font-bold text-brand-dark mb-1">
                Разбор задания 13: метод потенцирования
              </p>
              <p className="text-brand-text-muted text-sm mb-6">
                Решить уравнение:{" "}
                <span className="font-mono text-brand-dark font-medium text-base">
                  log_3(x) + log_3(x - 2) = 1
                </span>
              </p>

              <div className="space-y-5">
                {[
                  {
                    step: "Шаг 1. ОДЗ",
                    content: "x > 0  AND  x - 2 > 0\n=> x > 2",
                    note: "ОДЗ записываем до преобразований. Оба подлогарифмических выражения должны быть строго больше нуля.",
                  },
                  {
                    step: "Шаг 2. Преобразование",
                    content: "log_3(x * (x - 2)) = 1\nlog_3(x^2 - 2x) = log_3(3)",
                    note: "Свойство произведения объединяет два логарифма. Число 1 записываем как log_3(3).",
                  },
                  {
                    step: "Шаг 3. Потенцирование",
                    content: "x^2 - 2x = 3\nx^2 - 2x - 3 = 0\n(x - 3)(x + 1) = 0\nx = 3  или  x = -1",
                    note: "Основания одинаковые (оба log_3), поэтому аргументы приравниваем.",
                  },
                  {
                    step: "Шаг 4. Проверка ОДЗ",
                    content: "x = 3:   3 > 2   => подходит\nx = -1:  -1 < 2  => не подходит",
                    note: "Ответ: x = 3. Корень x = -1 не входит в ОДЗ и отбрасывается.",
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

        {/* Section 5: Неравенства */}
        <section className="py-14 sm:py-16 bg-brand-surface">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8" data-animate>
            <h2 className="font-heading font-bold text-2xl sm:text-3xl text-brand-dark mb-4">
              Логарифмические неравенства: задание 15
            </h2>
            <p className="text-brand-text-muted text-base leading-relaxed mb-6 max-w-3xl">
              В задании 15 профильного ЕГЭ логарифмические неравенства решаются
              в два шага: метод рационализации переводит неравенство в
              рациональное, затем метод интервалов даёт финальный ответ.
              Ключевое правило - монотонность логарифма.
            </p>

            <div className="grid sm:grid-cols-2 gap-4 mb-6">
              {[
                {
                  title: "Основание a > 1 (логарифм возрастает)",
                  formula: "log_a(f) > log_a(g)  =>  f > g",
                  note: "Знак неравенства сохраняется. Плюс ОДЗ: f > 0, g > 0.",
                  border: "border-brand-primary/30 bg-brand-primary/5",
                },
                {
                  title: "Основание 0 < a < 1 (логарифм убывает)",
                  formula: "log_a(f) > log_a(g)  =>  f < g",
                  note: "Знак неравенства меняется. Типичная ловушка при a = 1/2 или a = 1/3.",
                  border: "border-brand-accent/30 bg-brand-accent/5",
                },
              ].map((item) => (
                <div key={item.title} className={`rounded-2xl border p-5 ${item.border}`}>
                  <p className="font-heading font-bold text-brand-dark text-sm mb-2">{item.title}</p>
                  <p className="font-mono text-brand-dark text-sm font-medium mb-2">{item.formula}</p>
                  <p className="text-brand-text-muted text-xs leading-relaxed">{item.note}</p>
                </div>
              ))}
            </div>

            <div className="rounded-2xl border border-brand-border bg-white p-5">
              <p className="font-heading font-bold text-brand-dark text-sm mb-3">
                Для сложных неравенств задания 15 - связка двух методов
              </p>
              <p className="text-brand-text-muted text-sm leading-relaxed mb-4">
                Когда неравенство содержит несколько логарифмов или вложенные
                выражения, применяют последовательно два метода:
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <Link
                  href="/ege/temy/metod-ratsionalizatsii"
                  className="flex-1 rounded-xl border border-brand-primary/20 bg-brand-primary/5 p-4 hover:bg-brand-primary/10 transition-colors group"
                >
                  <p className="font-heading font-bold text-brand-primary text-sm group-hover:underline">
                    Метод рационализации &rarr;
                  </p>
                  <p className="text-brand-text-muted text-xs mt-1">
                    Переводит логарифмическое неравенство в рациональное
                  </p>
                </Link>
                <Link
                  href="/ege/temy/metod-intervalov"
                  className="flex-1 rounded-xl border border-brand-primary/20 bg-brand-primary/5 p-4 hover:bg-brand-primary/10 transition-colors group"
                >
                  <p className="font-heading font-bold text-brand-primary text-sm group-hover:underline">
                    Метод интервалов &rarr;
                  </p>
                  <p className="text-brand-text-muted text-xs mt-1">
                    Решает рациональное неравенство на числовой оси
                  </p>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Section 6: Типичные ошибки */}
        <section className="py-14 sm:py-16 bg-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8" data-animate>
            <h2 className="font-heading font-bold text-2xl sm:text-3xl text-brand-dark mb-8">
              Типичные ошибки при работе с логарифмами
            </h2>

            <div className="space-y-4">
              {commonErrors.map((error) => (
                <div
                  key={error.title}
                  className="rounded-2xl border border-brand-border bg-brand-surface p-5"
                >
                  <div className="flex flex-wrap items-start gap-3 mb-2">
                    <p className="font-heading font-bold text-brand-dark text-base">{error.title}</p>
                    <span className={`text-xs font-bold px-2 py-1 rounded-full ${error.badgeBg}`}>
                      {error.badge}
                    </span>
                  </div>
                  <p className="text-brand-text-muted text-sm leading-relaxed">{error.text}</p>
                </div>
              ))}
            </div>

            <p className="text-brand-text-muted text-sm mt-6 leading-relaxed">
              Полный список формул для проверки перед ЕГЭ - в{" "}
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
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8" data-animate>
            <h2 className="font-heading font-bold text-2xl sm:text-3xl text-brand-dark mb-8">
              Как Артём объясняет логарифмы на занятиях
            </h2>
            <div className="flex flex-col sm:flex-row gap-8 items-start">
              <div className="shrink-0">
                <Image
                  src={siteConfig.images.portrait_thinking}
                  alt="Артём Чернов - репетитор по математике, объясняет логарифмы для ЕГЭ"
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
                  Действующий эксперт ЕГЭ по математике. Репетиторствует с
                  {" "}{clientData.credentials.tutoring_since_year} года. Сам
                  сдавал профильную математику на 100 и 98 баллов.
                </p>
                <ul className="space-y-4">
                  {[
                    {
                      title: "Объясняет через смысл, а не через зубрёжку",
                      text: `За ${teachingYears} лет Артём выработал подход: логарифм вводится как ответ на вопрос «в какую степень?», а не как абстрактная формула. Когда ученик понимает смысл определения, свойства запоминаются сами.`,
                    },
                    {
                      title: "ОДЗ разбирает на реальных случаях потерь баллов",
                      text: "Как эксперт ЕГЭ Артём проверял сотни экзаменационных работ. На занятиях разбирают конкретные случаи: ученик нашёл верный корень, но не проверил ОДЗ и потерял балл. После таких разборов ошибка не повторяется.",
                    },
                    {
                      title: "Связывает каждое свойство с заданием экзамена",
                      text: "Каждое из 8 свойств разбирается через конкретные задачи из ЕГЭ. Ученик сразу видит, что это свойство нужно для задания 7, а это - для задания 13. Ничего лишнего, только то, что будет на экзамене.",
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
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8" data-animate>
            <h2 className="font-heading font-bold text-2xl md:text-3xl text-brand-dark text-center mb-10">
              Частые вопросы о логарифмах в ЕГЭ
            </h2>
            <FAQAccordion items={faqItems} bgWhite={false} />
          </div>
        </section>

        {/* CTA Bottom */}
        <section className="py-16 sm:py-20 bg-brand-primary text-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="font-heading text-2xl sm:text-3xl font-bold mb-4">
              Разберём логарифмы и задания 7, 13, 15 вместе
            </h2>
            <p className="text-white/80 text-lg mb-8 max-w-xl mx-auto leading-relaxed">
              Логарифмы дают до 6 баллов в профильном ЕГЭ. Артём объяснит
              все 8 свойств, покажет три метода решения уравнений и разберёт
              правило неравенств на бесплатном первом занятии.
            </p>
            <a
              href={getTelegramCTAUrl(TELEGRAM_MSG)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Записаться на пробный урок по логарифмам в Telegram @${TELEGRAM_USERNAME}`}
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
