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
const PAGE_URL = `${SITE_URL}/ege/zadaniya/1`;

// title: 61 символ
// description: 158 символов
export const metadata: Metadata = {
  title: {
    absolute:
      "1 задание ЕГЭ математика профиль: разбор типов | Артём Чернов",
  },
  description:
    "Задание 1 ЕГЭ профиль - планиметрия. Все типы: четырёхугольники, треугольники, окружности. Алгоритм решения и ошибки. Бесплатный пробный урок с экспертом ЕГЭ.",
  alternates: {
    canonical: PAGE_URL,
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Задание 1 ЕГЭ профиль: планиметрия, все типы задач",
    description:
      "Все типы планиметрических задач в задании 1 профильного ЕГЭ: четырёхугольники, треугольники, окружности. Пошаговый разбор с примером. Действующий эксперт ЕГЭ Артём Чернов.",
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
        alt: "Задание 1 ЕГЭ профильная математика - разбор типов планиметрических задач",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Задание 1 ЕГЭ профиль: планиметрия, все типы задач",
    description:
      "Четырёхугольники, треугольники, окружности. Алгоритм решения и типичные ошибки. Действующий эксперт ЕГЭ Артём Чернов.",
    images: [
      {
        url: `${SITE_URL}/opengraph-image`,
        alt: "Задание 1 ЕГЭ профильная математика - разбор типов планиметрических задач",
      },
    ],
  },
  other: {
    "theme-color": siteConfig.brand.colors.primary,
  },
};

const telegramUrl = getTelegramCTAUrl(
  "Здравствуйте! Хочу разобрать задание 1 ЕГЭ по математике и подготовиться к профилю."
);

const howToSchema = {
  "@context": "https://schema.org",
  "@type": "HowTo",
  name: "Как решить задание 1 ЕГЭ по профильной математике - планиметрия",
  description:
    "Алгоритм решения задачи по планиметрии на примере нахождения стороны ромба по диагоналям.",
  totalTime: "PT3M",
  step: [
    {
      "@type": "HowToStep",
      name: "Определить тип фигуры и что нужно найти",
      text: "Прочитайте условие и выделите главную фигуру: треугольник, четырёхугольник или задача с окружностью. Определите, что требуется найти: угол, сторону, высоту или площадь.",
    },
    {
      "@type": "HowToStep",
      name: "Сделать чертёж и выписать данные",
      text: "Нарисуйте фигуру на черновике, обозначьте все данные из условия. Чертёж помогает увидеть скрытые прямоугольные треугольники и вспомнить нужные свойства.",
    },
    {
      "@type": "HowToStep",
      name: "Вспомнить ключевые свойства фигуры",
      text: "Для ромба: диагонали перпендикулярны и делятся пополам. Для трапеции: средняя линия параллельна основаниям и равна их полусумме. Для окружности: вписанный угол равен половине центрального.",
    },
    {
      "@type": "HowToStep",
      name: "Составить соотношение и вычислить",
      text: "Используйте теорему Пифагора, формулы площадей или свойства углов. Чаще всего в задании 1 достаточно одного-двух действий. Вычислите результат на черновике.",
    },
    {
      "@type": "HowToStep",
      name: "Проверить ответ и вписать в бланк",
      text: "Убедитесь, что ответ является целым числом или конечной десятичной дробью, как требует формат задания. Вписывайте в бланк ответов аккуратно, без исправлений.",
    },
  ],
};

const faqSchemaData = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Сколько баллов можно получить за задание 1 ЕГЭ по математике профиль?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "За задание 1 профильного ЕГЭ по математике можно получить максимум 1 балл. Ответ либо верный (1 балл), либо неверный (0 баллов). Задание входит в Часть 1 с кратким ответом: записывается целое число или конечная десятичная дробь. Частичного зачёта нет.",
      },
    },
    {
      "@type": "Question",
      name: "Что проверяет задание 1 профильного ЕГЭ?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Задание 1 профильного ЕГЭ по математике 2026 проверяет планиметрию - умение работать с плоскими геометрическими фигурами. Чаще всего встречаются задачи на четырёхугольники (параллелограммы, ромбы, трапеции) и треугольники. Реже - задачи с окружностями. Уровень сложности базовый.",
      },
    },
    {
      "@type": "Question",
      name: "Какие формулы нужны для задания 1 ЕГЭ?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Ключевые формулы: теорема Пифагора (c^2 = a^2 + b^2), площадь ромба через диагонали (S = d1*d2/2), площадь треугольника (S = a*h/2), теорема о вписанном угле (вписанный = центральный / 2), свойства диагоналей ромба (перпендикулярны, делятся пополам). В большинстве задач достаточно теоремы Пифагора и базовых свойств фигуры.",
      },
    },
    {
      "@type": "Question",
      name: "Можно ли пропустить задание 1 при сдаче ЕГЭ?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Пропускать задание 1 невыгодно: его выполняет 82% участников, уровень базовый. Это гарантированный балл для большинства. Даже если геометрия кажется сложной, для задания 1 достаточно знать свойства основных фигур и теорему Пифагора.",
      },
    },
  ],
};

const faqItems = [
  {
    question:
      "Сколько баллов можно получить за задание 1 ЕГЭ по математике профиль?",
    answer:
      "За задание 1 профильного ЕГЭ можно получить максимум 1 балл. Ответ либо верный (1 балл), либо неверный (0 баллов). Задание входит в Часть 1 с кратким ответом: записывается целое число или конечная десятичная дробь. Частичного зачёта нет.",
  },
  {
    question: "Что проверяет задание 1 профильного ЕГЭ?",
    answer:
      "Задание 1 профильного ЕГЭ по математике 2026 проверяет планиметрию - умение работать с плоскими геометрическими фигурами. Чаще всего встречаются задачи на четырёхугольники (параллелограммы, ромбы, трапеции) и треугольники. Реже - задачи с окружностями. Уровень сложности базовый.",
  },
  {
    question: "Какие формулы нужны для задания 1 ЕГЭ?",
    answer:
      "Ключевые формулы: теорема Пифагора (c^2 = a^2 + b^2), площадь ромба через диагонали (S = d1*d2/2), площадь треугольника (S = a*h/2), теорема о вписанном угле (вписанный = центральный / 2). В большинстве задач достаточно теоремы Пифагора и базовых свойств нужной фигуры.",
  },
  {
    question: "Можно ли пропустить задание 1 при сдаче ЕГЭ?",
    answer:
      "Пропускать задание 1 невыгодно: его выполняет 82% участников, уровень базовый. Это гарантированный балл для большинства. Даже если геометрия кажется сложной, для задания 1 достаточно знать свойства основных фигур и теорему Пифагора.",
  },
];

export default function Task1Page() {
  const teachingYears =
    new Date().getFullYear() - clientData.credentials.tutoring_since_year;

  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Главная", href: "/" },
          { name: "Задания профильного ЕГЭ", href: "/ege/zadaniya" },
          { name: "Задание 1", href: "/ege/zadaniya/1" },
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
                <li className="text-white/80">Задание 1</li>
              </ol>
            </nav>

            <div className="flex flex-wrap gap-3 mb-6">
              {[
                { label: "1 балл", sub: "за задание" },
                { label: "Часть 1", sub: "краткий ответ" },
                { label: "Базовый", sub: "уровень" },
                { label: "82%", sub: "среднее выполнение" },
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
              Задание 1 ЕГЭ по профильной математике: планиметрия, все типы
            </h1>
            <p className="text-white/80 text-lg leading-relaxed mb-4 max-w-2xl">
              Задание 1 открывает профильный ЕГЭ по математике и проверяет
              планиметрию: задачи на плоские геометрические фигуры. Это Часть 1
              с кратким ответом - даётся 1 балл, уровень базовый. Среднее
              выполнение по стране составляет 82%, и большинство учеников берут
              этот балл при минимальной подготовке.
            </p>
            <p className="text-white/60 text-sm mb-8 max-w-2xl">
              Хотите системно подготовить геометрию и все задания ЕГЭ?{" "}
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
              Разобрать задание 1 с экспертом ЕГЭ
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
              Что проверяет задание 1 профильного ЕГЭ
            </h2>
            <p className="text-brand-text-muted text-lg mb-8">
              Задание 1 входит в Часть 1 профильного ЕГЭ по математике. Оно
              проверяет навыки планиметрии - раздела геометрии о фигурах на
              плоскости. Ответ вписывается в бланк как целое число или
              конечная десятичная дробь. Решение не надо расписывать.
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
                      "Планиметрия: четырёхугольники, треугольники, окружности",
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
                      "82% (по открытым данным о результатах ЕГЭ)",
                    ],
                    ["Рекомендуемое время", "2-3 минуты"],
                    [
                      "Роль в стратегии",
                      "Гарантированный балл - пропускать невыгодно",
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

        {/* Типы задач */}
        <section className="py-14 md:py-16 bg-brand-surface">
          <div
            className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8"
            data-animate
          >
            <h2 className="font-heading font-bold text-2xl md:text-3xl text-brand-dark mb-3">
              Типы задач в задании 1 ЕГЭ: все прототипы из банка ФИПИ
            </h2>
            <p className="text-brand-text-muted mb-10">
              В банке ФИПИ для задания 1 профильного ЕГЭ встречается три
              основных категории задач. Чаще всего - четырёхугольники и
              треугольники, реже - задачи с окружностями.
            </p>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-white rounded-xl p-6 border border-brand-border">
                <h3 className="font-heading font-bold text-lg text-brand-dark mb-3">
                  Четырёхугольники
                </h3>
                <p className="text-brand-text-muted text-sm mb-4">
                  Самый частый тип. Задачи на параллелограммы, ромбы,
                  прямоугольники, трапеции. Требуется найти сторону, диагональ,
                  угол или площадь.
                </p>
                <div className="bg-brand-surface rounded-lg p-4 text-sm text-brand-dark leading-relaxed">
                  <span className="block text-xs text-brand-text-muted mb-2 font-bold">
                    Типичное условие:
                  </span>
                  <span className="block">
                    В ромбе диагонали равны 6 и 8.
                    <br />
                    Найдите сторону ромба.
                  </span>
                </div>
                <p className="text-brand-text-muted text-xs mt-3">
                  Ключевые свойства: диагонали ромба перпендикулярны и делятся
                  пополам. Применяется теорема Пифагора.
                </p>
              </div>

              <div className="bg-white rounded-xl p-6 border border-brand-border">
                <h3 className="font-heading font-bold text-lg text-brand-dark mb-3">
                  Треугольники
                </h3>
                <p className="text-brand-text-muted text-sm mb-4">
                  Задачи на прямоугольные, равнобедренные и равносторонние
                  треугольники. Нахождение стороны, высоты, угла или площади.
                </p>
                <div className="bg-brand-surface rounded-lg p-4 text-sm text-brand-dark leading-relaxed">
                  <span className="block text-xs text-brand-text-muted mb-2 font-bold">
                    Типичное условие:
                  </span>
                  <span className="block">
                    В равнобедренном треугольнике основание равно 10, высота -
                    12. Найдите боковую сторону.
                  </span>
                </div>
                <p className="text-brand-text-muted text-xs mt-3">
                  Ключевая теорема: сумма углов треугольника = 180°. Для
                  нахождения сторон - теорема Пифагора.
                </p>
              </div>

              <div className="bg-white rounded-xl p-6 border border-brand-border">
                <h3 className="font-heading font-bold text-lg text-brand-dark mb-3">
                  Окружности
                </h3>
                <p className="text-brand-text-muted text-sm mb-4">
                  Задачи на вписанные и описанные окружности, центральные и
                  вписанные углы, касательные к окружности.
                </p>
                <div className="bg-brand-surface rounded-lg p-4 text-sm text-brand-dark leading-relaxed">
                  <span className="block text-xs text-brand-text-muted mb-2 font-bold">
                    Типичное условие:
                  </span>
                  <span className="block">
                    Вписанный угол опирается на дугу 120°.
                    <br />
                    Найдите величину вписанного угла.
                  </span>
                </div>
                <p className="text-brand-text-muted text-xs mt-3">
                  Ключевая теорема: вписанный угол равен половине центрального,
                  опирающегося на ту же дугу.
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
              Разбор задания 1 ЕГЭ: пошаговое решение примера
            </h2>
            <p className="text-brand-text-muted mb-8">
              Разберём типичный прототип из открытого банка ФИПИ - задачу на
              ромб. Это один из самых частых вариантов задания 1 в реальных
              вариантах ЕГЭ.
            </p>

            <div className="bg-brand-surface rounded-xl p-6 border border-brand-border mb-8">
              <div className="text-xs font-bold text-brand-text-muted uppercase tracking-wide mb-3">
                Условие задания
              </div>
              <p className="text-brand-dark font-medium">
                В ромбе ABCD диагонали равны{" "}
                <code className="bg-white px-2 py-0.5 rounded border border-brand-border text-brand-primary font-mono">
                  AC = 6
                </code>{" "}
                и{" "}
                <code className="bg-white px-2 py-0.5 rounded border border-brand-border text-brand-primary font-mono">
                  BD = 8
                </code>
                . Найдите сторону ромба.
              </p>
            </div>

            <div className="space-y-8">
              {[
                {
                  num: "1",
                  title: "Определяем тип фигуры и вспоминаем свойства",
                  body: (
                    <>
                      <p className="text-brand-text-muted text-sm mb-3">
                        Дан ромб - особый вид параллелограмма, у которого все
                        стороны равны. Ключевое свойство ромба, которое здесь
                        понадобится:
                      </p>
                      <div className="bg-brand-surface rounded-lg p-4 text-sm text-brand-dark leading-relaxed">
                        Диагонали ромба перпендикулярны (пересекаются под
                        прямым углом) и делятся пополам точкой пересечения.
                      </div>
                    </>
                  ),
                },
                {
                  num: "2",
                  title: "Находим половины диагоналей",
                  body: (
                    <>
                      <p className="text-brand-text-muted text-sm mb-3">
                        Точка пересечения диагоналей O делит каждую диагональ
                        пополам:
                      </p>
                      <pre className="bg-brand-surface rounded-lg p-4 text-sm font-mono text-brand-dark overflow-x-auto">
                        {`AO = AC / 2 = 6 / 2 = 3
BO = BD / 2 = 8 / 2 = 4`}
                      </pre>
                    </>
                  ),
                },
                {
                  num: "3",
                  title: "Применяем теорему Пифагора",
                  body: (
                    <>
                      <p className="text-brand-text-muted text-sm mb-3">
                        Так как диагонали перпендикулярны, треугольник AOB -
                        прямоугольный с катетами 3 и 4. Гипотенуза AB - это
                        сторона ромба.
                      </p>
                      <pre className="bg-brand-surface rounded-lg p-4 text-sm font-mono text-brand-dark overflow-x-auto">
                        {`AB^2 = AO^2 + BO^2
AB^2 = 3^2 + 4^2
AB^2 = 9 + 16 = 25
AB = 5`}
                      </pre>
                    </>
                  ),
                },
                {
                  num: "4",
                  title: "Записываем ответ",
                  body: (
                    <pre className="bg-brand-surface rounded-lg p-4 text-sm font-mono text-brand-dark overflow-x-auto">
                      Сторона ромба равна 5.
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
                Проверка (тройка Пифагора 3-4-5):
              </p>
              <p className="text-brand-text-muted text-sm mt-1 font-mono">
                3^2 + 4^2 = 9 + 16 = 25 = 5^2 - верно
              </p>
              <p className="text-brand-text-muted text-sm mt-2">
                Тройки Пифагора 3-4-5, 5-12-13, 8-15-17 часто встречаются в
                задании 1. Запомните их - это сэкономит время на экзамене.
              </p>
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
              Теория для задания 1 ЕГЭ: ключевые формулы планиметрии
            </h2>
            <p className="text-brand-text-muted mb-8">
              В задании 1 профильного ЕГЭ не требуется весь курс планиметрии.
              Достаточно знать базовые свойства четырёх-пяти типов фигур и
              две-три ключевые теоремы.
            </p>
            <div className="grid md:grid-cols-2 gap-6">
              {[
                {
                  title: "Теорема Пифагора",
                  formula: "c^2 = a^2 + b^2",
                  note: "Основная формула для задания 1. Применяется почти в каждом типе: и в ромбе, и в трапеции, и в задачах с окружностью.",
                  badge: "Применяется чаще всего",
                },
                {
                  title: "Свойства ромба",
                  formula:
                    "Диагонали перпендикулярны и делятся пополам.\nПлощадь S = d1 * d2 / 2",
                  note: "Тест: диагонали ромба 6 и 8 - сторона будет 5. Классическая тройка Пифагора 3-4-5.",
                  badge: "Частый тип задачи",
                },
                {
                  title: "Свойства трапеции",
                  formula:
                    "Средняя линия = (основание1 + основание2) / 2\nПаллельна обоим основаниям",
                  note: "В задачах про трапецию часто спрашивают среднюю линию или угол при основании. Высоту находят через прямоугольный треугольник.",
                  badge: "Трапеция",
                },
                {
                  title: "Теорема о вписанном угле",
                  formula:
                    "Вписанный угол = Центральный угол / 2\nУгол в полуокружности = 90°",
                  note: "Если угол опирается на диаметр - он всегда 90°. Вписанный угол на дугу 120° равен 60°.",
                  badge: "Окружности",
                },
                {
                  title: "Равнобедренный треугольник",
                  formula:
                    "Высота из вершины = биссектриса = медиана\nОснование делится пополам",
                  note: "Высота в равнобедренном треугольнике делит основание пополам. Получается два прямоугольных треугольника - применяем теорему Пифагора.",
                  badge: "Треугольники",
                },
                {
                  title: "Параллелограмм",
                  formula:
                    "Противолежащие стороны равны и параллельны\nСмежные углы в сумме = 180°",
                  note: "В задачах на параллелограмм часто просят угол (если дан один, находим все остальные) или диагональ (применяем теорему косинусов или строим высоту).",
                  badge: "Четырёхугольники",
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
              Полный справочник формул по математике - на странице{" "}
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

        {/* Оценивание */}
        <section className="py-14 md:py-16 bg-white">
          <div
            className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8"
            data-animate
          >
            <h2 className="font-heading font-bold text-2xl md:text-3xl text-brand-dark mb-6">
              Оценивание задания 1 ЕГЭ и типичные ошибки
            </h2>
            <p className="text-brand-text-muted mb-8">
              Задание 1 оценивается по простому принципу: верный ответ - 1
              балл, неверный - 0. Нет частичного зачёта, оформление не
              проверяется. Но есть типичные ловушки, в которые попадают
              ученики.
            </p>
            <div className="grid md:grid-cols-2 gap-8 mb-10">
              <div className="bg-green-50 rounded-xl p-6 border border-green-200">
                <div className="font-heading font-extrabold text-2xl text-green-700 mb-3">
                  1 балл
                </div>
                <p className="text-sm text-brand-text-muted">
                  Верный численный ответ, вписанный в бланк. Не важно, как вы
                  решали - на черновике, в уме, через другой метод. Главное -
                  правильное числовое значение.
                </p>
              </div>
              <div className="bg-red-50 rounded-xl p-6 border border-red-200">
                <div className="font-heading font-extrabold text-2xl text-red-700 mb-3">
                  0 баллов
                </div>
                <p className="text-sm text-brand-text-muted">
                  Неверный ответ, пустая клетка или ответ в неверном формате
                  (например, дробь вместо целого числа, когда ответ должен
                  быть целым).
                </p>
              </div>
            </div>

            <h3 className="font-heading font-bold text-lg text-brand-dark mb-4">
              Типичные ошибки в задании 1 ЕГЭ математика
            </h3>
            <div className="grid md:grid-cols-2 gap-4">
              {[
                {
                  error: "Нет чертежа",
                  detail:
                    "Ученик пытается решать в уме без рисунка и упускает скрытый прямоугольный треугольник или неверно трактует условие.",
                },
                {
                  error: "Путаница: вписанный и центральный угол",
                  detail:
                    "Вписанный угол на ту же дугу вдвое меньше центрального. Частая ошибка - написать центральный угол вместо вписанного.",
                },
                {
                  error: "Не применили теорему Пифагора",
                  detail:
                    "В задаче явно есть прямоугольный треугольник (высота ромба, высота трапеции), но ученик ищет ответ через другие пути.",
                },
                {
                  error: "Неверное свойство диагоналей",
                  detail:
                    "Диагонали делятся пополам в ромбе и параллелограмме, но не в трапеции. Ошибка - применить это свойство к трапеции.",
                },
                {
                  error: "Арифметическая ошибка при извлечении корня",
                  detail:
                    "sqrt(25) = 5, sqrt(144) = 12, sqrt(169) = 13. Стоит выучить квадраты чисел до 20 - это убирает арифметические ошибки.",
                },
                {
                  error: "Неверный формат ответа",
                  detail:
                    "Ответ нужно вписывать как число, а не как выражение типа 3*sqrt(2). Если корень не извлекается - проверьте решение заново.",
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
              Как готовиться к заданию 1 ЕГЭ по математике профиль
            </h2>
            <div className="grid md:grid-cols-3 gap-5 mb-8">
              {[
                {
                  n: "1",
                  title: "Повторить теорию по трём темам",
                  text: "Четырёхугольники (ромб, трапеция, параллелограмм), треугольники (прямоугольный, равнобедренный) и окружности (вписанный угол). Это всё, что нужно для задания 1.",
                },
                {
                  n: "2",
                  title: "Прорешать прототипы ФИПИ",
                  text: "Открытый банк ФИПИ содержит десятки прототипов задания 1. Прорешайте по 5-10 задач каждого типа. Уже через 1-2 часа практики задание 1 перестаёт вызывать вопросы.",
                },
                {
                  n: "3",
                  title: "Выучить тройки Пифагора",
                  text: "3-4-5, 5-12-13, 8-15-17, 7-24-25. Большинство задач задания 1 строятся именно на этих тройках. Узнав их, вы сразу увидите ответ без вычислений.",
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
                href="/ege/temy"
                className="text-brand-primary hover:underline font-medium"
              >
                темы профильного ЕГЭ по математике
              </Link>{" "}
              - разборы по всем разделам, включая геометрию.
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
                    задания 1 встречаются чаще всего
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
              Частые вопросы о задании 1 ЕГЭ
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
              Разобрать задание 1 вместе с экспертом ЕГЭ
            </h2>
            <p className="text-white/80 mb-8 text-lg">
              Артём - действующий эксперт ЕГЭ. На занятии разберём все типы
              задания 1, найдём пробелы в геометрии и закроем их. Первый урок
              бесплатен.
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
