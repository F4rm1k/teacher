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
      "Подготовка к ЕГЭ по профильной математике онлайн | Артём Чернов",
  },
  description:
    "Подготовка к ЕГЭ по профильной математике онлайн с экспертом ЕГЭ. ЕГЭ-2026: средний балл 86,8. Группы от 1660 руб./60 мин. Пробный урок бесплатно.",
  alternates: {
    canonical: `${SITE_URL}/ege/profil`,
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Подготовка к ЕГЭ по профильной математике | Артём Чернов",
    description:
      "Онлайн-занятия по профильной математике с действующим экспертом ЕГЭ. ЕГЭ-2026: средний балл 86,8, 2 стобалльника, 16 учеников на 90+. Мини-группы 3-5 человек от 1660 руб./60 мин. Пробный урок бесплатно.",
    url: `${SITE_URL}/ege/profil`,
    siteName: "Артём Чернов - репетитор по математике",
    locale: "ru_RU",
    type: "website",
    images: [
      {
        url: `${SITE_URL}/opengraph-image`,
        width: 1200,
        height: 630,
        alt: "Артём Чернов - подготовка к ЕГЭ по профильной математике онлайн",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Подготовка к ЕГЭ по профильной математике | Артём Чернов",
    description:
      "Онлайн-занятия по профильной математике с экспертом ЕГЭ. ЕГЭ-2026: средний балл 86,8. Группы от 1660 руб./60 мин. Пробный урок бесплатно.",
    images: [
      {
        url: `${SITE_URL}/opengraph-image`,
        alt: "Артём Чернов - подготовка к ЕГЭ по профильной математике онлайн",
      },
    ],
  },
};

const faqItems = [
  {
    question: "Сколько стоит подготовка к ЕГЭ по профильной математике?",
    answer:
      "Индивидуальные занятия - 5000 руб./60 мин., мини-группа 3-5 человек - 1660 руб./60 мин. Цена одинакова для профиля и базы. Скидок за абонемент нет. Оплата картой. Первый пробный урок бесплатный.",
  },
  {
    question:
      "Можно ли подготовиться к профильному ЕГЭ по математике с нуля за год?",
    answer:
      "Да, при занятиях 2 раза в неделю подготовка с нуля за год реальна. Стандартный курс рассчитан на полный учебный год. Оптимально начинать в 10 классе: тогда есть полтора года на проработку всей программы. Если вы в 11 классе и начинаете с нуля, темп выше, но цель в 60-70 баллов достижима. Целевой результат обсуждается на пробном уроке.",
  },
  {
    question:
      "В чём разница между мини-группой и индивидуальными занятиями по профилю?",
    answer:
      "В мини-группе 3-5 человек у каждого ученика свой холст на онлайн-доске. Домашние задания проверяются индивидуально для каждого. По глубине сопровождения формат не уступает индивидуальным занятиям: таблица прогресса, записи уроков, отчёты родителям - всё есть в обоих форматах. Главное отличие - цена: 1660 руб./60 мин. против 5000 руб./60 мин.",
  },
  {
    question: "Что нужно для первого урока по профильной математике онлайн?",
    answer:
      "Ноутбук или компьютер, мышка, микрофон. Занятия проходят на онлайн-доске прямо в браузере - устанавливать дополнительные программы не нужно. Уровень начальных знаний не важен: на пробном уроке разбираем одну тему и оцениваем, с чего начинать подготовку.",
  },
  {
    question: "Когда лучше начать подготовку к профильной математике ЕГЭ?",
    answer:
      "Идеально - в начале 10 класса: тогда есть полтора года, темп комфортный, можно разобрать каждую тему без спешки. В 11 классе начинать лучше не позже сентября. Чем раньше - тем выше потолок результата. На пробном уроке составляется индивидуальный план с учётом текущего уровня и желаемого балла для поступления.",
  },
];

const part1Topics = [
  "Числа, степени, корни и действия с ними",
  "Уравнения, неравенства, системы",
  "Функции и их свойства, графики",
  "Тригонометрия: базовые формулы и тождества",
  "Планиметрия: теоремы, углы, длины",
  "Теория вероятностей и статистика",
  "Задачи на проценты и вклады",
];

const part2Topics = [
  "Тригонометрические уравнения (задание 13)",
  "Производная и задачи на экстремум (задание 14)",
  "Стереометрия: тела и объёмы (задание 15)",
  "Финансовая задача - кредиты и вклады (задание 16)",
  "Планиметрия: доказательства и расчёты (задание 17)",
  "Показательные и логарифмические уравнения (задание 18)",
  "Задача с параметром (задание 19)",
];

const howItWorksItems = [
  {
    number: "1",
    title: "Онлайн-доска",
    text: "Занятие проходит на интерактивной доске. У каждого ученика свой холст: решаете задачи прямо в браузере, преподаватель видит работу каждого в реальном времени.",
  },
  {
    number: "2",
    title: "Проверка ДЗ до урока",
    text: "Домашнее задание проверяется до начала занятия. На уроке разбираем только задачи с ошибками или те, по которым есть вопросы.",
  },
  {
    number: "3",
    title: "Запись каждого урока",
    text: "Все занятия записываются. Можно пересмотреть объяснение в любое время - удобно перед пробниками и в период итогового повторения.",
  },
  {
    number: "4",
    title: "Таблица прогресса",
    text: "По каждому из 19 заданий профильного ЕГЭ ведётся отдельный счётчик. Видно, что уже отработано, а какие темы ещё требуют внимания.",
  },
  {
    number: "5",
    title: "Отчёты родителям",
    text: "Родители получают регулярные отчёты: что прошли, насколько вырос балл, что планируем дальше. Прозрачный контроль без дополнительных звонков.",
  },
  {
    number: "6",
    title: "Вопросы в любое время",
    text: "Между занятиями можно задать вопрос: что-то не поняли на уроке или застряли на домашнем задании - разберём в чате.",
  },
];

const whenToStartItems = [
  {
    when: "10 класс",
    subtext: "Идеально",
    colorBg: "bg-green-50",
    colorBorder: "border-green-200",
    colorText: "text-green-700",
    text: "Полтора года на проработку всей программы. Первый год - база и понимание, второй - сложные задачи второй части и пробники. Потолок результата - самый высокий.",
  },
  {
    when: "11 класс, сентябрь",
    subtext: "Стандартно",
    colorBg: "bg-blue-50",
    colorBorder: "border-blue-200",
    colorText: "text-blue-700",
    text: "Год занятий 2 раза в неделю. Реально выйти на 80+ баллов. Нужны дисциплина и регулярность: каждый пропуск обходится дороже, чем при старте в 10 классе.",
  },
  {
    when: "После декабря",
    subtext: "Поздно, но можно",
    colorBg: "bg-orange-50",
    colorBorder: "border-orange-200",
    colorText: "text-orange-700",
    text: "Полгода - меньше времени на проработку. Делаем акцент на задания первой части и 1-2 задания второй. Реалистичная цель: 60-75 баллов при регулярных занятиях.",
  },
];

export default function EgeProfilPage() {
  const telegramMessage =
    "Здравствуйте! Интересует подготовка к ЕГЭ по профильной математике.";

  const avgScore = clientData.results.average_score_last_season
    .toString()
    .replace(".", ",");
  const studentsLast = clientData.results.students_last_season_count;
  const students100 = clientData.results.ege_100_count;
  const students90plus = clientData.results.ege_90_plus_count;
  const yearsTeaching = clientData.credentials.years_teaching_total;
  const studentsTotal = clientData.results.students_total_career;

  const profileIndividual = servicesData.services.find(
    (s) => s.id === "ege-profile-individual"
  );
  const profileGroup = servicesData.services.find(
    (s) => s.id === "ege-profile-group"
  );
  const priceIndividual =
    profileIndividual && "price_per_60min_rub" in profileIndividual
      ? (profileIndividual.price_per_60min_rub as number)
      : 5000;
  const priceGroup =
    profileGroup && "price_per_60min_rub" in profileGroup
      ? (profileGroup.price_per_60min_rub as number)
      : 1660;

  const individualIncludes = profileIndividual?.what_included ?? [];
  const groupIncludes = profileGroup?.what_included ?? [];

  return (
    <>
      <ServiceSchema
        name="Подготовка к ЕГЭ по профильной математике онлайн"
        description={`Онлайн-занятия по профильной математике с действующим экспертом ЕГЭ. Мини-группы 3-5 человек и индивидуальные занятия. Средний балл учеников ЕГЭ-2026: ${avgScore}.`}
        url="/ege/profil"
        price={priceGroup.toString()}
        priceCurrency="RUB"
      />
      <FAQSchema items={faqItems} />
      <BreadcrumbSchema
        items={[
          { name: "Главная", href: "/" },
          { name: "Профильная математика ЕГЭ", href: "/ege/profil" },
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
            <li className="text-brand-text font-medium" aria-current="page">
              ЕГЭ профиль
            </li>
          </ol>
        </nav>

        {/* Hero */}
        <section className="bg-brand-dark text-white py-16 sm:py-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8" data-animate>
            <div className="max-w-3xl">
              <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight mb-6">
                Подготовка к ЕГЭ по профильной математике
              </h1>
              <p className="text-white/80 text-lg sm:text-xl leading-relaxed mb-8">
                Онлайн-занятия по профильной математике с действующим экспертом
                ЕГЭ - преподавателем, который сам сдавал профильный экзамен на
                100 и 98 баллов. Доступно из любого города России: занятия на
                онлайн-доске, никуда ехать не нужно. В ЕГЭ-2026 средний балл{" "}
                {studentsLast} учеников составил {avgScore}: {students100}{" "}
                сдали на 100 баллов, {students90plus} набрали 90 и выше.
                Форматы: индивидуально или в мини-группе 3-5 человек от{" "}
                {priceGroup.toLocaleString("ru-RU")} руб./60 мин.
              </p>

              {/* Stats row */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-10">
                {[
                  { value: avgScore, label: "средний балл ЕГЭ-2026" },
                  {
                    value: studentsLast.toString(),
                    label: "учеников в последнем сезоне",
                  },
                  {
                    value: students100.toString(),
                    label: "стобалльника в ЕГЭ-2026",
                  },
                  {
                    value: `${yearsTeaching} лет`,
                    label: "преподаёт математику",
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

        {/* Section 1: Program */}
        <section className="py-14 sm:py-16 bg-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8" data-animate>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-brand-dark mb-4">
              Что разбираем на занятиях по профильной математике ЕГЭ
            </h2>
            <p className="text-brand-text-muted text-lg mb-8 max-w-3xl leading-relaxed">
              Профильный ЕГЭ по математике состоит из двух частей: задания 1-12
              с кратким ответом и задания 13-19 с развёрнутым решением. Вторая
              часть даёт больше половины первичных баллов - именно на неё
              направлено основное внимание в подготовке к профильному ЕГЭ.
            </p>
            <div className="grid sm:grid-cols-2 gap-8">
              <div className="bg-brand-surface rounded-2xl p-6 border border-brand-border">
                <h3 className="font-heading text-lg font-bold text-brand-dark mb-3">
                  Первая часть - задания 1-12
                </h3>
                <p className="text-brand-text-muted text-sm mb-4 leading-relaxed">
                  Базовые и повышенные задачи, каждая решается за 2-5 минут.
                  Цель - закрыть все 12 заданий первой части без ошибок.
                </p>
                <ul className="space-y-2.5">
                  {part1Topics.map((topic) => (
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
              <div className="bg-brand-surface-accent rounded-2xl p-6 border border-orange-100">
                <h3 className="font-heading text-lg font-bold text-brand-dark mb-3">
                  Вторая часть - задания 13-19
                </h3>
                <p className="text-brand-text-muted text-sm mb-4 leading-relaxed">
                  Задачи повышенной и высокой сложности с развёрнутым решением.
                  Здесь разница между 60 и 90 баллами по ЕГЭ профиль.
                </p>
                <ul className="space-y-2.5">
                  {part2Topics.map((topic) => (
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
            <p className="text-brand-text-muted text-sm mt-6 max-w-3xl leading-relaxed">
              На каждом занятии разбираем задания из банка ФИПИ и авторских
              материалов. Тема выбирается по таблице прогресса: работаем над
              тем, что слабее всего на текущий момент. Подробнее о методике -
              на странице{" "}
              <Link
                href="/o-repetitore"
                className="text-brand-primary hover:text-brand-primary-hover transition-colors font-medium"
              >
                Об Артёме
              </Link>
              .
            </p>
            <p className="text-brand-text-muted text-sm mt-4 max-w-2xl">
              Описание каждого из 19 заданий с темой, баллами и уровнем сложности -{" "}
              <Link
                href="/ege/zadaniya"
                className="text-brand-primary hover:text-brand-primary-hover font-medium transition-colors"
              >
                разборы всех 19 заданий профильного ЕГЭ
              </Link>
              .
            </p>
            <p className="text-brand-text-muted text-sm mt-3 max-w-2xl">
              Разборы тем по разделам (логарифмы, тригонометрия, производная,
              метод рационализации и другие) -{" "}
              <Link
                href="/ege/temy"
                className="text-brand-primary hover:text-brand-primary-hover font-medium transition-colors"
              >
                каталог тем профильного ЕГЭ по математике
              </Link>
              .
            </p>
          </div>
        </section>

        {/* Section 2: Formats and Prices */}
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
                    message="Здравствуйте! Интересует индивидуальная подготовка к ЕГЭ профиль."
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
                    message="Здравствуйте! Интересует подготовка к ЕГЭ профиль в мини-группе."
                    variant="primary"
                    size="md"
                    className="w-full justify-center"
                  />
                </div>
              </div>
            </div>
            <p className="text-brand-text-muted text-sm mt-6 max-w-2xl leading-relaxed">
              Пробный урок бесплатный. Оплата картой. Длительность занятия
              ученик выбирает сам: 60, 90 или 120 мин. Цена всегда указывается
              за 60 мин. Скидок за абонемент нет. Подробнее -{" "}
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

        {/* Section 3: How lessons work */}
        <section className="py-14 sm:py-16 bg-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8" data-animate>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-brand-dark mb-8">
              Как проходят онлайн-занятия по математике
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

        {/* Section 4: About teacher */}
        <section className="py-14 sm:py-16 bg-brand-surface">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8" data-animate>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-brand-dark mb-8">
              Кто ведёт занятия по профильной математике
            </h2>
            <div className="flex flex-col sm:flex-row gap-8 items-start">
              <div className="shrink-0">
                <Image
                  src={siteConfig.images.portrait_formal}
                  alt="Артём Чернов - преподаватель профильной математики ЕГЭ, действующий эксперт ЕГЭ"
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
                      text: "Проверяет экзаменационные работы участников ЕГЭ. Знает, как оцениваются задания второй части, и учит оформлять решения именно так, как этого ждут проверяющие.",
                    },
                    {
                      title:
                        "Сам сдавал профильную математику на 100 и 98 баллов",
                      text: "Два раза проходил профильный ЕГЭ и оба раза получил максимальный или близкий к нему результат. Знает материал изнутри.",
                    },
                    {
                      title:
                        "Призёр Всероссийской олимпиады по математике (2020)",
                      text: "Глубокое понимание математики выходит за рамки ЕГЭ. Это позволяет объяснять одну и ту же тему с разных сторон, пока не придёт понимание.",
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
                    Подробнее об Артёме и его подходе к подготовке &rarr;
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 5: When to start */}
        <section className="py-14 sm:py-16 bg-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8" data-animate>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-brand-dark mb-8">
              Когда начинать подготовку к профильному ЕГЭ по математике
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
              Индивидуальный план составляется на пробном уроке: учитываем
              текущий уровень знаний, сколько времени до экзамена и какой балл
              нужен для поступления. Результаты учеников за прошлый сезон - на
              странице{" "}
              <Link
                href="/otzyvy"
                className="text-brand-primary hover:text-brand-primary-hover transition-colors font-medium"
              >
                Отзывы
              </Link>
              .
            </p>
          </div>
        </section>

        {/* Section 6: FAQ */}
        <section className="py-14 sm:py-16 bg-brand-surface">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8" data-animate>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-brand-dark mb-8">
              Частые вопросы о подготовке к ЕГЭ по профильной математике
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
              Разберём одну тему, оценим уровень знаний и составим план
              подготовки к профильной математике ЕГЭ. Без обязательств.
            </p>
            <a
              href={getTelegramCTAUrl(telegramMessage)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Записаться на пробный урок - Telegram @${TELEGRAM_USERNAME}`}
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
