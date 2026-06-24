import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  siteConfig,
  clientData,
  reviewsData,
  casesData,
  AVITO_URL,
} from "@/lib/site";
import ContactCTA from "@/components/contact/ContactCTA";
import JsonLd from "@/components/seo/JsonLd";
import BreadcrumbSchema from "@/components/seo/BreadcrumbSchema";
import FAQSchema from "@/components/seo/FAQSchema";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import FAQAccordion from "@/components/ui/FAQAccordion";

const SITE_URL = siteConfig.brand.site_url ?? "https://example.com";
const PAGE_URL = `${SITE_URL}/otzyvy`;

export const metadata: Metadata = {
  title: "Отзывы о репетиторе по математике ЕГЭ онлайн | Артём Чернов",
  description:
    "Отзывы учеников о репетиторе по математике Артёме Чернове. Оценка 5.0 на Profi.ru. ЕГЭ-2026: средний балл 86,8, 2 стобалльника. Пробный урок бесплатно.",
  alternates: {
    canonical: PAGE_URL,
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Отзывы о репетиторе по математике ЕГЭ онлайн | Артём Чернов",
    description:
      "Отзывы учеников о подготовке к ЕГЭ по математике онлайн. Оценка 5.0 на Profi.ru. ЕГЭ-2026: средний балл 86,8, 2 стобалльника, 16 человек 90+.",
    url: PAGE_URL,
    siteName: "Артём Чернов - репетитор по математике",
    locale: "ru_RU",
    type: "website",
    images: [
      {
        url: `${SITE_URL}/opengraph-image`,
        width: 1200,
        height: 630,
        alt: "Отзывы о репетиторе по математике Артёме Чернове: оценка 5.0 на Profi.ru",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Отзывы о репетиторе по математике ЕГЭ онлайн | Артём Чернов",
    description:
      "Отзывы учеников о подготовке к ЕГЭ по математике. Оценка 5.0 на Profi.ru. ЕГЭ-2026: средний балл 86,8.",
    images: [
      {
        url: `${SITE_URL}/opengraph-image`,
        alt: "Отзывы о репетиторе по математике Артёме Чернове",
      },
    ],
  },
  other: {
    "theme-color": siteConfig.brand.colors.primary,
  },
};

const reviews = reviewsData.reviews.filter((r) => r.consent_signed);

const aggregateRatingSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: clientData.brand.person_full_name,
  jobTitle: "Репетитор по математике, действующий эксперт ЕГЭ",
  url: `${SITE_URL}/o-repetitore`,
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "5.0",
    reviewCount: reviews.length.toString(),
    bestRating: "5",
    worstRating: "1",
  },
  review: reviews.map((r) => ({
    "@type": "Review",
    author: { "@type": "Person", name: r.name },
    datePublished: r.date,
    reviewRating: {
      "@type": "Rating",
      ratingValue: r.rating.toString(),
      bestRating: "5",
      worstRating: "1",
    },
    reviewBody: r.text,
  })),
};

const faqItems = [
  {
    question: "Где можно прочитать отзывы о репетиторе по математике Артёме Чернове?",
    answer:
      "Отзывы учеников и родителей собраны на Profi.ru (профиль Артёма Чернова) и в профиле на Авито. Видеоотзывы родителей доступны по ссылкам на этой странице. На сайте публикуются только отзывы с явным согласием авторов.",
  },
  {
    question: "Насколько достоверны результаты учеников, указанные в отзывах?",
    answer:
      "Отзывы оставлены реальными учениками на платформе Profi.ru, где пользователи верифицированы. Баллы ЕГЭ, упомянутые в отзывах, подтверждаются скриншотами результатов - Артём предоставляет их по запросу. Цифры на сайте (56 учеников, средний балл 86,8) - реальные данные ЕГЭ-2026.",
  },
  {
    question: "Что чаще всего отмечают ученики и родители в отзывах о репетиторе по математике?",
    answer:
      "В отзывах чаще всего выделяют: понятные объяснения без зубрёжки, поддержку и позитивную атмосферу на занятиях, конкретный рост результатов на пробниках, и то что занятия проходят с интересом - ученики ходят с желанием.",
  },
  {
    question: "Как репетитор онлайн обеспечивает такие результаты?",
    answer:
      "Артём работает в мини-группах 3-5 человек на онлайн-доске, где видит работу каждого ученика в реальном времени. Проверяет домашние задания лично до урока. Ведёт таблицу прогресса по всем 19 заданиям профильного ЕГЭ. Как действующий эксперт ЕГЭ знает критерии оценивания изнутри.",
  },
  {
    question: "Как оставить отзыв репетитору по математике Артёму Чернову?",
    answer:
      "После окончания подготовки Артём сам обратится к ученику или родителям с просьбой оставить отзыв на Profi.ru или Авито. Отзывы публикуются только с явного согласия - без давления и обмена на скидки.",
  },
];

const ege2026Stats = [
  { value: "56", label: "учеников сдавали ЕГЭ-2026" },
  { value: "86,8", label: "средний балл" },
  { value: "16", label: "человек набрали 90 и более баллов" },
  { value: "2", label: "стобалльника" },
];

function StarIcon() {
  return (
    <svg
      className="w-4 h-4"
      viewBox="0 0 20 20"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
    </svg>
  );
}

function ReviewStars({ rating }: { rating: number }) {
  return (
    <div
      className="flex gap-0.5 text-brand-accent"
      aria-label={`Оценка ${rating} из 5`}
    >
      {[1, 2, 3, 4, 5].map((i) => (
        <span
          key={i}
          className={i <= rating ? "text-brand-accent" : "text-brand-border"}
        >
          <StarIcon />
        </span>
      ))}
    </div>
  );
}

function formatReviewDate(dateStr: string): string {
  const date = new Date(dateStr);
  return date.toLocaleDateString("ru-RU", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default function ReviewsPage() {
  const videoLong = clientData.results.video_testimonials.long_version_url;
  const videoShort = clientData.results.video_testimonials.short_version_url;
  const universities = clientData.results.universities_admitted_to;

  return (
    <>
      <JsonLd data={aggregateRatingSchema} />
      <FAQSchema items={faqItems} />
      <BreadcrumbSchema
        items={[
          { name: "Главная", href: "/" },
          { name: "Отзывы", href: "/otzyvy" },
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
              <li aria-hidden="true" className="text-brand-border">/</li>
              <li className="text-brand-dark font-medium">Отзывы</li>
            </ol>
          </div>
        </nav>

        {/* HERO */}
        <section className="bg-brand-surface py-14 md:py-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8" data-animate>
            <div className="grid md:grid-cols-2 gap-10 items-center">
              <div className="order-2 md:order-1">
                <div className="flex items-center gap-3 mb-4">
                  <div className="flex gap-0.5 text-brand-accent" aria-label="Оценка 5 из 5">
                    {[1,2,3,4,5].map((i) => <StarIcon key={i} />)}
                  </div>
                  <span className="font-heading font-bold text-brand-dark text-lg">5.0</span>
                  <span className="font-body text-sm text-brand-text-muted">
                    на Profi.ru ({reviews.length} отзыва)
                  </span>
                </div>
                <h1 className="font-heading font-bold text-3xl md:text-4xl lg:text-5xl text-brand-dark leading-tight mb-5">
                  Отзывы о репетиторе по математике Артёме Чернове
                </h1>
                <p className="font-body text-lg text-brand-text-muted mb-6 leading-relaxed">
                  Отзывы учеников о подготовке к ЕГЭ по профильной и базовой математике онлайн. ЕГЭ-2026: 56 учеников, средний балл 86,8, 2 стобалльника. Все отзывы опубликованы с согласия авторов.
                </p>
                <div className="flex flex-col sm:flex-row gap-3">
                  <ContactCTA
                    label="Записаться на пробный урок"
                    message="Здравствуйте! Хочу записаться на пробный урок по математике ЕГЭ."
                    size="lg"
                  />
                  <Link
                    href="/o-repetitore"
                    className="inline-flex items-center justify-center px-8 py-4 text-lg font-body font-medium rounded-lg border border-brand-border text-brand-text hover:bg-white transition-colors"
                  >
                    Об Артёме
                  </Link>
                </div>
                <p className="mt-3 text-sm text-brand-text-muted font-body">
                  Пробный урок бесплатный. Без давления и обязательств.
                </p>
              </div>
              <div className="order-1 md:order-2 flex justify-center">
                <div className="relative w-64 h-80 md:w-80 md:h-96 rounded-2xl overflow-hidden shadow-lg">
                  <Image
                    src={siteConfig.images.hero_about}
                    alt="Артём Чернов, репетитор по математике ЕГЭ онлайн - отзывы учеников"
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

        {/* REVIEW CARDS */}
        <section className="py-14 md:py-16 bg-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8" data-animate>
            <h2 className="font-heading font-bold text-2xl md:text-3xl text-brand-dark text-center mb-3">
              Отзывы учеников о репетиторе по математике ЕГЭ
            </h2>
            <p className="text-center text-brand-text-muted font-body mb-10 max-w-2xl mx-auto">
              Реальные отзывы с Profi.ru. Публикуются с согласия учеников.
            </p>
            <div className="grid md:grid-cols-2 gap-5">
              {reviews.map((review) => (
                <article
                  key={review.id}
                  className="flex flex-col bg-brand-surface rounded-2xl p-6 border border-brand-border hover:border-brand-primary/40 transition-colors"
                >
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div>
                      <p className="font-heading font-bold text-brand-dark text-base">
                        {review.name}
                      </p>
                      <p className="font-body text-xs text-brand-text-muted mt-0.5">
                        {formatReviewDate(review.date)}
                      </p>
                    </div>
                    <span className="shrink-0 text-xs font-body text-brand-text-muted border border-brand-border rounded-full px-2.5 py-1 bg-white">
                      {review.source}
                    </span>
                  </div>
                  <ReviewStars rating={review.rating} />
                  <p className="font-body text-sm text-brand-text-muted leading-relaxed mt-3 flex-grow">
                    {review.text}
                  </p>
                  {review.service && (
                    <p className="mt-3 text-xs text-brand-text-muted/60 font-body border-t border-brand-border pt-3">
                      {review.service}
                    </p>
                  )}
                </article>
              ))}
            </div>
            {AVITO_URL && (
              <p className="text-center mt-8">
                <a
                  href={AVITO_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-brand-primary font-body text-sm font-medium hover:underline"
                >
                  Ещё отзывы в профиле на Авито
                </a>
              </p>
            )}
          </div>
        </section>

        {/* STATS */}
        <section className="py-14 md:py-16 bg-brand-dark text-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8" data-animate>
            <h2 className="font-heading font-bold text-2xl md:text-3xl text-center mb-3">
              Результаты учеников ЕГЭ-2026
            </h2>
            <p className="text-center text-white/60 font-body mb-10 max-w-xl mx-auto">
              Реальные данные. 56 учеников, сдававших ЕГЭ по математике в сезоне 2025/2026.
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
              <p className="font-body text-white/60 text-sm mb-4">Ученики поступили в:</p>
              <div className="flex flex-wrap justify-center gap-x-8 gap-y-2">
                {universities.map((uni) => (
                  <span key={uni} className="font-heading font-bold text-white text-lg">
                    {uni}
                  </span>
                ))}
                <span className="font-body text-white/50 text-base">
                  и другие ведущие вузы России
                </span>
              </div>
              <p className="mt-6 text-xs text-white/30 font-body max-w-md mx-auto">
                Минимальный балл среди учеников ЕГЭ-2026 - 64. За карьеру подготовлено 300+ учеников.
              </p>
            </div>
          </div>
        </section>

        {/* CASES */}
        <section className="py-14 md:py-16 bg-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8" data-animate>
            <h2 className="font-heading font-bold text-2xl md:text-3xl text-brand-dark text-center mb-3">
              Реальные результаты: три кейса учеников
            </h2>
            <p className="text-center text-brand-text-muted font-body mb-10 max-w-xl mx-auto">
              Конкретные цифры, конкретные вузы. С согласия учеников.
            </p>
            <div className="grid md:grid-cols-3 gap-6">
              {casesData.cases.filter((c) => c.consent_signed).map((c) => (
                <div
                  key={c.id}
                  className="relative flex flex-col bg-brand-surface rounded-2xl border border-brand-border overflow-hidden hover:border-brand-primary/50 hover:shadow-md transition-all"
                >
                  {/* Score transformation bar */}
                  <div className="bg-brand-dark px-6 py-5 flex items-center justify-between gap-4">
                    <div className="text-center">
                      <p className="font-body text-xs text-white/50 mb-0.5">было</p>
                      <p className="font-heading font-bold text-2xl text-white/70">
                        {c.score_initial_label
                          .replace(" на пробниках", "")
                          .replace(" балла на пробниках", "")
                          .replace(" баллов на пробниках", "")
                          .replace("около ", "~")}
                      </p>
                    </div>
                    <svg className="w-6 h-6 text-brand-accent shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                    <div className="text-center">
                      <p className="font-body text-xs text-white/50 mb-0.5">ЕГЭ</p>
                      <p className="font-heading font-bold text-3xl text-brand-accent">
                        {c.score_final}
                      </p>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex flex-col flex-grow p-6 gap-4">
                    <div>
                      <p className="font-heading font-bold text-brand-dark text-lg leading-snug">
                        {c.name}
                      </p>
                      <p className="font-body text-sm text-brand-primary font-medium mt-0.5">
                        {c.university}{c.faculty ? ` - ${c.faculty}` : ""}
                      </p>
                    </div>
                    <p className="font-body text-sm text-brand-text-muted leading-relaxed border-l-2 border-brand-accent/40 pl-3 line-clamp-2 min-h-[2.86rem]">
                      {c.results_after.slice(0, 2).join(". ")}
                    </p>
                  </div>
                </div>
              ))}
            </div>
            <div className="text-center mt-8">
              <Link
                href="/kejsy"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-brand-border text-brand-dark font-body font-medium text-sm hover:border-brand-primary hover:text-brand-primary transition-colors"
              >
                Читать полные кейсы
                <svg className="w-4 h-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                  <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </Link>
            </div>
          </div>
        </section>

        {/* VIDEO TESTIMONIALS */}
        <section className="py-14 md:py-16 bg-brand-surface">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8" data-animate>
            <h2 className="font-heading font-bold text-2xl md:text-3xl text-brand-dark text-center mb-4">
              Видеоотзывы родителей о репетиторе онлайн
            </h2>
            <p className="text-center text-brand-text-muted font-body mb-10 max-w-2xl mx-auto">
              Живые высказывания родителей о том, как проходила подготовка к ЕГЭ по профильной математике. Записаны самостоятельно.
            </p>
            <div className="grid md:grid-cols-2 gap-6">
              <a
                href={videoLong}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col bg-white rounded-2xl border border-brand-border hover:border-brand-primary hover:shadow-md transition-all overflow-hidden"
                aria-label="Смотреть длинную версию видеоотзывов родителей о подготовке к ЕГЭ по математике"
              >
                <div className="flex items-center justify-center bg-brand-primary/5 py-10">
                  <div className="w-16 h-16 bg-brand-primary rounded-full flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform">
                    <svg className="w-7 h-7 text-white ml-1" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </div>
                </div>
                <div className="p-6">
                  <p className="font-heading font-bold text-brand-dark mb-1">
                    Видеоотзывы - полная версия
                  </p>
                  <p className="font-body text-sm text-brand-text-muted leading-relaxed">
                    Развёрнутые комментарии родителей: о методике, прогрессе и итоговых баллах ЕГЭ.
                  </p>
                  <p className="mt-3 text-xs font-body text-brand-primary font-medium">
                    Открыть на Яндекс.Диске
                  </p>
                </div>
              </a>
              <a
                href={videoShort}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col bg-white rounded-2xl border border-brand-border hover:border-brand-primary hover:shadow-md transition-all overflow-hidden"
                aria-label="Смотреть короткую версию видеоотзывов родителей о подготовке к ЕГЭ по математике"
              >
                <div className="flex items-center justify-center bg-brand-accent/5 py-10">
                  <div className="w-16 h-16 bg-brand-accent rounded-full flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform">
                    <svg className="w-7 h-7 text-white ml-1" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </div>
                </div>
                <div className="p-6">
                  <p className="font-heading font-bold text-brand-dark mb-1">
                    Видеоотзывы - короткая нарезка
                  </p>
                  <p className="font-body text-sm text-brand-text-muted leading-relaxed">
                    Главные впечатления за несколько минут.
                  </p>
                  <p className="mt-3 text-xs font-body text-brand-accent font-medium">
                    Открыть на Яндекс.Диске
                  </p>
                </div>
              </a>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-14 md:py-16 bg-white" id="faq">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8" data-animate>
            <h2 className="font-heading font-bold text-2xl md:text-3xl text-brand-dark text-center mb-10">
              Частые вопросы об отзывах и результатах
            </h2>
            <FAQAccordion items={faqItems} bgWhite={false} />
          </div>
        </section>

        {/* LINKS TO SERVICES */}
        <section className="py-14 md:py-16 bg-brand-surface">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8" data-animate>
            <h2 className="font-heading font-bold text-2xl md:text-3xl text-brand-dark text-center mb-10">
              Подготовка к ЕГЭ по математике с Артёмом
            </h2>
            <div className="grid md:grid-cols-2 gap-5">
              <Link
                href="/ege/profil"
                className="group flex flex-col bg-white rounded-xl p-6 border border-brand-border hover:border-brand-primary hover:shadow-sm transition-all"
              >
                <p className="font-heading font-bold text-brand-dark mb-2 group-hover:text-brand-primary transition-colors">
                  ЕГЭ по профильной математике
                </p>
                <p className="font-body text-sm text-brand-text-muted leading-relaxed">
                  Программа, форматы и цены. Средний балл учеников в 2026 году - 86,8.
                </p>
                <p className="mt-3 text-xs text-brand-primary font-body font-medium">
                  Подробнее о курсе
                </p>
              </Link>
              <Link
                href="/ege/baza"
                className="group flex flex-col bg-white rounded-xl p-6 border border-brand-border hover:border-brand-primary hover:shadow-sm transition-all"
              >
                <p className="font-heading font-bold text-brand-dark mb-2 group-hover:text-brand-primary transition-colors">
                  ЕГЭ по базовой математике
                </p>
                <p className="font-body text-sm text-brand-text-muted leading-relaxed">
                  Подготовка для гуманитариев: 21 задание, оценка в аттестат.
                </p>
                <p className="mt-3 text-xs text-brand-primary font-body font-medium">
                  Подробнее о курсе
                </p>
              </Link>
              <Link
                href="/tseny"
                className="group flex flex-col bg-white rounded-xl p-6 border border-brand-border hover:border-brand-primary hover:shadow-sm transition-all"
              >
                <p className="font-heading font-bold text-brand-dark mb-2 group-hover:text-brand-primary transition-colors">
                  Стоимость занятий
                </p>
                <p className="font-body text-sm text-brand-text-muted leading-relaxed">
                  Индивидуально 5 000 руб./60 мин. Мини-группа 1 660 руб./60 мин.
                </p>
                <p className="mt-3 text-xs text-brand-primary font-body font-medium">
                  Смотреть цены
                </p>
              </Link>
              <Link
                href="/o-repetitore"
                className="group flex flex-col bg-white rounded-xl p-6 border border-brand-border hover:border-brand-primary hover:shadow-sm transition-all"
              >
                <p className="font-heading font-bold text-brand-dark mb-2 group-hover:text-brand-primary transition-colors">
                  Об Артёме Чернове
                </p>
                <p className="font-body text-sm text-brand-text-muted leading-relaxed">
                  Биография, образование, методика. Действующий эксперт ЕГЭ, призёр ВсОШ.
                </p>
                <p className="mt-3 text-xs text-brand-primary font-body font-medium">
                  Подробнее
                </p>
              </Link>
            </div>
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
            <p className="mt-4 text-sm text-white/40 font-body">
              Артём отвечает в Telegram - @l4gh7
            </p>
          </div>
        </section>

      </main>
      <Footer />
    </>
  );
}
