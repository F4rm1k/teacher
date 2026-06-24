import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  siteConfig,
  clientData,
  TELEGRAM_URL,
  TELEGRAM_USERNAME,
  AVITO_URL,
} from "@/lib/site";
import ContactCTA from "@/components/contact/ContactCTA";
import JsonLd from "@/components/seo/JsonLd";
import FAQSchema from "@/components/seo/FAQSchema";
import BreadcrumbSchema from "@/components/seo/BreadcrumbSchema";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import FAQAccordion from "@/components/ui/FAQAccordion";
import { GraduationCap, FileText, ClipboardCheck, Trophy, Star } from "lucide-react";

const SITE_URL = siteConfig.brand.site_url ?? "https://example.com";
const PAGE_URL = `${SITE_URL}/o-repetitore`;

export const metadata: Metadata = {
  title: "Артём Чернов - репетитор по математике и эксперт ЕГЭ",
  description:
    "Артём Чернов - репетитор по математике, действующий эксперт ЕГЭ, призёр ВсОШ. Сдавал профильную математику на 100 и 98. Пробный урок бесплатно в Telegram.",
  alternates: {
    canonical: PAGE_URL,
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Артём Чернов: репетитор по математике и действующий эксперт ЕГЭ",
    description:
      "Действующий эксперт ЕГЭ, сдавал профильную на 100 и 98, призёр ВсОШ. ЕГЭ-2026: 56 учеников, средний балл 86,8, 2 стобалльника. Пробный урок бесплатно.",
    url: PAGE_URL,
    siteName: "Артём Чернов - репетитор по математике",
    locale: "ru_RU",
    type: "website",
    images: [
      {
        url: `${SITE_URL}/opengraph-image`,
        width: 1200,
        height: 630,
        alt: "Артём Чернов, репетитор по математике и действующий эксперт ЕГЭ",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Артём Чернов: репетитор по математике и действующий эксперт ЕГЭ",
    description:
      "Действующий эксперт ЕГЭ, сдавал профильную на 100 и 98. ЕГЭ-2026: средний балл 86,8. Пробный урок бесплатно.",
    images: [
      {
        url: `${SITE_URL}/opengraph-image`,
        alt: "Артём Чернов, репетитор по математике и действующий эксперт ЕГЭ",
      },
    ],
  },
  other: {
    "theme-color": siteConfig.brand.colors.primary,
  },
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: clientData.brand.person_full_name,
  givenName: "Артём",
  familyName: "Чернов",
  jobTitle: "Репетитор по математике, действующий эксперт ЕГЭ",
  description:
    "Репетитор по математике с 2020 года. Действующий эксперт ЕГЭ по математике. Призёр Всероссийской олимпиады по математике 2020 года. Сдавал профильную математику на 100 и 98 баллов.",
  url: PAGE_URL,
  image: `${SITE_URL}${siteConfig.images.hero_about}`,
  sameAs: siteConfig.social.sameAs.filter(Boolean),
  knowsAbout: [
    "Профильная математика ЕГЭ",
    "Базовая математика ЕГЭ",
    "Подготовка к экзаменам по математике",
    "Методика преподавания математики",
  ],
  hasCredential: [
    {
      "@type": "EducationalOccupationalCredential",
      name: "Бакалавр экономики",
      credentialCategory: "degree",
      recognizedBy: {
        "@type": "EducationalOrganization",
        name: "Финансовый университет при Правительстве РФ",
      },
      dateCreated: "2024",
    },
    {
      "@type": "EducationalOccupationalCredential",
      name: "Учитель математики",
      credentialCategory: "professionalDegree",
      recognizedBy: {
        "@type": "Organization",
        name: "ЧОУ ДПО Академия ПК и ПП",
      },
      dateCreated: "2024",
    },
    {
      "@type": "EducationalOccupationalCredential",
      name: "Подготовка экспертов по проверке экзаменационных работ ЕГЭ по математике",
      credentialCategory: "certificate",
      recognizedBy: {
        "@type": "Organization",
        name: "ЧОУ ДПО Академия ПК и ПП",
      },
      dateCreated: "2024",
    },
  ],
  award: [
    "Призёр Всероссийской олимпиады школьников по математике (2020)",
    "ЕГЭ по профильной математике: 100 баллов",
    "ЕГЭ по профильной математике: 98 баллов",
  ],
  worksFor: {
    "@type": "EducationalOrganization",
    name: "Артём Чернов - онлайн-занятия по математике",
    url: SITE_URL,
  },
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "Запись на занятие",
    url: TELEGRAM_URL,
    availableLanguage: "Russian",
  },
};

const faqItems = [
  {
    question: "Почему стоит выбрать репетитора, а не онлайн-школу?",
    answer:
      "В крупной онлайн-школе группы достигают 15-30 человек, преподаватель физически не может уследить за каждым. У Артёма группы 3-5 человек: проверка домашних заданий персонально до урока, таблица прогресса по каждому из 19 заданий, еженедельные отчёты родителям. Качество сопровождения сопоставимо с индивидуальными занятиями, а цена в 3 раза ниже.",
  },
  {
    question: "Почему Артём ведёт мини-группы, а не только индивидуальные уроки?",
    answer:
      "Мини-группа 3-5 человек - это основной формат. В онлайне на доске каждый ученик решает задачи самостоятельно на своём холсте: нет эффекта «подглядывания». Артём видит работу каждого в реальном времени и разбирает ошибки сразу. Плюс - ученики видят ошибки друг друга, это ускоряет усвоение. Индивидуально - тоже доступно, если ученик предпочитает.",
  },
  {
    question: "Что значит, что Артём - действующий эксперт ЕГЭ?",
    answer:
      "Артём проверяет реальные экзаменационные работы участников ЕГЭ по математике. Он знает, за что конкретно снимают баллы в заданиях второй части, как правильно оформлять решение, какие формулировки принимаются, а какие нет. Это напрямую влияет на подготовку: ученики знают критерии оценивания изнутри.",
  },
  {
    question: "Какой опыт у Артёма в подготовке к ЕГЭ?",
    answer:
      "Артём репетиторствует с 2020 года, преподаёт математику 6 лет. За карьеру подготовил 300+ учеников. ЕГЭ-2026: 56 учеников, средний балл 86,8; 16 человек набрали 90 и более баллов, 2 ученика сдали на 100. Ученики поступили в МГУ, НИУ ВШЭ, МГТУ им. Баумана, НГУ и другие вузы.",
  },
  {
    question: "Как проходит пробный урок?",
    answer:
      "Бесплатно. Разберём одну тему из программы, оценим текущий уровень и наметим план подготовки. Никаких обязательств - если формат не подойдёт, просто не продолжаем. Запись - через Telegram.",
  },
];

const credentials = [
  {
    Icon: GraduationCap,
    color: "text-brand-primary",
    title: "Финансовый университет при Правительстве РФ",
    subtitle: "Бакалавр экономики, 2020-2024",
  },
  {
    Icon: FileText,
    color: "text-brand-primary",
    title: "Профессиональная переподготовка: «Учитель математики»",
    subtitle: "ЧОУ ДПО «Академия ПК и ПП», 2024",
  },
  {
    Icon: ClipboardCheck,
    color: "text-brand-primary",
    title: "Повышение квалификации: «Подготовка экспертов ЕГЭ по математике»",
    subtitle: "ЧОУ ДПО «Академия ПК и ПП», 2024",
  },
  {
    Icon: Trophy,
    color: "text-brand-accent",
    title: "Призёр Всероссийской олимпиады по математике",
    subtitle: "2020 год",
  },
  {
    Icon: Star,
    color: "text-brand-accent",
    title: "Сдавал профильную математику на 100 и 98 баллов",
    subtitle: "Знает каждое задание на личном опыте",
  },
];

const methodBlocks = [
  {
    num: "01",
    title: "Понимание вместо зубрёжки",
    text: "Каждое задание разбирается через суть: что именно проверяет задача и почему метод работает именно так. Без механического запоминания шаблонов.",
  },
  {
    num: "02",
    title: "Разбор домашних заданий до урока",
    text: "Артём проверяет ДЗ перед занятием лично. На уроке не тратится время на «а кто сделал?» - сразу разбираются конкретные ошибки.",
  },
  {
    num: "03",
    title: "Таблица прогресса по 19 заданиям",
    text: "Каждый ученик видит, на каком уровне он находится по каждому из 19 заданий профильного ЕГЭ. Родители получают еженедельный отчёт.",
  },
  {
    num: "04",
    title: "Записи всех занятий",
    text: "Каждый урок записывается. Можно пересмотреть разбор задачи, которую не успел записать, или вернуться к теме после болезни.",
  },
];

const ege2026Stats = [
  { value: "56", label: "учеников сдавали ЕГЭ-2026" },
  { value: "86,8", label: "средний балл" },
  { value: "16", label: "человек набрали 90 и более баллов" },
  { value: "2", label: "стобалльника" },
];

export default function AboutPage() {
  const videoLong = clientData.results.video_testimonials.long_version_url;
  const videoShort = clientData.results.video_testimonials.short_version_url;
  const universities = clientData.results.universities_admitted_to;

  return (
    <>
      <JsonLd data={personSchema} />
      <FAQSchema items={faqItems} />
      <BreadcrumbSchema
        items={[
          { name: "Главная", href: "/" },
          { name: "О репетиторе", href: "/o-repetitore" },
        ]}
      />
      <Header />
      <main id="main-content">

        {/* BREADCRUMB */}
        <nav
          aria-label="Навигация по сайту"
          className="bg-brand-surface border-b border-brand-border"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
            <ol className="flex items-center gap-2 text-sm font-body text-brand-text-muted flex-wrap">
              <li>
                <Link href="/" className="hover:text-brand-primary transition-colors">
                  Главная
                </Link>
              </li>
              <li aria-hidden="true" className="text-brand-border">
                /
              </li>
              <li className="text-brand-dark font-medium">О репетиторе</li>
            </ol>
          </div>
        </nav>

        {/* HERO */}
        <section className="bg-brand-surface py-14 md:py-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8" data-animate>
            <div className="grid md:grid-cols-2 gap-10 items-center">
              <div className="order-2 md:order-1">
                <h1 className="font-heading font-bold text-3xl md:text-4xl lg:text-5xl text-brand-dark leading-tight mb-5">
                  Артём Чернов: репетитор по математике и действующий эксперт ЕГЭ
                </h1>
                <p className="font-body text-lg text-brand-text-muted mb-6 leading-relaxed">
                  Репетитор по математике с 2020 года. Готовлю учеников 10-11 классов к ЕГЭ по профильной и базовой математике онлайн, по всей России. Действующий эксперт ЕГЭ: проверяю экзаменационные работы и знаю критерии оценивания изнутри. За карьеру - 300+ учеников. ЕГЭ-2026: средний балл 86,8.
                </p>
                <div className="flex flex-col sm:flex-row gap-3">
                  <ContactCTA
                    label="Записаться на пробный урок"
                    message="Здравствуйте! Хочу записаться на пробный урок по математике."
                    size="lg"
                  />
                  <Link
                    href="/otzyvy"
                    className="inline-flex items-center justify-center px-8 py-4 text-lg font-body font-medium rounded-lg border border-brand-border text-brand-text hover:bg-white transition-colors"
                  >
                    Отзывы учеников
                  </Link>
                </div>
                <p className="mt-3 text-sm text-brand-text-muted font-body">
                  Пробный урок бесплатный. Без давления и без обязательств.
                </p>
              </div>
              <div className="order-1 md:order-2 flex justify-center">
                <div className="relative w-64 h-80 md:w-80 md:h-96 rounded-2xl overflow-hidden shadow-lg">
                  <Image
                    src={siteConfig.images.hero_about}
                    alt="Артём Чернов, репетитор по математике для подготовки к ЕГЭ"
                    fill
                    sizes="(max-width: 768px) 256px, 320px"
                    className="object-cover object-top"
                    priority
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CREDENTIALS */}
        <section className="py-14 md:py-16 bg-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8" data-animate>
            <h2 className="font-heading font-bold text-2xl md:text-3xl text-brand-dark mb-10 text-center">
              Образование и квалификация репетитора
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-4xl mx-auto">
              {credentials.map((item) => (
                <div
                  key={item.title}
                  className="flex gap-4 p-5 rounded-xl border border-brand-border bg-brand-surface"
                >
                  <item.Icon className={`w-5 h-5 shrink-0 mt-0.5 ${item.color}`} aria-hidden="true" />
                  <div>
                    <p className="font-heading font-bold text-sm text-brand-dark leading-snug mb-1">
                      {item.title}
                    </p>
                    <p className="font-body text-xs text-brand-text-muted leading-relaxed">
                      {item.subtitle}
                    </p>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-8 grid md:grid-cols-2 gap-6 max-w-2xl mx-auto">
              <div className="relative aspect-[4/3] rounded-xl overflow-hidden border border-brand-border">
                <Image
                  src={siteConfig.images.diploma_university}
                  alt="Диплом бакалавра Финансового университета при Правительстве РФ - Артём Чернов"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <div className="relative aspect-[4/3] rounded-xl overflow-hidden border border-brand-border">
                <Image
                  src={siteConfig.images.diploma_retraining}
                  alt="Диплом о профессиональной переподготовке - Учитель математики, Артём Чернов"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* EGE EXPERT */}
        <section className="py-14 md:py-16 bg-brand-surface">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8" data-animate>
            <div className="grid md:grid-cols-2 gap-10 items-center">
              <div className="flex justify-center order-2 md:order-1">
                <div className="relative w-64 h-72 md:w-72 md:h-80 rounded-2xl overflow-hidden shadow-md">
                  <Image
                    src={siteConfig.images.portrait_formal}
                    alt="Артём Чернов, действующий эксперт ЕГЭ по математике"
                    fill
                    sizes="(max-width: 768px) 256px, 288px"
                    className="object-cover object-top"
                  />
                </div>
              </div>
              <div className="order-1 md:order-2">
                <h2 className="font-heading font-bold text-2xl md:text-3xl text-brand-dark mb-5">
                  Действующий эксперт ЕГЭ по математике: что это значит на практике
                </h2>
                <div className="space-y-4 font-body text-brand-text-muted leading-relaxed">
                  <p>
                    Артём проверяет реальные экзаменационные работы участников ЕГЭ по математике. Это не почётное звание - это активная работа в период экзаменов.
                  </p>
                  <p>
                    Статус эксперта напрямую влияет на качество подготовки. Артём знает не просто «правильный ответ», а точно, как оформляется решение задания второй части: какие шаги нужны, чтобы не потерять ни одного балла по критериям, и какие типичные ошибки в оформлении снимают баллы у сильных учеников.
                  </p>
                  <p>
                    Ученики Артёма учатся писать работу так, как это видит эксперт - с правильной структурой аргументации и без потери баллов на технических ошибках.
                  </p>
                </div>
                <div className="mt-6 p-4 bg-brand-surface-accent rounded-xl border border-brand-accent/20">
                  <p className="font-body text-sm text-brand-dark leading-relaxed">
                    <strong>Ключевое преимущество:</strong> большинство репетиторов знают, как решить задачу. Артём дополнительно знает, как именно её нужно оформить, чтобы получить максимальный балл по критериям реального ЕГЭ.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* METHODOLOGY */}
        <section className="py-14 md:py-16 bg-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8" data-animate>
            <h2 className="font-heading font-bold text-2xl md:text-3xl text-brand-dark text-center mb-3">
              Методика подготовки к ЕГЭ по математике
            </h2>
            <p className="text-center font-body text-brand-text-muted mb-10 max-w-2xl mx-auto">
              Авторская система на понимание - не на механическое заучивание шаблонов. Каждый ученик разбирается в том, почему метод работает.
            </p>
            <div className="grid md:grid-cols-2 gap-6">
              {methodBlocks.map((block) => (
                <div
                  key={block.num}
                  className="flex gap-5 p-6 rounded-xl border border-brand-border"
                >
                  <span className="font-heading font-bold text-3xl text-brand-accent opacity-40 shrink-0 leading-none">
                    {block.num}
                  </span>
                  <div>
                    <h3 className="font-heading font-bold text-base text-brand-dark mb-2">
                      {block.title}
                    </h3>
                    <p className="font-body text-sm text-brand-text-muted leading-relaxed">
                      {block.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* HOW LESSONS WORK */}
        <section className="py-14 md:py-16 bg-brand-surface">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8" data-animate>
            <h2 className="font-heading font-bold text-2xl md:text-3xl text-brand-dark text-center mb-10">
              Как устроены занятия и что входит в программу
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto">
              <div className="bg-white rounded-xl p-6 border border-brand-border">
                <p className="font-heading font-bold text-brand-dark mb-2">Формат и онлайн-доска</p>
                <p className="font-body text-sm text-brand-text-muted leading-relaxed">
                  Только онлайн: мини-группы 3-5 человек или индивидуально. Онлайн-доска - у каждого ученика свой холст. Артём видит решение каждого в реальном времени. 2 раза в неделю, 60-120 мин на выбор.
                </p>
              </div>
              <div className="bg-white rounded-xl p-6 border border-brand-border">
                <p className="font-heading font-bold text-brand-dark mb-2">Домашние задания</p>
                <p className="font-body text-sm text-brand-text-muted leading-relaxed">
                  Проверяются лично до следующего урока. На занятии разбираются конкретные ошибки каждого ученика - без расплывчатых «посмотри ещё раз».
                </p>
              </div>
              <div className="bg-white rounded-xl p-6 border border-brand-border">
                <p className="font-heading font-bold text-brand-dark mb-2">Контроль прогресса</p>
                <p className="font-body text-sm text-brand-text-muted leading-relaxed">
                  Таблица прогресса по всем 19 заданиям профильного ЕГЭ. Записи каждого урока. Еженедельный отчёт родителям: на каком уровне ребёнок прямо сейчас по каждому типу задач.
                </p>
              </div>
              <div className="bg-white rounded-xl p-6 border border-brand-border">
                <p className="font-heading font-bold text-brand-dark mb-2">Программа</p>
                <p className="font-body text-sm text-brand-text-muted leading-relaxed">
                  Полный разбор всех заданий профильного или базового ЕГЭ. Авторские материалы. Регулярные пробные работы по формату реального экзамена.
                </p>
              </div>
              <div className="bg-white rounded-xl p-6 border border-brand-border">
                <p className="font-heading font-bold text-brand-dark mb-2">Связь вне уроков</p>
                <p className="font-body text-sm text-brand-text-muted leading-relaxed">
                  Вопрос по задаче вне урока - через Telegram. Артём отвечает в рабочее время. Без формализма.
                </p>
              </div>
              <div className="bg-white rounded-xl p-6 border border-brand-border">
                <p className="font-heading font-bold text-brand-dark mb-2">Технические требования</p>
                <p className="font-body text-sm text-brand-text-muted leading-relaxed">
                  Ноутбук или компьютер, мышка, микрофон. Никаких сложных программ - всё работает в браузере.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* STATS ЕГЭ-2026 */}
        <section className="py-14 md:py-16 bg-brand-dark text-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8" data-animate>
            <h2 className="font-heading font-bold text-2xl md:text-3xl text-center mb-3">
              Результаты учеников ЕГЭ-2026
            </h2>
            <p className="text-center text-white/60 font-body mb-10 max-w-xl mx-auto">
              Реальные данные. Среди 56 учеников, сдававших ЕГЭ по математике в 2026 году.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center mb-10">
              {ege2026Stats.map((stat) => (
                <div key={stat.label}>
                  <p className="font-heading font-bold text-4xl md:text-5xl text-brand-success mb-1">
                    {stat.value}
                  </p>
                  <p className="font-body text-sm text-white/60">{stat.label}</p>
                </div>
              ))}
            </div>
            <div className="border-t border-white/10 pt-8 text-center">
              <p className="font-body text-white/60 text-sm mb-4">
                Ученики поступили в:
              </p>
              <div className="flex flex-wrap justify-center gap-x-8 gap-y-2">
                {universities.map((uni) => (
                  <span
                    key={uni}
                    className="font-heading font-bold text-white text-lg"
                  >
                    {uni}
                  </span>
                ))}
                <span className="font-body text-white/50 text-base">
                  и другие ведущие вузы России
                </span>
              </div>
              <p className="mt-6 text-xs text-white/30 font-body max-w-md mx-auto">
                Минимальный балл среди учеников ЕГЭ-2026 - 64. За карьеру подготовил 300+ учеников.
              </p>
            </div>
          </div>
        </section>

        {/* ONLINE SCHOOL VS TUTOR */}
        <section className="py-14 md:py-16 bg-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8" data-animate>
            <h2 className="font-heading font-bold text-2xl md:text-3xl text-brand-dark text-center mb-5">
              Онлайн-школа или частный репетитор: в чём разница
            </h2>
            <p className="text-center font-body text-brand-text-muted mb-10 max-w-2xl mx-auto">
              Крупные онлайн-школы (Скайсмарт, Фоксфорд, Умскул и другие) часто набирают группы по 15-30 человек. Это поточное образование. Чем оно отличается от занятий у Артёма?
            </p>
            <div className="overflow-x-auto">
              <table className="w-full text-sm font-body border-collapse">
                <thead>
                  <tr>
                    <th className="text-left p-4 bg-brand-surface rounded-tl-xl font-heading font-bold text-brand-dark border-b border-brand-border">
                      Параметр
                    </th>
                    <th className="text-center p-4 bg-brand-surface font-heading font-bold text-brand-dark border-b border-brand-border">
                      Крупная онлайн-школа
                    </th>
                    <th className="text-center p-4 bg-brand-primary text-white rounded-tr-xl font-heading font-bold border-b border-brand-primary">
                      Занятия у Артёма
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["Размер группы", "15-30 человек", "3-5 человек"],
                    ["Проверка ДЗ", "Автоматически или нет", "Лично до урока"],
                    ["Прогресс каждого ученика", "Сложно отследить", "Таблица по 19 заданиям"],
                    ["Отчёты родителям", "Не всегда", "Каждую неделю"],
                    ["Записи уроков", "Зависит от тарифа", "Всегда, у каждого"],
                    ["Знание критериев ЕГЭ", "Теоретическое", "Действующий эксперт ЕГЭ"],
                    ["Вопросы вне урока", "Через службу поддержки", "Лично в Telegram"],
                  ].map(([param, school, artem]) => (
                    <tr key={param} className="border-b border-brand-border hover:bg-brand-surface/50 transition-colors">
                      <td className="p-4 text-brand-dark font-medium">{param}</td>
                      <td className="p-4 text-center text-brand-text-muted">{school}</td>
                      <td className="p-4 text-center text-brand-primary font-medium">{artem}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="mt-8 p-5 bg-brand-surface rounded-xl border border-brand-border">
              <p className="font-body text-sm text-brand-text-muted leading-relaxed">
                <strong className="text-brand-dark">Важное уточнение:</strong> онлайн-школы решают свои задачи и подходят части учеников - особенно тем, кто хорошо учится самостоятельно. Занятия у Артёма лучше подходят тем, кому важен постоянный контроль прогресса, персональный разбор ошибок и прозрачная коммуникация с родителями.
              </p>
            </div>
          </div>
        </section>

        {/* REVIEWS */}
        <section className="py-14 md:py-16 bg-brand-surface">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8" data-animate>
            <h2 className="font-heading font-bold text-2xl md:text-3xl text-brand-dark text-center mb-4">
              Отзывы родителей о репетиторе
            </h2>
            <p className="text-center text-brand-text-muted font-body mb-8 max-w-xl mx-auto">
              Видео-отзывы родителей. Не текстовые шаблоны - живые высказывания.
            </p>
            <div className="grid md:grid-cols-2 gap-6 max-w-2xl mx-auto">
              <a
                href={videoLong}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 bg-white rounded-xl p-6 border border-brand-border hover:border-brand-primary hover:shadow-sm transition-all"
                aria-label="Смотреть длинную версию видео-отзывов родителей о репетиторе по математике"
              >
                <div className="w-12 h-12 bg-brand-surface rounded-full flex items-center justify-center shrink-0">
                  <svg
                    className="w-6 h-6 text-brand-primary"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </div>
                <div>
                  <p className="font-heading font-bold text-brand-dark text-sm">
                    Видео-отзывы родителей
                  </p>
                  <p className="font-body text-xs text-brand-text-muted mt-0.5">
                    Длинная версия - развёрнутые комментарии
                  </p>
                </div>
              </a>
              <a
                href={videoShort}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 bg-white rounded-xl p-6 border border-brand-border hover:border-brand-primary hover:shadow-sm transition-all"
                aria-label="Смотреть короткую версию видео-отзывов родителей о репетиторе по математике"
              >
                <div className="w-12 h-12 bg-brand-surface rounded-full flex items-center justify-center shrink-0">
                  <svg
                    className="w-6 h-6 text-brand-primary"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </div>
                <div>
                  <p className="font-heading font-bold text-brand-dark text-sm">
                    Видео-отзывы родителей
                  </p>
                  <p className="font-body text-xs text-brand-text-muted mt-0.5">
                    Короткая версия - главные впечатления
                  </p>
                </div>
              </a>
            </div>
            {AVITO_URL && (
              <p className="text-center mt-5">
                <a
                  href={AVITO_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-brand-primary font-body text-sm font-medium hover:underline"
                >
                  Текстовые отзывы в профиле на Авито
                </a>
              </p>
            )}
            <p className="text-center mt-2">
              <Link
                href="/otzyvy"
                className="text-brand-text-muted font-body text-sm hover:text-brand-primary transition-colors"
              >
                Раздел «Отзывы» на этом сайте
              </Link>
            </p>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-14 md:py-16 bg-white" id="faq">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8" data-animate>
            <h2 className="font-heading font-bold text-2xl md:text-3xl text-brand-dark text-center mb-10">
              Частые вопросы о репетиторе и занятиях
            </h2>
            <FAQAccordion items={faqItems} bgWhite={false} />
            <p className="text-center mt-8">
              <Link
                href="/voprosy"
                className="text-brand-primary font-body font-medium hover:underline"
              >
                Все вопросы и ответы
              </Link>
            </p>
          </div>
        </section>

        {/* FINAL CTA */}
        <section className="py-16 md:py-20 bg-brand-dark text-white">
          <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center" data-animate>
            <h2 className="font-heading font-bold text-2xl md:text-3xl mb-4">
              Записаться на бесплатный пробный урок
            </h2>
            <p className="font-body text-white/70 text-lg mb-8 leading-relaxed">
              Познакомимся, разберём одну тему и обсудим план подготовки. Без давления и без обязательств.
            </p>
            <ContactCTA
              label="Написать в Telegram"
              message="Здравствуйте! Хочу узнать подробнее о занятиях по математике ЕГЭ."
              size="lg"
            />
            <div className="mt-10 pt-8 border-t border-white/10">
              <p className="text-white/50 text-sm font-body mb-4">
                Узнайте больше:
              </p>
              <div className="flex flex-wrap justify-center gap-x-6 gap-y-2">
                <Link
                  href="/ege/profil"
                  className="text-white/70 hover:text-white text-sm font-body hover:underline transition-colors"
                >
                  ЕГЭ профильный
                </Link>
                <span className="text-white/20" aria-hidden="true">•</span>
                <Link
                  href="/ege/baza"
                  className="text-white/70 hover:text-white text-sm font-body hover:underline transition-colors"
                >
                  ЕГЭ базовый
                </Link>
                <span className="text-white/20" aria-hidden="true">•</span>
                <Link
                  href="/tseny"
                  className="text-white/70 hover:text-white text-sm font-body hover:underline transition-colors"
                >
                  Цены
                </Link>
                <span className="text-white/20" aria-hidden="true">•</span>
                <Link
                  href="/otzyvy"
                  className="text-white/70 hover:text-white text-sm font-body hover:underline transition-colors"
                >
                  Отзывы
                </Link>
              </div>
            </div>
          </div>
        </section>

      </main>
      <Footer />
    </>
  );
}
