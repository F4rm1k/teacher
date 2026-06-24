import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { siteConfig, clientData } from "@/lib/site";
import ContactCTA from "@/components/contact/ContactCTA";
import FAQSchema from "@/components/seo/FAQSchema";
import BreadcrumbSchema from "@/components/seo/BreadcrumbSchema";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import FAQAccordion from "@/components/ui/FAQAccordion";

const SITE_URL = siteConfig.brand.site_url ?? "https://example.com";
const PAGE_URL = `${SITE_URL}/voprosy`;

export const metadata: Metadata = {
  title: {
    absolute:
      "Частые вопросы о подготовке к ЕГЭ по математике | Артём Чернов",
  },
  description:
    "Ответы на частые вопросы о занятиях с репетитором по математике ЕГЭ онлайн: формат, стоимость, прогресс, пробный урок. Пишите в Telegram @l4gh7.",
  alternates: {
    canonical: PAGE_URL,
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Частые вопросы о занятиях по математике ЕГЭ | Артём Чернов",
    description:
      "Как проходят занятия онлайн, мини-группы или индивидуально, стоимость, пробный урок, прогресс учеников. Действующий эксперт ЕГЭ, средний балл учеников 86,8.",
    url: PAGE_URL,
    siteName: "Артём Чернов - репетитор по математике",
    locale: "ru_RU",
    type: "website",
    images: [
      {
        url: `${SITE_URL}/opengraph-image`,
        width: 1200,
        height: 630,
        alt: "Артём Чернов - ответы на частые вопросы о занятиях по математике ЕГЭ",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Частые вопросы о занятиях по математике ЕГЭ | Артём Чернов",
    description:
      "Как проходят занятия онлайн, стоимость, пробный урок. Эксперт ЕГЭ, средний балл учеников 86,8.",
    images: [
      {
        url: `${SITE_URL}/opengraph-image`,
        alt: "Артём Чернов - ответы на частые вопросы о занятиях по математике ЕГЭ",
      },
    ],
  },
  other: {
    "theme-color": siteConfig.brand.colors.primary,
  },
};

const faqFormat = [
  {
    question: "Как проходят занятия онлайн?",
    answer:
      "Занятия проходят на интерактивной онлайн-доске: у каждого ученика свой личный холст, где он решает задачи и делает заметки. Артём объясняет материал, разбирает ошибки и комментирует решения в реальном времени. Видеосвязь плюс онлайн-доска - это полноценный урок, не хуже офлайн.",
  },
  {
    question: "Чем мини-группа отличается от индивидуальных занятий?",
    answer:
      "В мини-группе занимаются 3-5 человек. У каждого участника свой холст на доске: каждый решает задачи самостоятельно, Артём проверяет каждого и разбирает типичные ошибки всей группы. Групповые занятия заметно дешевле: 1 660 руб./60 мин. против 5 000 руб./60 мин. индивидуально. При этом качество разбора не снижается за счёт малого состава.",
  },
  {
    question: "Как часто проходят занятия?",
    answer:
      "Стандартная частота - 2 раза в неделю. Это оптимальный ритм: достаточно, чтобы материал усваивался без перегрузки, и ученик успевает выполнить домашнее задание между уроками.",
  },
  {
    question: "С учениками какого класса работает Артём?",
    answer:
      "Занятия проводятся с учениками 10 и 11 классов для подготовки к ЕГЭ по математике - профильный или базовый уровень. Чем раньше начать подготовку, тем больше времени на проработку сложных тем.",
  },
  {
    question: "Подходит ли подготовка ученикам с низким стартовым уровнем?",
    answer:
      "Да. Артём работает с учениками любого стартового уровня - и с теми, кто сдавал пробник на 30-40 баллов, и с теми, кто нацелен на 90+. На пробном уроке разберём текущий уровень и определим, с каких тем начинать подготовку.",
  },
];

const faqPricing = [
  {
    question: "Сколько стоит занятие?",
    answer:
      "Индивидуальное занятие - 5 000 руб./60 мин. Занятие в мини-группе (3-5 человек) - 1 660 руб./60 мин. Стоимость одинакова для профильного и базового ЕГЭ.",
  },
  {
    question: "Как оплачиваются занятия?",
    answer:
      "Оплата картой. Схема и момент оплаты обговариваются на пробном уроке.",
  },
  {
    question: "Есть ли скидки или абонементы?",
    answer:
      "Скидок за абонемент нет. Занятия оплачиваются по факту, без скрытых условий.",
  },
  {
    question: "Можно ли заключить договор?",
    answer: "Да, договор составляется по запросу.",
  },
];

const faqTrial = [
  {
    question: "Что такое пробный урок и сколько он стоит?",
    answer:
      "Первый пробный урок - бесплатный. На нём знакомимся, разбираем текущий уровень знаний ученика, обсуждаем цели (профиль или база, целевой балл), выбираем формат (индивидуально или в группе) и согласовываем расписание.",
  },
  {
    question: "Что происходит на пробном уроке?",
    answer:
      "Артём задаёт несколько задач, чтобы понять стартовый уровень, объясняет, по какому плану будет строиться подготовка, и отвечает на все вопросы - по программе, по формату занятий, по условиям оплаты и переносов. Пробный урок ни к чему не обязывает: если что-то не подошло, просто не продолжаем.",
  },
  {
    question: "Как записаться на пробный урок?",
    answer:
      "Напишите в Telegram @l4gh7. Артём ответит в течение дня и предложит удобное время.",
  },
];

const faqProgress = [
  {
    question: "Как родители могут следить за прогрессом ребёнка?",
    answer:
      "Артём ведёт таблицу прогресса по заданиям ЕГЭ для каждого ученика и регулярно даёт отчёты по динамике. Все занятия записываются - можно пересмотреть любой урок в удобное время.",
  },
  {
    question: "Что входит в занятие помимо урока?",
    answer:
      "Перед каждым уроком Артём проверяет домашнее задание. На занятии - разбор ошибок из ДЗ плюс новый материал. После урока - задание на дом с объяснением. Записи всех занятий доступны всегда.",
  },
  {
    question: "Каких результатов достигают ученики?",
    answer:
      "ЕГЭ-2026: 56 учеников, средний балл 86,8. 16 учеников получили 90 и выше, двое написали на 100 баллов. Минимальный результат - 64 балла. За 6 лет подготовлено более 300 учеников. Выпускники поступили в МГУ, НИУ ВШЭ, МГТУ им. Баумана и другие ведущие вузы.",
  },
];

const faqTech = [
  {
    question: "Что нужно для онлайн-занятий технически?",
    answer:
      "Компьютер или ноутбук с браузером и стабильным интернетом. Никаких дополнительных программ устанавливать не нужно: онлайн-доска работает прямо в браузере. Ссылку на занятие Артём присылает заранее.",
  },
  {
    question: "Нужен ли графический планшет?",
    answer:
      "Нет. Задачи можно выполнять с помощью мыши или клавиатуры на онлайн-доске. Если у ученика есть графический планшет - так удобнее, но это не обязательное требование.",
  },
];

const allFaqItems = [
  ...faqFormat,
  ...faqPricing,
  ...faqTrial,
  ...faqProgress,
  ...faqTech,
];

export default function VoprosyPage() {
  return (
    <>
      <FAQSchema items={allFaqItems} />
      <BreadcrumbSchema
        items={[
          { name: "Главная", href: "/" },
          { name: "Частые вопросы", href: "/voprosy" },
        ]}
      />
      <Header />
      <main id="main-content">
        {/* Hero */}
        <section className="bg-brand-surface py-12 md:py-16">
          <div
            className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8"
            data-animate
          >
            <nav aria-label="Путь к странице" className="mb-6">
              <ol className="flex flex-wrap items-center gap-1.5 text-sm text-brand-text-muted">
                <li>
                  <Link
                    href="/"
                    className="hover:text-brand-primary transition-colors"
                  >
                    Главная
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li
                  className="text-brand-primary font-medium"
                  aria-current="page"
                >
                  Частые вопросы
                </li>
              </ol>
            </nav>
            <h1 className="font-heading font-bold text-3xl md:text-4xl text-brand-dark mb-4 leading-tight">
              Частые вопросы о подготовке к ЕГЭ по математике
            </h1>
            <p className="text-brand-text-muted text-lg leading-relaxed mb-8">
              Ответы на вопросы, которые родители и ученики задают чаще
              всего: как проходят занятия онлайн с репетитором по математике,
              сколько стоит, что нужно для старта и как отслеживать прогресс.
            </p>
            <ContactCTA
              label="Записаться на пробный урок"
              message="Здравствуйте! Хочу записаться на пробный урок по математике."
              size="md"
            />
          </div>
        </section>

        {/* Quick nav */}
        <section className="bg-brand-surface pb-8">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <nav aria-label="Разделы вопросов">
              <ul className="flex flex-wrap gap-2.5">
                {[
                  { href: "#format", label: "Формат занятий" },
                  { href: "#ceny", label: "Стоимость" },
                  { href: "#probnyj-urok", label: "Пробный урок" },
                  { href: "#progress", label: "Прогресс" },
                  { href: "#tehnika", label: "Техника" },
                ].map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      className="inline-block px-4 py-2 rounded-lg text-sm font-medium bg-white border border-brand-border text-brand-text-muted hover:text-brand-primary hover:border-brand-primary transition-colors"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </section>

        {/* Trust bar */}
        <section className="border-y border-brand-border bg-white py-5">
          <div
            className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8"
            data-animate
          >
            <ul className="flex flex-wrap justify-center gap-x-8 gap-y-3 text-sm text-brand-text-muted">
              {[
                "Действующий эксперт ЕГЭ по математике",
                "6 лет, 300+ учеников",
                "Средний балл ЕГЭ-2026: 86,8",
                "Пробный урок бесплатно",
              ].map((text) => (
                <li key={text} className="flex items-center gap-2">
                  <svg
                    className="text-brand-success shrink-0"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M20 6L9 17l-5-5" />
                  </svg>
                  {text}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Section: Формат занятий */}
        <section className="py-12 md:py-14 bg-white" id="format">
          <div
            className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8"
            data-animate
          >
            <h2 className="font-heading font-bold text-2xl md:text-3xl text-brand-dark mb-8">
              О формате занятий
            </h2>
            <FAQAccordion items={faqFormat} bgWhite={false} />
          </div>
        </section>

        {/* Section: Стоимость */}
        <section className="py-12 md:py-14 bg-brand-surface" id="ceny">
          <div
            className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8"
            data-animate
          >
            <h2 className="font-heading font-bold text-2xl md:text-3xl text-brand-dark mb-8">
              О стоимости и оплате
            </h2>
            <FAQAccordion items={faqPricing} bgWhite />
            <p className="mt-6 text-sm text-brand-text-muted">
              Полная информация о тарифах и условиях оплаты на странице{" "}
              <Link
                href="/tseny"
                className="text-brand-primary hover:underline font-medium"
              >
                Стоимость занятий
              </Link>
              .
            </p>
          </div>
        </section>

        {/* Section: Пробный урок */}
        <section className="py-12 md:py-14 bg-white" id="probnyj-urok">
          <div
            className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8"
            data-animate
          >
            <h2 className="font-heading font-bold text-2xl md:text-3xl text-brand-dark mb-8">
              О пробном уроке
            </h2>
            <FAQAccordion items={faqTrial} bgWhite={false} />
          </div>
        </section>

        {/* Section: Прогресс и результаты */}
        <section className="py-12 md:py-14 bg-brand-surface" id="progress">
          <div
            className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8"
            data-animate
          >
            <h2 className="font-heading font-bold text-2xl md:text-3xl text-brand-dark mb-8">
              О прогрессе и результатах
            </h2>
            <FAQAccordion items={faqProgress} bgWhite />
            <p className="mt-6 text-sm text-brand-text-muted">
              Реальные кейсы учеников с конкретными баллами и вузами на
              странице{" "}
              <Link
                href="/kejsy"
                className="text-brand-primary hover:underline font-medium"
              >
                Результаты учеников
              </Link>
              .
            </p>
          </div>
        </section>

        {/* Section: Техника */}
        <section className="py-12 md:py-14 bg-white" id="tehnika">
          <div
            className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8"
            data-animate
          >
            <h2 className="font-heading font-bold text-2xl md:text-3xl text-brand-dark mb-8">
              Технические требования
            </h2>
            <FAQAccordion items={faqTech} bgWhite={false} />
          </div>
        </section>

        {/* Tutor card */}
        <section className="py-12 md:py-14 bg-brand-surface">
          <div
            className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8"
            data-animate
          >
            <div className="bg-white rounded-2xl border border-brand-border p-6 md:p-8 flex flex-col sm:flex-row gap-6 items-start">
              <Image
                src={siteConfig.images.portrait_smiling}
                alt="Артём Чернов - репетитор по математике ЕГЭ онлайн"
                width={96}
                height={96}
                className="rounded-xl object-cover shrink-0"
              />
              <div>
                <p className="font-heading font-bold text-xl text-brand-dark mb-1">
                  {clientData.brand.person_full_name}
                </p>
                <p className="text-brand-accent font-medium text-sm mb-3">
                  Действующий эксперт ЕГЭ по математике
                </p>
                <p className="text-brand-text-muted text-sm leading-relaxed mb-4">
                  6 лет подготовки к ЕГЭ. Сам сдал профильную математику на
                  100 и 98 баллов. Призёр Всероссийской олимпиады по
                  математике (2020). ЕГЭ-2026: 56 учеников, средний балл
                  86,8.
                </p>
                <Link
                  href="/o-repetitore"
                  className="text-brand-primary hover:underline text-sm font-medium"
                >
                  Подробнее об Артёме
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="py-14 md:py-16 bg-brand-dark text-white">
          <div
            className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
            data-animate
          >
            <h2 className="font-heading font-bold text-2xl md:text-3xl mb-4">
              Остался вопрос, которого нет в списке?
            </h2>
            <p className="text-white/70 text-lg leading-relaxed mb-8">
              Напишите в Telegram - Артём ответит в течение дня. А ещё можно
              сразу записаться на бесплатный пробный урок и задать все
              вопросы лично.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <ContactCTA
                label="Написать в Telegram"
                message="Здравствуйте! У меня есть вопрос о занятиях по математике."
                size="lg"
                variant="primary"
              />
              <Link
                href="/ege/profil"
                className="inline-flex items-center justify-center px-8 py-4 text-lg font-body font-medium rounded-lg border border-white/30 text-white hover:bg-white/10 transition-colors focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-brand-dark"
              >
                Подготовка к ЕГЭ профиль
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
