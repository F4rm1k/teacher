import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  siteConfig,
  clientData,
  getTelegramCTAUrl,
  TELEGRAM_USERNAME,
} from "@/lib/site";
import ArticleSchema from "@/components/seo/ArticleSchema";
import BreadcrumbSchema from "@/components/seo/BreadcrumbSchema";
import FAQSchema from "@/components/seo/FAQSchema";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import FAQAccordion from "@/components/ui/FAQAccordion";

const SITE_URL = siteConfig.brand.site_url ?? "https://example.com";

// ---------------------------------------------------------------------------
// Типы
// ---------------------------------------------------------------------------

interface ArticleMeta {
  title: string;
  description: string;
  ogTitle: string;
  ogDescription: string;
  ogImageAlt: string;
  h1: string;
  publishDate: string;
  category: string;
  readTime: string;
  wordstatClusters: string[];
}

interface FAQItem {
  question: string;
  answer: string;
}

interface Article {
  meta: ArticleMeta;
  faq: FAQItem[];
  telegramMessage: string;
}

// ---------------------------------------------------------------------------
// Данные статей
// Для добавления новой статьи: добавить запись в объект ниже + slug в
// generateStaticParams. Контент рендерится в компоненте ArticleContent.
// ---------------------------------------------------------------------------

const articles: Record<string, Article> = {
  "skolko-ballov-ege-matematika-profil": {
    meta: {
      // title.length = 61 символ [50-70]
      title:
        "Сколько баллов нужно на ЕГЭ профиль математика | Артём Чернов",
      // description.length = 149 символов [140-160]
      description:
        "Сколько баллов за каждое задание ЕГЭ профиль. Пороги для аттестата и вузов. Средний балл учеников Артёма на ЕГЭ-2026 - 86,8. Пробный урок бесплатен.",
      ogTitle: "Сколько баллов нужно на ЕГЭ профильная математика: пороги и шкала",
      ogDescription:
        "Максимум 32 первичных балла (100 тестовых). Минимум для аттестата - 27, для вузов - 40, для МГУ и ВШЭ - 85+. Таблица баллов по заданиям и советы по подготовке.",
      ogImageAlt:
        "Сколько баллов нужно на ЕГЭ профильная математика - таблица заданий и пороги",
      h1: "Сколько баллов нужно на ЕГЭ по профильной математике: пороги и шкала",
      publishDate: "2026-06-23",
      category: "Баллы и шкала",
      readTime: "8 мин",
      wordstatClusters: ["c00-04-skolko-ballov-ege-matematika-profil.md"],
    },
    faq: [
      {
        question: "Сколько максимально первичных баллов в профильном ЕГЭ по математике?",
        answer:
          "Максимальный первичный балл - 32. Из них 12 баллов дают задания первой части (задания 1-12, по 1 баллу каждое) и 20 баллов - задания второй части (задания 13-19, от 2 до 4 баллов). 32 первичных балла соответствуют 100 тестовым.",
      },
      {
        question: "Чем первичный балл отличается от тестового (вторичного)?",
        answer:
          "Первичный балл - это прямая сумма баллов за выполненные задания (максимум 32). Тестовый (вторичный) балл - результат в 100-балльной шкале, который пишут в сертификате и учитывают при поступлении в вузы. Перевод нелинеен: каждый дополнительный первичный балл во второй части стоит дороже, чем в первой.",
      },
      {
        question: "Сколько нужно решить заданий, чтобы набрать 80 тестовых баллов?",
        answer:
          "Примерно 27-28 первичных баллов соответствуют 80+ тестовым. Это означает решить все 12 заданий первой части и добрать 15-16 баллов из второй части - то есть справиться с заданиями 13, 14, 15 и частично с заданиями 16-17. Точное соотношение зависит от актуальной шкалы перевода.",
      },
      {
        question: "Можно ли поступить в технический вуз с 60 баллами по математике профиль?",
        answer:
          "60 тестовых баллов дают возможность подать документы в ряд вузов, но в топ-учреждения (МГУ, ВШЭ, Бауманка, МФТИ) этого обычно недостаточно. Для конкурентного поступления на технические и экономические специальности в столичные вузы нужно ориентироваться на 80-90+. Конкретные проходные баллы меняются каждый год: проверяйте на сайтах вузов.",
      },
      {
        question: "Что будет, если набрать меньше 27 тестовых баллов?",
        answer:
          "При результате ниже минимального порога (27 тестовых баллов) выпускник не получает аттестат о среднем образовании за текущий год. Сдать ЕГЭ повторно можно в дополнительные сроки в том же году или в следующем. Профильную математику при этом разрешено заменить на базовый уровень для получения аттестата.",
      },
    ],
    telegramMessage:
      "Здравствуйте! Хочу узнать, как выстроить подготовку к профильному ЕГЭ по математике и какой балл реально набрать.",
  },
};

// ---------------------------------------------------------------------------
// generateStaticParams и generateMetadata
// ---------------------------------------------------------------------------

export function generateStaticParams() {
  return Object.keys(articles).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = articles[slug];
  if (!article) return { title: "Статья не найдена" };

  const { meta } = article;
  const PAGE_URL = `${SITE_URL}/blog/${slug}`;

  return {
    title: { absolute: meta.title },
    description: meta.description,
    alternates: { canonical: PAGE_URL },
    robots: { index: true, follow: true },
    openGraph: {
      title: meta.ogTitle,
      description: meta.ogDescription,
      url: PAGE_URL,
      siteName:
        siteConfig.brand.brand_name ?? "Артём Чернов - репетитор по математике",
      locale: "ru_RU",
      type: "article",
      publishedTime: meta.publishDate,
      authors: [siteConfig.brand.person_full_name ?? "Чернов Артём Сергеевич"],
      images: [
        {
          url: `${SITE_URL}/opengraph-image`,
          width: 1200,
          height: 630,
          alt: meta.ogImageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: meta.ogTitle,
      description: meta.ogDescription,
      images: [
        {
          url: `${SITE_URL}/opengraph-image`,
          alt: meta.ogImageAlt,
        },
      ],
    },
    other: {
      "theme-color": siteConfig.brand.colors.primary,
    },
  };
}

// ---------------------------------------------------------------------------
// Компонент статьи о баллах ЕГЭ
// ---------------------------------------------------------------------------

function ArticleSkolkoBallov({
  telegramUrl,
  teachingYears,
}: {
  telegramUrl: string;
  teachingYears: number;
}) {
  const faqItems = articles["skolko-ballov-ege-matematika-profil"].faq;

  const faqSchemaData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };

  return (
    <>
      <FAQSchema items={faqItems} />

      {/* Hero */}
      <section className="bg-brand-dark py-14 md:py-20 text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8" data-animate>
          <nav aria-label="Хлебные крошки" className="mb-6">
            <ol className="flex flex-wrap gap-x-2 text-sm text-white/50">
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  Главная
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link href="/blog" className="hover:text-white transition-colors">
                  Блог
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="text-white/80">Сколько баллов нужно на ЕГЭ профиль</li>
            </ol>
          </nav>

          <div className="flex flex-wrap gap-3 mb-6">
            {[
              { label: "Баллы и шкала", sub: "категория" },
              { label: "8 мин", sub: "чтения" },
              { label: "23 июня 2026", sub: "опубликовано" },
            ].map((s) => (
              <div
                key={s.label}
                className="bg-white/10 rounded-lg px-4 py-2 text-center"
              >
                <div className="font-heading font-bold text-white text-sm">
                  {s.label}
                </div>
                <div className="text-white/50 text-xs">{s.sub}</div>
              </div>
            ))}
          </div>

          <h1 className="font-heading font-extrabold text-3xl md:text-4xl text-white mb-5 max-w-4xl leading-tight">
            Сколько баллов нужно на ЕГЭ по профильной математике: пороги и шкала
          </h1>

          <p className="text-white/80 text-lg leading-relaxed mb-8 max-w-3xl">
            Профильный ЕГЭ по математике оценивается по 100-балльной шкале.
            Максимальный первичный балл - 32, максимальный тестовый - 100.
            Для получения аттестата нужно не менее 27 тестовых баллов, для подачи
            документов в вузы - не менее 40. Разбираем, сколько дают за каждое
            задание, как считается итоговый балл и каких результатов ждать от
            подготовки.
          </p>

          <div className="flex flex-wrap gap-4">
            <a
              href={telegramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Записаться на пробный урок - Telegram @${TELEGRAM_USERNAME}`}
              className="inline-flex items-center gap-2 font-body font-medium rounded-lg transition-colors px-7 py-3.5 text-base bg-brand-accent text-white hover:bg-brand-accent-dark focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-brand-dark"
            >
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.894 8.221-1.97 9.28c-.145.658-.537.818-1.084.508l-3-2.21-1.447 1.394c-.16.16-.295.295-.605.295l.213-3.053 5.56-5.023c.242-.213-.054-.333-.373-.12L7.16 13.67l-2.965-.924c-.645-.204-.657-.645.136-.953l11.57-4.461c.537-.194 1.006.131.993.889z" />
              </svg>
              Пробный урок бесплатно
            </a>
            <Link
              href="/ege/profil"
              className="inline-flex items-center gap-2 font-body font-medium rounded-lg transition-colors px-7 py-3.5 text-base border border-white/30 text-white hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-brand-dark"
            >
              Подготовка к профильному ЕГЭ
            </Link>
          </div>
        </div>
      </section>

      {/* Раздел 1: Структура экзамена */}
      <section className="py-14 md:py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8" data-animate>
          <h2 className="font-heading font-bold text-2xl md:text-3xl text-brand-dark mb-4">
            Сколько заданий и частей в профильном ЕГЭ по математике
          </h2>
          <p className="text-brand-text-muted text-lg leading-relaxed mb-6">
            Профильный ЕГЭ состоит из 19 заданий, разделённых на две части. Всего
            даётся 235 минут.
          </p>
          <div className="grid md:grid-cols-2 gap-5 mb-8">
            <div className="bg-brand-surface rounded-xl p-6 border border-brand-border">
              <h3 className="font-heading font-bold text-lg text-brand-dark mb-2">
                Часть 1 - задания 1-12
              </h3>
              <p className="text-brand-text-muted text-sm mb-4 leading-relaxed">
                Задания с кратким ответом. Каждое задание оценивается
                в <strong>1 первичный балл</strong>. Темы охватывают основной
                курс математики: числа, алгебра, геометрия, функции, вероятность,
                текстовые и финансовые задачи.
              </p>
              <div className="text-center bg-white rounded-lg p-4 border border-brand-border">
                <div className="font-heading font-extrabold text-3xl text-brand-primary mb-1">12</div>
                <div className="text-brand-text-muted text-sm">первичных баллов максимум</div>
              </div>
            </div>
            <div className="bg-brand-surface rounded-xl p-6 border border-brand-border">
              <h3 className="font-heading font-bold text-lg text-brand-dark mb-2">
                Часть 2 - задания 13-19
              </h3>
              <p className="text-brand-text-muted text-sm mb-4 leading-relaxed">
                Задания с развернутым решением. Каждый шаг проверяет эксперт ЕГЭ.
                Баллы от <strong>2 до 4</strong> за задание в зависимости от
                сложности. Оформление решения влияет на итоговый балл.
              </p>
              <div className="text-center bg-white rounded-lg p-4 border border-brand-border">
                <div className="font-heading font-extrabold text-3xl text-brand-primary mb-1">20</div>
                <div className="text-brand-text-muted text-sm">первичных баллов максимум</div>
              </div>
            </div>
          </div>
          <div className="bg-brand-primary rounded-xl p-5 text-white text-center">
            <span className="font-heading font-bold text-2xl">32 первичных балла</span>
            <span className="text-white/70 mx-3">=</span>
            <span className="font-heading font-bold text-2xl">100 тестовых баллов</span>
          </div>
        </div>
      </section>

      {/* Раздел 2: Таблица баллов по заданиям */}
      <section className="py-14 md:py-16 bg-brand-surface">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8" data-animate>
          <h2 className="font-heading font-bold text-2xl md:text-3xl text-brand-dark mb-3">
            Сколько баллов дают за каждое задание ЕГЭ профиль
          </h2>
          <p className="text-brand-text-muted mb-8 leading-relaxed">
            Ниже - полная разбаловка профильного ЕГЭ по математике. Именно из
            этих баллов складывается ваш первичный результат, который затем
            переводится в 100-балльную шкалу.
          </p>

          {/* Часть 1 */}
          <h3 className="font-heading font-bold text-lg text-brand-dark mb-4">
            Часть 1 - задания с кратким ответом
          </h3>
          <div className="overflow-x-auto mb-8">
            <table className="w-full border-collapse text-sm md:text-base bg-white rounded-xl overflow-hidden">
              <thead>
                <tr className="bg-brand-primary text-white">
                  <th className="text-left p-3 font-heading font-bold">Задание</th>
                  <th className="text-left p-3 font-heading font-bold">Баллов</th>
                  <th className="text-left p-3 font-heading font-bold">Тема</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ["1", "1", "Практическая задача (реальная математика)"],
                  ["2", "1", "Геометрия, вычисления"],
                  ["3", "1", "Уравнения и неравенства (базовый уровень)"],
                  ["4", "1", "Функции и их графики"],
                  ["5", "1", "Тригонометрия и функции"],
                  ["6", "1", "Стереометрия (объёмы, площади)"],
                  ["7", "1", "Производная, экстремумы"],
                  ["8", "1", "Финансовая математика (вклады, кредиты)"],
                  ["9", "1", "Задача с параметром или доказательство (начало)"],
                  ["10", "1", "Теория вероятностей и статистика"],
                  ["11", "1", "Текстовая задача (проценты, смеси, скорость)"],
                  ["12", "1", "Задача повышенного уровня, краткий ответ"],
                ].map(([num, pts, topic]) => (
                  <tr key={num} className="odd:bg-white even:bg-brand-surface">
                    <td className="p-3 border border-brand-border text-brand-dark font-heading font-bold">
                      {num}
                    </td>
                    <td className="p-3 border border-brand-border text-center">
                      <span className="inline-block bg-brand-primary/10 text-brand-primary font-bold rounded-lg px-3 py-1">
                        {pts}
                      </span>
                    </td>
                    <td className="p-3 border border-brand-border text-brand-text-muted">
                      {topic}
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="bg-brand-surface font-bold">
                  <td className="p-3 border border-brand-border text-brand-dark">Часть 1 итого</td>
                  <td className="p-3 border border-brand-border text-center text-brand-primary font-heading font-extrabold text-lg">12</td>
                  <td className="p-3 border border-brand-border text-brand-text-muted">12 заданий по 1 баллу</td>
                </tr>
              </tfoot>
            </table>
          </div>

          {/* Часть 2 */}
          <h3 className="font-heading font-bold text-lg text-brand-dark mb-4">
            Часть 2 - задания с развернутым решением
          </h3>
          <div className="overflow-x-auto mb-8">
            <table className="w-full border-collapse text-sm md:text-base bg-white rounded-xl overflow-hidden">
              <thead>
                <tr className="bg-brand-dark text-white">
                  <th className="text-left p-3 font-heading font-bold">Задание</th>
                  <th className="text-left p-3 font-heading font-bold">Баллов</th>
                  <th className="text-left p-3 font-heading font-bold">Тема</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ["13", "2", "Уравнения (тригонометрические, показательные, логарифмические)"],
                  ["14", "3", "Неравенства с развернутым решением"],
                  ["15", "2", "Планиметрия или стереометрия (геометрическая задача)"],
                  ["16", "2", "Нестандартная задача, параметры или экономика"],
                  ["17", "3", "Задача повышенной сложности (проценты, финансы, комбинаторика)"],
                  ["18", "4", "Стереометрия или геометрия высокого уровня"],
                  ["19", "4", "Параметры или доказательство, задача высокого уровня"],
                ].map(([num, pts, topic]) => (
                  <tr key={num} className="odd:bg-white even:bg-brand-surface">
                    <td className="p-3 border border-brand-border text-brand-dark font-heading font-bold">
                      {num}
                    </td>
                    <td className="p-3 border border-brand-border text-center">
                      <span className={`inline-block font-bold rounded-lg px-3 py-1 ${
                        pts === "4"
                          ? "bg-red-50 text-red-700 border border-red-200"
                          : pts === "3"
                          ? "bg-yellow-50 text-yellow-700 border border-yellow-200"
                          : "bg-green-50 text-green-700 border border-green-200"
                      }`}>
                        {pts}
                      </span>
                    </td>
                    <td className="p-3 border border-brand-border text-brand-text-muted">
                      {topic}
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="bg-brand-surface font-bold">
                  <td className="p-3 border border-brand-border text-brand-dark">Часть 2 итого</td>
                  <td className="p-3 border border-brand-border text-center text-brand-dark font-heading font-extrabold text-lg">20</td>
                  <td className="p-3 border border-brand-border text-brand-text-muted">7 заданий, от 2 до 4 баллов</td>
                </tr>
              </tfoot>
            </table>
          </div>

          <div className="bg-white rounded-xl p-5 border border-brand-border">
            <p className="text-brand-text-muted text-sm leading-relaxed">
              <strong className="text-brand-dark">Важно:</strong> темы конкретных заданий могут незначительно меняться
              от варианта к варианту и год к году. Точные формулировки - в открытом банке заданий ФИПИ.
              Баллы за каждое задание остаются стабильными.
            </p>
          </div>
        </div>
      </section>

      {/* Раздел 3: Первичные и вторичные */}
      <section className="py-14 md:py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8" data-animate>
          <h2 className="font-heading font-bold text-2xl md:text-3xl text-brand-dark mb-4">
            Первичные и тестовые баллы ЕГЭ: как устроен перевод
          </h2>
          <p className="text-brand-text-muted text-lg leading-relaxed mb-8">
            После проверки заданий эксперты ЕГЭ выставляют первичный балл - прямую сумму
            баллов за выполненные задания. Затем по специальной шкале он переводится
            в тестовый балл (от 0 до 100), который и записывают в сертификат.
          </p>
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <div className="rounded-xl border border-brand-border p-6">
              <h3 className="font-heading font-bold text-base text-brand-dark mb-3">
                Первичный балл
              </h3>
              <ul className="space-y-2 text-brand-text-muted text-sm">
                <li className="flex gap-2">
                  <span className="text-brand-primary font-bold shrink-0">•</span>
                  Сумма баллов за все выполненные задания
                </li>
                <li className="flex gap-2">
                  <span className="text-brand-primary font-bold shrink-0">•</span>
                  Максимум: 32 балла
                </li>
                <li className="flex gap-2">
                  <span className="text-brand-primary font-bold shrink-0">•</span>
                  Каждое правильное задание из части 1 добавляет 1 балл
                </li>
                <li className="flex gap-2">
                  <span className="text-brand-primary font-bold shrink-0">•</span>
                  Задания части 2 дают 2, 3 или 4 балла (или меньше при частичном решении)
                </li>
              </ul>
            </div>
            <div className="rounded-xl border border-brand-border p-6">
              <h3 className="font-heading font-bold text-base text-brand-dark mb-3">
                Тестовый (вторичный) балл
              </h3>
              <ul className="space-y-2 text-brand-text-muted text-sm">
                <li className="flex gap-2">
                  <span className="text-brand-primary font-bold shrink-0">•</span>
                  Результат из 100, записывается в сертификат ЕГЭ
                </li>
                <li className="flex gap-2">
                  <span className="text-brand-primary font-bold shrink-0">•</span>
                  Перевод нелинеен: один первичный балл во второй части стоит дороже, чем в первой
                </li>
                <li className="flex gap-2">
                  <span className="text-brand-primary font-bold shrink-0">•</span>
                  Шкала перевода обновляется каждый год после досрочного этапа
                </li>
                <li className="flex gap-2">
                  <span className="text-brand-primary font-bold shrink-0">•</span>
                  Учитывается при поступлении в вузы
                </li>
              </ul>
            </div>
          </div>
          <div className="bg-brand-surface rounded-xl p-6 border border-brand-border">
            <p className="text-brand-text-muted text-sm leading-relaxed">
              Подробную таблицу перевода первичных баллов в тестовые с разбивкой по конкретным
              значениям смотрите в отдельной статье:{" "}
              <Link
                href="/blog"
                className="text-brand-primary hover:underline font-medium"
              >
                Шкала перевода баллов ЕГЭ по математике
              </Link>
              . Там же - как узнать, сколько первичных баллов нужно именно вам.
            </p>
          </div>
        </div>
      </section>

      {/* Раздел 4: Пороговые баллы */}
      <section className="py-14 md:py-16 bg-brand-surface">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8" data-animate>
          <h2 className="font-heading font-bold text-2xl md:text-3xl text-brand-dark mb-4">
            Минимальный балл ЕГЭ профильная математика: аттестат и вузы
          </h2>
          <p className="text-brand-text-muted text-lg leading-relaxed mb-8">
            Есть два важных порога, которые нужно знать заранее. Они разные для
            получения аттестата и для поступления в вуз.
          </p>
          <div className="grid md:grid-cols-3 gap-5 mb-8">
            <div className="bg-white rounded-xl p-6 border border-green-200">
              <div className="font-heading font-extrabold text-4xl text-green-700 mb-2">27</div>
              <div className="font-heading font-bold text-brand-dark mb-2">Минимум для аттестата</div>
              <p className="text-brand-text-muted text-sm leading-relaxed">
                Это примерно 5 правильно решённых заданий из первой части. Ниже этого
                порога - нет аттестата за текущий год. Можно пересдать в дополнительные
                сроки или на следующий год.
              </p>
            </div>
            <div className="bg-white rounded-xl p-6 border border-yellow-200">
              <div className="font-heading font-extrabold text-4xl text-yellow-700 mb-2">40</div>
              <div className="font-heading font-bold text-brand-dark mb-2">Минимум для вузов</div>
              <p className="text-brand-text-muted text-sm leading-relaxed">
                Нижний порог для подачи документов в вузы по профилю. Аттестат получите,
                но выбор программ будет ограничен. Конкурс даже в нетопловые вузы обычно
                начинается от 55-60 баллов.
              </p>
            </div>
            <div className="bg-white rounded-xl p-6 border border-blue-200">
              <div className="font-heading font-extrabold text-4xl text-brand-primary mb-2">85+</div>
              <div className="font-heading font-bold text-brand-dark mb-2">Топ-вузы</div>
              <p className="text-brand-text-muted text-sm leading-relaxed">
                Ориентир для конкурентного поступления в МГУ, ВШЭ, МФТИ, Бауманку
                на технические и экономические специальности. Конкретные пороги меняются
                каждый год.
              </p>
            </div>
          </div>
          <div className="bg-white rounded-xl p-5 border border-brand-border">
            <p className="text-brand-text-muted text-sm leading-relaxed">
              <strong className="text-brand-dark">Если сдаёте оба уровня:</strong> профильный
              ЕГЭ засчитывается и для аттестата, и для вузов. Если результат по профилю ниже 27
              тестовых баллов, можно пересдать только базовый уровень для аттестата - но тогда
              подача в вузы на технические специальности будет закрыта.
            </p>
          </div>
        </div>
      </section>

      {/* Раздел 5: Сколько нужно для вузов */}
      <section className="py-14 md:py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8" data-animate>
          <h2 className="font-heading font-bold text-2xl md:text-3xl text-brand-dark mb-4">
            Сколько нужно баллов на профильную математику для поступления в вузы
          </h2>
          <p className="text-brand-text-muted text-lg leading-relaxed mb-8">
            Проходные баллы меняются каждый год и зависят от конкурса на конкретную программу.
            Ниже - ориентиры, которые помогут выбрать целевой балл при подготовке.
          </p>
          <div className="overflow-x-auto mb-6">
            <table className="w-full border-collapse text-sm md:text-base">
              <thead>
                <tr className="bg-brand-surface">
                  <th className="text-left p-3 border border-brand-border text-brand-dark font-heading font-bold">
                    Тип учебного заведения
                  </th>
                  <th className="text-left p-3 border border-brand-border text-brand-dark font-heading font-bold">
                    Ориентировочный балл
                  </th>
                  <th className="text-left p-3 border border-brand-border text-brand-dark font-heading font-bold">
                    Примеры
                  </th>
                </tr>
              </thead>
              <tbody>
                {[
                  ["Топовые федеральные вузы", "85-100", "МГУ, МФТИ, ВШЭ, Бауманка, ИТМО, СПбГУ"],
                  ["Сильные региональные и федеральные", "70-85", "УрФУ, НГУ, КФУ, ЮФУ"],
                  ["Вузы с бюджетными местами на технические специальности", "55-70", "Многие региональные технические вузы"],
                  ["Минимум для подачи документов в вуз", "40", "Порог для участия в конкурсе"],
                ].map(([type, score, examples]) => (
                  <tr key={type} className="odd:bg-white even:bg-brand-surface">
                    <td className="p-3 border border-brand-border text-brand-dark font-medium align-top">
                      {type}
                    </td>
                    <td className="p-3 border border-brand-border text-brand-primary font-heading font-bold text-lg align-top whitespace-nowrap">
                      {score}
                    </td>
                    <td className="p-3 border border-brand-border text-brand-text-muted align-top text-sm">
                      {examples}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-brand-text-muted text-sm leading-relaxed">
            Среди учеников Артёма, сдававших ЕГЭ-2026, есть выпускники, поступившие
            в МГУ, НИУ ВШЭ, МГТУ им. Баумана и НГУ. Средний балл по группе - 86,8.
            Подробнее - в разделе{" "}
            <Link
              href="/kejsy"
              className="text-brand-primary hover:underline font-medium"
            >
              кейсы учеников
            </Link>
            .
          </p>
        </div>
      </section>

      {/* Раздел 6: Как выстраивать подготовку */}
      <section className="py-14 md:py-16 bg-brand-surface">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8" data-animate>
          <h2 className="font-heading font-bold text-2xl md:text-3xl text-brand-dark mb-4">
            Как выстроить подготовку к ЕГЭ от целевого балла
          </h2>
          <p className="text-brand-text-muted text-lg leading-relaxed mb-8">
            Знание разбаловки помогает строить подготовку рационально: не распылять
            усилия на все 19 заданий, а сосредоточиться на тех, которые дадут нужный
            балл при реальных затратах времени.
          </p>
          <div className="space-y-5">
            {[
              {
                num: "1",
                title: "Определите целевой тестовый балл",
                text: "Узнайте проходные баллы прошлых лет на нужные специальности. Добавьте запас 10-15 баллов - конкуренция меняется. Так вы получите конкретную цифру, к которой готовитесь.",
              },
              {
                num: "2",
                title: "Переведите в первичные баллы",
                text: "По шкале перевода (обновляется ежегодно на сайте ФИПИ) узнайте, сколько первичных баллов соответствует вашей цели. Например, 80 тестовых баллов - это примерно 27-28 первичных.",
              },
              {
                num: "3",
                title: "Спланируйте, где брать эти баллы",
                text: "Первая часть (1-12): 12 баллов при полном выполнении. Вторая часть (13-19): остальные баллы. Задание 13 даёт 2 балла, задание 14 - 3 балла. Сначала отрабатывайте те задания, где соотношение усилий и результата выгоднее всего.",
              },
              {
                num: "4",
                title: "Оцените стартовый уровень",
                text: "Прорешайте демоверсию ФИПИ текущего года в условиях настоящего экзамена (без шпаргалок, с таймером). Результат покажет, сколько первичных баллов вы набираете сейчас и где основные потери.",
              },
              {
                num: "5",
                title: "Работайте по слабым местам",
                text: "Закрывайте пробелы в теме, прежде чем переходить к следующей. Распределяйте темы по месяцам учебного года. Регулярные пробные экзамены показывают реальный прогресс.",
              },
            ].map((step) => (
              <div key={step.num} className="flex gap-5 bg-white rounded-xl p-5 border border-brand-border">
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-brand-primary text-white flex items-center justify-center font-heading font-bold text-lg">
                  {step.num}
                </div>
                <div>
                  <h3 className="font-heading font-bold text-brand-dark mb-2">{step.title}</h3>
                  <p className="text-brand-text-muted text-sm leading-relaxed">{step.text}</p>
                </div>
              </div>
            ))}
          </div>
          <p className="text-brand-text-muted text-sm mt-6 leading-relaxed">
            Разборы всех 19 заданий профильного ЕГЭ с баллами и уровнем сложности:{" "}
            <Link
              href="/ege/zadaniya"
              className="text-brand-primary hover:underline font-medium"
            >
              полный хаб по заданиям профиля
            </Link>
            .
          </p>
        </div>
      </section>

      {/* Раздел 7: Результаты учеников (E-E-A-T) */}
      <section className="py-14 md:py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8" data-animate>
          <h2 className="font-heading font-bold text-2xl md:text-3xl text-brand-dark mb-8">
            Реальные результаты: ЕГЭ-2026 учеников Артёма
          </h2>
          <div className="flex flex-col md:flex-row gap-8 items-start">
            <div className="flex-shrink-0">
              <Image
                src={siteConfig.images.portrait_thinking}
                alt="Артём Чернов, действующий эксперт ЕГЭ по математике, репетитор"
                width={220}
                height={280}
                className="rounded-2xl object-cover"
                sizes="(max-width: 768px) 100vw, 220px"
              />
            </div>
            <div className="flex-1">
              <p className="text-xl font-heading font-bold text-brand-dark mb-0.5">
                Артём Чернов
              </p>
              <p className="text-brand-accent font-medium mb-5 text-sm">
                Репетитор по математике. Действующий эксперт ЕГЭ. Репетиторствует с 2020 года.
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
                {[
                  { value: "86,8", label: "средний балл ЕГЭ-2026" },
                  { value: "56", label: "учеников в сезоне" },
                  { value: "16", label: "набрали 90+ баллов" },
                  { value: "2", label: "набрали 100 баллов" },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="bg-brand-surface rounded-xl p-4 text-center border border-brand-border"
                  >
                    <div className="font-heading font-extrabold text-2xl text-brand-primary mb-1">
                      {stat.value}
                    </div>
                    <div className="text-brand-text-muted text-xs leading-tight">{stat.label}</div>
                  </div>
                ))}
              </div>

              <ul className="space-y-2 text-brand-text-muted text-sm mb-5">
                <li className="flex gap-2">
                  <span className="text-brand-accent font-bold shrink-0">•</span>
                  Проверяет экзаменационные работы ЕГЭ как действующий эксперт - знает критерии изнутри
                </li>
                <li className="flex gap-2">
                  <span className="text-brand-accent font-bold shrink-0">•</span>
                  Сам сдавал профильную математику на 100 и 98 баллов
                </li>
                <li className="flex gap-2">
                  <span className="text-brand-accent font-bold shrink-0">•</span>
                  {teachingYears} лет преподавания, 300 и более учеников за карьеру
                </li>
                <li className="flex gap-2">
                  <span className="text-brand-accent font-bold shrink-0">•</span>
                  Выпускники поступили в МГУ, НИУ ВШЭ, МГТУ им. Баумана, НГУ и другие вузы
                </li>
              </ul>
              <Link
                href="/o-repetitore"
                className="text-brand-primary hover:underline font-medium text-sm transition-colors"
              >
                Подробнее об Артёме и его методике
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-14 md:py-16 bg-brand-surface" id="faq">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8" data-animate>
          <h2 className="font-heading font-bold text-2xl md:text-3xl text-brand-dark text-center mb-10">
            Частые вопросы о баллах ЕГЭ по математике
          </h2>
          <FAQAccordion items={faqItems} bgWhite />
        </div>
      </section>

      {/* Hub link */}
      <section className="py-10 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center" data-animate>
          <p className="text-brand-text-muted">
            Другие статьи о подготовке к ЕГЭ по математике:{" "}
            <Link
              href="/blog"
              className="text-brand-primary hover:underline font-medium"
            >
              блог репетитора Артёма Чернова
            </Link>
            .
          </p>
        </div>
      </section>

      {/* CTA Bottom */}
      <section className="py-16 md:py-20 bg-brand-primary text-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center" data-animate>
          <h2 className="font-heading font-extrabold text-2xl md:text-3xl mb-4">
            Нужен конкретный план подготовки к ЕГЭ?
          </h2>
          <p className="text-white/80 mb-8 text-lg leading-relaxed">
            На пробном уроке Артём разберёт ваш уровень, скажет, какой балл реально
            набрать при вашем стартовом уровне и сколько времени на это нужно. Пробный
            урок бесплатный.
          </p>
          <a
            href={telegramUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Записаться на пробный урок - Telegram @${TELEGRAM_USERNAME}`}
            className="inline-flex items-center gap-2 font-body font-bold rounded-xl transition-colors px-8 py-4 text-lg bg-brand-accent text-white hover:bg-brand-accent-dark focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-brand-primary"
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
    </>
  );
}

// ---------------------------------------------------------------------------
// Главный компонент страницы
// ---------------------------------------------------------------------------

export default async function BlogArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = articles[slug];
  if (!article) notFound();

  const { meta } = article;
  const PAGE_URL = `${SITE_URL}/blog/${slug}`;
  const teachingYears =
    new Date().getFullYear() - clientData.credentials.tutoring_since_year;
  const telegramUrl = getTelegramCTAUrl(article.telegramMessage);

  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Главная", href: "/" },
          { name: "Блог", href: "/blog" },
          { name: meta.h1, href: `/blog/${slug}` },
        ]}
      />
      <ArticleSchema
        title={meta.h1}
        description={meta.description}
        url={`/blog/${slug}`}
        datePublished={meta.publishDate}
        imageUrl={`${PAGE_URL}/opengraph-image`}
      />
      <Header />
      <main id="main-content">
        {slug === "skolko-ballov-ege-matematika-profil" && (
          <ArticleSkolkoBallov
            telegramUrl={telegramUrl}
            teachingYears={teachingYears}
          />
        )}
      </main>
      <Footer />
    </>
  );
}
