import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  siteConfig,
  clientData,
  servicesData,
  getTelegramCTAUrl,
  TELEGRAM_USERNAME,
} from "@/lib/site";
import ContactCTA from "@/components/contact/ContactCTA";
import ServiceSchema from "@/components/seo/ServiceSchema";
import FAQSchema from "@/components/seo/FAQSchema";
import BreadcrumbSchema from "@/components/seo/BreadcrumbSchema";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import FAQAccordion from "@/components/ui/FAQAccordion";

const SITE_URL = siteConfig.brand.site_url ?? "https://example.com";

export const metadata: Metadata = {
  title: {
    absolute:
      "Подготовка к ЕГЭ по базовой математике онлайн | Артём Чернов",
  },
  description:
    "Базовая математика ЕГЭ: подготовка онлайн с действующим экспертом. 21 задание за 3 часа. Мини-группы от 1660 руб./60 мин. Пробный урок бесплатно.",
  alternates: {
    canonical: `${SITE_URL}/ege/baza`,
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Подготовка к ЕГЭ по базовой математике | Артём Чернов",
    description:
      "Онлайн-занятия по базовой математике с действующим экспертом ЕГЭ. 21 задание, оценка идёт в аттестат. Мини-группы 3-5 человек от 1660 руб./60 мин. Пробный урок бесплатно.",
    url: `${SITE_URL}/ege/baza`,
    siteName: "Артём Чернов - репетитор по математике",
    locale: "ru_RU",
    type: "website",
    images: [
      {
        url: `${SITE_URL}/opengraph-image`,
        width: 1200,
        height: 630,
        alt: "Артём Чернов - подготовка к ЕГЭ по базовой математике онлайн",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Подготовка к ЕГЭ по базовой математике | Артём Чернов",
    description:
      "Онлайн-занятия по базовой математике с экспертом ЕГЭ. 21 задание, оценка в аттестат. Мини-группы от 1660 руб./60 мин. Пробный урок бесплатно.",
    images: [
      {
        url: `${SITE_URL}/opengraph-image`,
        alt: "Артём Чернов - подготовка к ЕГЭ по базовой математике онлайн",
      },
    ],
  },
};

const faqItems = [
  {
    question: "Разрешён ли калькулятор на базовом ЕГЭ по математике?",
    answer:
      "Нет, калькулятор на базовом ЕГЭ не разрешён. Из вспомогательных материалов допустима только обычная линейка. Задания составлены так, что сложных вычислений нет: все числа удобные, и справиться можно в уме или на черновике.",
  },
  {
    question: "Сколько заданий нужно решить для оценки «5»?",
    answer:
      "По критериям ЕГЭ-2026, для «5» нужно верно ответить на 17 заданий из 21. Для «4» достаточно 13 правильных ответов, для «3» - 7. Каждое верно решённое задание даёт 1 первичный балл. Точные пороги публикует ФИПИ и могут уточняться ежегодно.",
  },
  {
    question: "Чем занятия по базовой математике отличаются от профиля?",
    answer:
      "В базовом ЕГЭ нет второй части с развёрнутыми решениями: только 21 задание с кратким ответом. Не нужно разбирать параметры, стереометрию с доказательствами или логарифмические неравенства высокой сложности. Темп подготовки спокойнее, цель другая: закрыть 21 тип задач и получить нужную оценку в аттестат, а не набрать 80+ для технического вуза.",
  },
  {
    question: "Сколько стоит подготовка к ЕГЭ по базовой математике?",
    answer:
      "Индивидуальные занятия - 5000 руб./60 мин., мини-группа 3-5 человек - 1660 руб./60 мин. Цена одинакова для базового и профильного уровня. Скидок за абонемент нет. Оплата картой. Первый пробный урок бесплатный.",
  },
  {
    question: "Можно ли с нуля подготовиться к базовому ЕГЭ?",
    answer:
      "Да, даже если математика давалась сложно. Задания 1-15 охватывают материал 5-9 класса, задания 16-21 - программу 10-11 класса. При занятиях 2 раза в неделю с начала учебного года - достаточно для уверенной «4» или «5». На пробном уроке оцениваем уровень и составляем реалистичный план подготовки.",
  },
];

const baseTopics1 = [
  "Практические вычисления: проценты, дроби, пропорции",
  "Уравнения и неравенства первой и второй степени",
  "Функции и графики: чтение и анализ",
  "Планиметрия: площади, углы, расстояния",
  "Теория вероятностей и статистика",
  "Задачи на движение, работу, смеси",
];

const baseTopics2 = [
  "Показательные и логарифмические уравнения базового уровня",
  "Тригонометрия: основные формулы и простые уравнения",
  "Финансовая математика: вклады, кредиты, инфляция",
  "Геометрия: объёмы и поверхности тел",
  "Практические задачи комплексного характера",
];

const gradeTable = [
  {
    grade: "«5»",
    tasks: "17 из 21",
    sub: "Отлично",
    colorBg: "bg-green-50",
    colorBorder: "border-green-200",
    colorText: "text-green-700",
  },
  {
    grade: "«4»",
    tasks: "13 из 21",
    sub: "Хорошо",
    colorBg: "bg-blue-50",
    colorBorder: "border-blue-200",
    colorText: "text-blue-700",
  },
  {
    grade: "«3»",
    tasks: "7 из 21",
    sub: "Зачёт",
    colorBg: "bg-yellow-50",
    colorBorder: "border-yellow-200",
    colorText: "text-yellow-700",
  },
  {
    grade: "«2»",
    tasks: "менее 7",
    sub: "Не сдан",
    colorBg: "bg-red-50",
    colorBorder: "border-red-200",
    colorText: "text-red-700",
  },
];

const howItWorksItems = [
  {
    number: "1",
    title: "Онлайн-доска",
    text: "Занятие на интерактивной доске прямо в браузере. У каждого ученика свой холст: решаете задачи, преподаватель видит ход решения в реальном времени и сразу указывает на ошибку.",
  },
  {
    number: "2",
    title: "Объяснение через понимание",
    text: "Базовый ЕГЭ нередко пугает темами, непонятыми ещё в 7-8 классе. Объясняем каждую тему с нуля, так, чтобы стало ясно. Без зубрёжки формул без смысла.",
  },
  {
    number: "3",
    title: "Проверка ДЗ до урока",
    text: "Домашнее задание проверяется заранее. На уроке разбираем только задания с ошибками или вопросами. Время тратится на слабые места, а не на повторение пройденного.",
  },
  {
    number: "4",
    title: "Запись каждого урока",
    text: "Все занятия записываются. Можно пересмотреть объяснение накануне ЕГЭ, если что-то забылось или хочется освежить конкретный тип задачи.",
  },
  {
    number: "5",
    title: "Таблица прогресса по 21 заданию",
    text: "По каждому из 21 типов базового ЕГЭ ведётся свой счётчик. Видно, какие задания уже решаются уверенно, а над какими ещё нужно поработать.",
  },
  {
    number: "6",
    title: "Отчёты для родителей",
    text: "Родители получают регулярные отчёты: что прошли, как усваивается материал, какие темы остались. Прозрачный контроль без лишних звонков.",
  },
];

const whenToStartItems = [
  {
    when: "10 класс",
    subtext: "Идеально",
    colorBg: "bg-green-50",
    colorBorder: "border-green-200",
    colorText: "text-green-700",
    text: "Полтора года для полного охвата всех 21 типов заданий. Можно не спешить, разобрать каждую тему с нуля и подготовиться к «5» с запасом. Подходит даже тем, кто давно не дружит с математикой.",
  },
  {
    when: "11 класс, сентябрь",
    subtext: "Комфортно",
    colorBg: "bg-blue-50",
    colorBorder: "border-blue-200",
    colorText: "text-blue-700",
    text: "Год занятий 2 раза в неделю достаточно для твёрдой «4» или «5». Большинство гуманитариев начинают именно сейчас. Нужна регулярность, но темп спокойный.",
  },
  {
    when: "После января",
    subtext: "Реально",
    colorBg: "bg-orange-50",
    colorBorder: "border-orange-200",
    colorText: "text-orange-700",
    text: "4-5 месяцев при занятиях 2 раза в неделю. Реалистичная цель - «4». При хорошей школьной базе - «5». Базовый ЕГЭ не профиль: за короткий срок можно закрыть нужные типы заданий.",
  },
];

export default function EgeBazaPage() {
  const telegramMessage =
    "Здравствуйте! Интересует подготовка к ЕГЭ по базовой математике.";

  const yearsTeaching = clientData.credentials.years_teaching_total;
  const studentsTotal = clientData.results.students_total_career;

  const baseService = servicesData.services.find((s) => s.id === "ege-base");
  const priceIndividual =
    baseService && "price_per_60min_individual_rub" in baseService
      ? (baseService.price_per_60min_individual_rub as number)
      : 5000;
  const priceGroup =
    baseService && "price_per_60min_group_rub" in baseService
      ? (baseService.price_per_60min_group_rub as number)
      : 1660;

  const profileIndividual = servicesData.services.find(
    (s) => s.id === "ege-profile-individual"
  );
  const profileGroup = servicesData.services.find(
    (s) => s.id === "ege-profile-group"
  );
  const individualIncludes = profileIndividual?.what_included ?? [];
  const groupIncludes = profileGroup?.what_included ?? [];

  return (
    <>
      <ServiceSchema
        name="Подготовка к ЕГЭ по базовой математике онлайн"
        description="Онлайн-занятия по базовой математике с действующим экспертом ЕГЭ. 21 задание, оценка идёт в аттестат. Мини-группы 3-5 человек и индивидуальные занятия."
        url="/ege/baza"
        price={priceGroup.toString()}
        priceCurrency="RUB"
      />
      <FAQSchema items={faqItems} />
      <BreadcrumbSchema
        items={[
          { name: "Главная", href: "/" },
          { name: "Базовая математика ЕГЭ", href: "/ege/baza" },
        ]}
      />
      <Header />
      <main id="main-content" className="flex-1">
        {/* Breadcrumbs */}
        <nav
          aria-label="Breadcrumb"
          className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-2"
        >
          <ol className="flex items-center gap-2 text-sm text-brand-text-muted">
            <li>
              <Link
                href="/"
                className="hover:text-brand-primary transition-colors"
              >
                Главная
              </Link>
            </li>
            <li aria-hidden="true" className="text-brand-border select-none">
              /
            </li>
            <li
              className="text-brand-text font-medium"
              aria-current="page"
            >
              ЕГЭ база
            </li>
          </ol>
        </nav>

        {/* Hero */}
        <section className="bg-brand-dark text-white py-16 sm:py-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8" data-animate>
            <div className="max-w-3xl">
              <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight mb-6">
                Подготовка к ЕГЭ по базовой математике
              </h1>
              <p className="text-white/80 text-lg sm:text-xl leading-relaxed mb-8">
                Базовый ЕГЭ по математике - это 21 задание за 3 часа. Результат
                идёт в аттестат оценкой от «2» до «5»: не нужен высокий балл,
                нужна хорошая оценка. Готовлю к базовому уровню онлайн:
                занятия на интерактивной доске, подключение из любого города
                России. Форматы: индивидуально или в мини-группе 3-5 человек
                от {priceGroup.toLocaleString("ru-RU")} руб./60 мин.
              </p>

              {/* Stats row */}
              <div className="grid grid-cols-3 gap-4 mb-10">
                {[
                  { value: "21", label: "задание в базовом ЕГЭ" },
                  {
                    value: `${yearsTeaching} лет`,
                    label: "преподаёт математику",
                  },
                  {
                    value: studentsTotal.toString(),
                    label: "учеников за карьеру",
                  },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="bg-white/10 rounded-xl p-4 text-center"
                  >
                    <p className="font-heading text-2xl font-extrabold text-brand-accent">
                      {stat.value}
                    </p>
                    <p className="text-white/70 text-xs mt-1 leading-tight">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <ContactCTA
                  label="Записаться на пробный урок"
                  message={telegramMessage}
                  variant="primary"
                  size="lg"
                />
                <Link
                  href="/tseny"
                  className="inline-flex items-center justify-center gap-2 font-body font-medium rounded-lg transition-colors px-8 py-4 text-lg border border-white/30 text-white hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-brand-dark"
                >
                  Посмотреть цены
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Section 1: Base vs Profile */}
        <section className="py-14 sm:py-16 bg-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8" data-animate>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-brand-dark mb-4">
              Базовый и профильный ЕГЭ по математике: в чём разница
            </h2>
            <p className="text-brand-text-muted text-lg mb-8 max-w-3xl leading-relaxed">
              Это два разных экзамена с разными целями. Выбор зависит от того,
              в какой вуз планируете поступать.
            </p>
            <div className="grid sm:grid-cols-2 gap-6 max-w-4xl">
              <div className="bg-brand-surface rounded-2xl p-6 border-2 border-brand-primary">
                <h3 className="font-heading text-lg font-bold text-brand-dark mb-4">
                  Базовый уровень
                </h3>
                <ul className="space-y-3">
                  {[
                    "21 задание, только краткий ответ",
                    "3 часа, оценка от 2 до 5",
                    "Результат идёт в аттестат",
                    "Для поступления в вуз не принимается",
                    "Подходит гуманитариям и тем, кто идёт в колледж",
                    "Нет второй части, нет параметров и стереометрии с доказательствами",
                  ].map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-sm text-brand-text-muted"
                    >
                      <span
                        className="text-brand-accent font-bold mt-0.5 shrink-0"
                        aria-hidden="true"
                      >
                        +
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-brand-surface rounded-2xl p-6 border border-brand-border">
                <h3 className="font-heading text-lg font-bold text-brand-dark mb-4">
                  Профильный уровень
                </h3>
                <ul className="space-y-3">
                  {[
                    "19 заданий, вторая часть с развёрнутым решением",
                    "3 часа 55 мин., шкала 0-100 баллов",
                    "Результат принимается при поступлении в вуз",
                    "Сложнее: параметры, стереометрия, логарифмы",
                    "Для технических, экономических специальностей",
                    "Требует больше времени на подготовку",
                  ].map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-sm text-brand-text-muted"
                    >
                      <span
                        className="text-brand-text-muted/50 font-bold mt-0.5 shrink-0"
                        aria-hidden="true"
                      >
                        /
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="mt-5">
                  <Link
                    href="/ege/profil"
                    className="text-brand-primary hover:text-brand-primary-hover font-medium text-sm transition-colors"
                  >
                    Перейти на страницу профильной математики &rarr;
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 2: Structure of 21 tasks */}
        <section className="py-14 sm:py-16 bg-brand-surface">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8" data-animate>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-brand-dark mb-4">
              Что входит в базовый ЕГЭ: структура 21 задания
            </h2>
            <p className="text-brand-text-muted text-lg mb-8 max-w-3xl leading-relaxed">
              Все задания базового уровня - с кратким ответом. Никаких
              развёрнутых решений. Каждое верное задание - 1 балл, максимум 21.
            </p>
            <div className="grid sm:grid-cols-2 gap-8">
              <div className="bg-white rounded-2xl p-6 border border-brand-border">
                <h3 className="font-heading text-lg font-bold text-brand-dark mb-3">
                  Задания 1-15: материал 5-9 класс
                </h3>
                <p className="text-brand-text-muted text-sm mb-4 leading-relaxed">
                  Школьная программа средней ступени. Здесь нет ничего
                  принципиально нового для 11-классника: хорошо знакомые темы,
                  которые нужно только освежить.
                </p>
                <ul className="space-y-2.5">
                  {baseTopics1.map((topic) => (
                    <li
                      key={topic}
                      className="flex items-start gap-2 text-sm text-brand-text-muted"
                    >
                      <span
                        className="text-brand-accent font-bold mt-0.5 shrink-0"
                        aria-hidden="true"
                      >
                        +
                      </span>
                      {topic}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-white rounded-2xl p-6 border border-brand-border">
                <h3 className="font-heading text-lg font-bold text-brand-dark mb-3">
                  Задания 16-21: материал 10-11 класс
                </h3>
                <p className="text-brand-text-muted text-sm mb-4 leading-relaxed">
                  Старшая школьная программа базового уровня. Сложнее, чем
                  первый блок, но значительно проще, чем в профильной
                  математике.
                </p>
                <ul className="space-y-2.5">
                  {baseTopics2.map((topic) => (
                    <li
                      key={topic}
                      className="flex items-start gap-2 text-sm text-brand-text-muted"
                    >
                      <span
                        className="text-brand-accent font-bold mt-0.5 shrink-0"
                        aria-hidden="true"
                      >
                        +
                      </span>
                      {topic}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <p className="text-brand-text-muted text-sm mt-6 max-w-2xl">
              Подробный разбор каждого задания с темой, описанием и стратегией -{" "}
              <Link
                href="/ege/zadaniya-baza"
                className="text-brand-primary hover:text-brand-primary-hover font-medium transition-colors"
              >
                разборы всех 21 задания базового ЕГЭ
              </Link>
              .
            </p>
          </div>
        </section>

        {/* Section 3: Grading */}
        <section className="py-14 sm:py-16 bg-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8" data-animate>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-brand-dark mb-4">
              Баллы и оценки: как считается результат базового ЕГЭ
            </h2>
            <p className="text-brand-text-muted text-lg mb-8 max-w-3xl leading-relaxed">
              Базовый ЕГЭ оценивается по пятибалльной шкале, а не по
              100-балльной. Оценка вносится прямо в аттестат.
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl mb-8">
              {gradeTable.map((item) => (
                <div
                  key={item.grade}
                  className={`rounded-2xl border p-5 text-center ${item.colorBg} ${item.colorBorder}`}
                >
                  <p
                    className={`font-heading text-2xl font-extrabold mb-1 ${item.colorText}`}
                  >
                    {item.grade}
                  </p>
                  <p
                    className={`text-sm font-medium mb-2 ${item.colorText}`}
                  >
                    {item.sub}
                  </p>
                  <p className="text-brand-text-muted text-xs leading-tight">
                    {item.tasks}
                  </p>
                </div>
              ))}
            </div>
            <p className="text-brand-text-muted text-sm max-w-3xl leading-relaxed">
              Пороговые значения устанавливаются ФИПИ ежегодно. Данные в
              таблице соответствуют критериям ЕГЭ-2026. Актуальные критерии
              оценивания доступны на{" "}
              <a
                href="https://fipi.ru"
                target="_blank"
                rel="noopener noreferrer"
                className="text-brand-primary hover:text-brand-primary-hover transition-colors font-medium"
              >
                fipi.ru
              </a>
              .
            </p>
          </div>
        </section>

        {/* Section 4: Formats and Prices */}
        <section className="py-14 sm:py-16 bg-brand-surface">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8" data-animate>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-brand-dark mb-8">
              Форматы занятий и цены
            </h2>
            <div className="grid sm:grid-cols-2 gap-6">
              {/* Individual */}
              <div className="bg-white rounded-2xl p-8 border border-brand-border flex flex-col">
                <p className="text-brand-text-muted text-sm font-medium mb-2">
                  Индивидуально
                </p>
                <p className="font-heading text-3xl font-extrabold text-brand-dark mb-1">
                  {priceIndividual.toLocaleString("ru-RU")} руб.
                </p>
                <p className="text-brand-text-muted text-sm mb-6">
                  за 60 мин.
                </p>
                <ul className="space-y-3 flex-1">
                  {individualIncludes.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-sm text-brand-text-muted"
                    >
                      <span
                        className="text-brand-success font-bold mt-0.5 shrink-0"
                        aria-hidden="true"
                      >
                        ✓
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="mt-8">
                  <ContactCTA
                    label="Записаться"
                    message="Здравствуйте! Интересует индивидуальная подготовка к ЕГЭ по базовой математике."
                    variant="outline"
                    size="md"
                    className="w-full justify-center"
                  />
                </div>
              </div>

              {/* Group */}
              <div className="bg-white rounded-2xl p-8 border-2 border-brand-primary relative overflow-hidden flex flex-col">
                <div className="absolute top-4 right-4 bg-brand-accent text-white text-xs font-bold px-3 py-1 rounded-full">
                  Основной формат
                </div>
                <p className="text-brand-text-muted text-sm font-medium mb-2">
                  Мини-группа 3-5 человек
                </p>
                <p className="font-heading text-3xl font-extrabold text-brand-primary mb-1">
                  {priceGroup.toLocaleString("ru-RU")} руб.
                </p>
                <p className="text-brand-text-muted text-sm mb-6">
                  за 60 мин.
                </p>
                <ul className="space-y-3 flex-1">
                  {groupIncludes.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-sm text-brand-text-muted"
                    >
                      <span
                        className="text-brand-success font-bold mt-0.5 shrink-0"
                        aria-hidden="true"
                      >
                        ✓
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="mt-8">
                  <ContactCTA
                    label="Записаться"
                    message="Здравствуйте! Интересует подготовка к ЕГЭ по базовой математике в мини-группе."
                    variant="primary"
                    size="md"
                    className="w-full justify-center"
                  />
                </div>
              </div>
            </div>
            <p className="text-brand-text-muted text-sm mt-6 max-w-2xl leading-relaxed">
              Пробный урок бесплатный. Оплата картой. Длительность занятия
              ученик выбирает сам: 60, 90 или 120 мин. Цена всегда за 60 мин.
              Скидок за абонемент нет. Подробнее -{" "}
              <Link
                href="/tseny"
                className="text-brand-primary hover:text-brand-primary-hover transition-colors font-medium"
              >
                страница цен
              </Link>
              .
            </p>
          </div>
        </section>

        {/* Section 5: How lessons work */}
        <section className="py-14 sm:py-16 bg-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8" data-animate>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-brand-dark mb-8">
              Как проходят онлайн-занятия по базовой математике
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {howItWorksItems.map((item) => (
                <div key={item.number} className="flex gap-4">
                  <div className="shrink-0 w-10 h-10 rounded-full bg-brand-primary text-white font-heading font-bold text-sm flex items-center justify-center">
                    {item.number}
                  </div>
                  <div>
                    <h3 className="font-heading font-bold text-brand-dark mb-1 text-base">
                      {item.title}
                    </h3>
                    <p className="text-brand-text-muted text-sm leading-relaxed">
                      {item.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Section 6: About teacher */}
        <section className="py-14 sm:py-16 bg-brand-surface">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8" data-animate>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-brand-dark mb-8">
              Кто ведёт подготовку к базовому ЕГЭ
            </h2>
            <div className="flex flex-col sm:flex-row gap-8 items-start">
              <div className="shrink-0">
                <Image
                  src={siteConfig.images.portrait_formal}
                  alt="Артём Чернов, репетитор по математике, подготовка к базовому ЕГЭ онлайн"
                  width={280}
                  height={320}
                  className="rounded-2xl object-cover w-full sm:w-[280px]"
                  sizes="(max-width: 640px) 100vw, 280px"
                />
              </div>
              <div className="max-w-2xl">
                <p className="font-heading text-xl font-bold text-brand-dark mb-0.5">
                  Артём Чернов
                </p>
                <p className="text-brand-text-muted text-sm mb-6">
                  Репетитор по математике. Подготовка к ЕГЭ с 2020 года.
                </p>
                <ul className="space-y-5">
                  {[
                    {
                      title: "Действующий эксперт ЕГЭ по математике",
                      text: "Проверяет экзаменационные работы ЕГЭ. Знает, как оцениваются задания, и учит оформлять ответы именно так, как того требуют критерии.",
                    },
                    {
                      title:
                        "Сам сдавал математику на 100 и 98 баллов",
                      text: "Дважды проходил профильный ЕГЭ - самый сложный уровень. Базовый экзамен - хорошо изученный материал, который преподаётся без лишнего усложнения.",
                    },
                    {
                      title:
                        "Призёр Всероссийской олимпиады по математике (2020)",
                      text: "Глубокое понимание математики позволяет объяснять одну и ту же тему разными способами - пока не придёт понимание, а не просто не запомнится правило.",
                    },
                    {
                      title: `${yearsTeaching} лет преподаёт математику`,
                      text: `Репетиторствует с 2020 года, прошёл профессиональную переподготовку по программе «Учитель математики». За карьеру подготовил ${studentsTotal} учеников.`,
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
                    Подробнее об Артёме и методике подготовки &rarr;
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 7: When to start */}
        <section className="py-14 sm:py-16 bg-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8" data-animate>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-brand-dark mb-8">
              Когда начинать готовиться к базовому ЕГЭ по математике
            </h2>
            <div className="grid sm:grid-cols-3 gap-6 mb-8">
              {whenToStartItems.map((item) => (
                <div
                  key={item.when}
                  className={`rounded-2xl border p-6 ${item.colorBg} ${item.colorBorder}`}
                >
                  <p
                    className={`font-heading text-lg font-bold mb-0.5 ${item.colorText}`}
                  >
                    {item.when}
                  </p>
                  <p
                    className={`text-sm font-medium mb-3 ${item.colorText} opacity-80`}
                  >
                    {item.subtext}
                  </p>
                  <p className="text-sm text-brand-text-muted leading-relaxed">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
            <p className="text-brand-text-muted text-sm max-w-3xl leading-relaxed">
              На пробном уроке оцениваем уровень, выясняем, какие темы
              вызывают затруднение, и составляем план с учётом оставшегося
              времени и желаемой оценки. Подробнее о том, как проходит первое
              занятие, -{" "}
              <Link
                href="/o-repetitore"
                className="text-brand-primary hover:text-brand-primary-hover transition-colors font-medium"
              >
                на странице об Артёме
              </Link>
              .
            </p>
          </div>
        </section>

        {/* Section 8: FAQ */}
        <section className="py-14 sm:py-16 bg-brand-surface">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8" data-animate>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-brand-dark mb-8">
              Частые вопросы о ЕГЭ по базовой математике
            </h2>
            <FAQAccordion items={faqItems} bgWhite className="max-w-3xl" />
          </div>
        </section>

        {/* CTA Bottom */}
        <section className="py-16 sm:py-20 bg-brand-primary text-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="font-heading text-2xl sm:text-3xl font-bold mb-4">
              Запишитесь на бесплатный пробный урок
            </h2>
            <p className="text-white/80 text-lg mb-8 max-w-xl mx-auto leading-relaxed">
              Разберём одно задание базового ЕГЭ, оценим уровень знаний и
              составим реалистичный план подготовки. Без обязательств.
            </p>
            <a
              href={getTelegramCTAUrl(telegramMessage)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Записаться на пробный урок по базовой математике - Telegram @${TELEGRAM_USERNAME}`}
              className="inline-flex items-center justify-center gap-2 font-body font-medium rounded-lg transition-colors px-8 py-4 text-lg bg-brand-accent text-white hover:bg-brand-accent-dark focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-brand-primary"
            >
              <svg
                aria-hidden="true"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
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
