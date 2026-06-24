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
const PAGE_URL = `${SITE_URL}/ege/zadaniya/19`;

// title: 60 символов
// description: 151 символ
export const metadata: Metadata = {
  title: {
    absolute:
      "19 задание ЕГЭ профиль: теория чисел - разбор | Артём Чернов",
  },
  description:
    "Задание 19 профиль ЕГЭ по математике: теория чисел, 4 балла, 3 подзадачи. Делимость, НОД, признаки. Разбор с алгоритмом от эксперта ЕГЭ Артёма Чернова.",
  alternates: {
    canonical: PAGE_URL,
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Задание 19 ЕГЭ профиль: разбор теории чисел",
    description:
      "Все типы задания 19 профильного ЕГЭ по математике: карточки, делимость, доказательства. Алгоритм подзадач а/б/в, критерии, типичные ошибки. Действующий эксперт ЕГЭ Артём Чернов.",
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
        alt: "Задание 19 ЕГЭ профильная математика - разбор теории чисел и алгоритм решения",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Задание 19 ЕГЭ профиль: разбор теории чисел",
    description:
      "Карточки, делимость, НОД. Алгоритм подзадач а/б/в и критерии оценки. Действующий эксперт ЕГЭ Артём Чернов.",
    images: [
      {
        url: `${SITE_URL}/opengraph-image`,
        alt: "Задание 19 ЕГЭ профильная математика - разбор теории чисел и алгоритм решения",
      },
    ],
  },
  other: {
    "theme-color": siteConfig.brand.colors.primary,
  },
};

const telegramUrl = getTelegramCTAUrl(
  "Здравствуйте! Хочу разобрать задание 19 ЕГЭ по математике и подготовиться к профилю."
);

const howToSchema = {
  "@context": "https://schema.org",
  "@type": "HowTo",
  name: "Как решить задание 19 ЕГЭ по профильной математике - теория чисел",
  description:
    "Алгоритм решения задания 19 профильного ЕГЭ по трём подзадачам а, б, в: конструктивный пример, доказательство, поиск экстремального значения.",
  totalTime: "PT40M",
  step: [
    {
      "@type": "HowToStep",
      name: "Прочитать условие и выписать ограничения",
      text: "Внимательно прочитайте задачу. Выпишите: сколько всего карточек (или чисел), какие условия на синие (или объект А), какие условия на красные (или объект Б), что требуется доказать или найти в каждом пункте. Не торопитесь - непонимание условия убивает все 4 балла.",
    },
    {
      "@type": "HowToStep",
      name: "Подзадача а): привести конструктивный пример",
      text: "Пункт а) обычно спрашивает: 'Может ли быть N карточек синего цвета?'. Ответ 'да' требует конкретного примера с числами. Ответ 'нет' требует доказательства. Подберите простые числа, удовлетворяющие условиям: делимость, различность, среднее арифметическое. Проверьте каждое ограничение.",
    },
    {
      "@type": "HowToStep",
      name: "Подзадача б): усложнённый случай",
      text: "Пункт б) аналогичен а), но с другими числами или строгим доказательством. Если нужно доказать невозможность, используйте метод от противного: предположите, что такое количество возможно, и получите противоречие с делимостью или неравенством. Признаки делимости на 3, 9, 11 часто дают противоречие.",
    },
    {
      "@type": "HowToStep",
      name: "Подзадача в): найти экстремальное значение",
      text: "Пункт в) обычно просит найти наибольшее или наименьшее возможное количество. Используйте результаты а) и б): они очерчивают границы. Доказательство состоит из двух частей - показать пример с найденным числом и доказать, что большего (или меньшего) быть не может.",
    },
    {
      "@type": "HowToStep",
      name: "Оформить решение и проверить критерии",
      text: "Каждый пункт а/б/в оформляется отдельно. За а) и б) по 1 баллу, за в) до 2 баллов. Критерий: логика должна быть записана словами, не только числами. Частичные баллы дают даже за неполное решение. Проверьте все ограничения из условия - одна упущенная деталь обнуляет пункт.",
    },
  ],
};

const faqSchemaData = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Сколько баллов дают за задание 19 ЕГЭ профильной математики?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "За задание 19 профильного ЕГЭ по математике можно получить 4 первичных балла - это максимум для одного задания второй части. В переводе в тестовые - около 9-10 баллов. Задание состоит из трёх подзадач а/б/в: за а) 1 балл, за б) 1 балл, за в) до 2 баллов. Частичные баллы возможны - правильно решённые подзадачи засчитываются отдельно.",
      },
    },
    {
      "@type": "Question",
      name: "Что такое задание 19 с синими и красными карточками в ЕГЭ профиль?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Классический тип задания 19 профиль: есть синие и красные карточки, на каждой написано натуральное число. Условие задаёт ограничения - например, на синих все числа различные и делятся на 5, среднее арифметическое всех равно 16, наибольшее число на красной зависит от количества синих. Требуется: а/б) определить, может ли быть указанное количество карточек, в) найти наибольшее или наименьшее возможное количество.",
      },
    },
    {
      "@type": "Question",
      name: "Почему задание 19 выполняют только около 2% участников ЕГЭ?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Задание 19 требует не просто знания формул, а умения строить математические доказательства - этому не учат в большинстве школ. Тема теории чисел почти не входит в стандартный школьный курс: делимость, НОД/НОК, признаки делимости на 11 или алгоритм Евклида изучаются поверхностно. При целенаправленной подготовке можно довести результат до стабильных 3-4 баллов за 2-3 месяца.",
      },
    },
    {
      "@type": "Question",
      name: "Нужно ли задание 19 при цели 80+ баллов на ЕГЭ?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "При цели 80+ баллов задание 19 желательно, но не обязательно: 80 можно взять за счёт части 1 (12 заданий) и заданий 13-17. При цели 90+ или 100 баллов задание 19 нужно брать хотя бы на 2-3 балла из 4. Стратегия: сначала стабилизировать задания 1-12 и 13, потом начинать разбирать 19.",
      },
    },
    {
      "@type": "Question",
      name: "Какую теорию нужно знать для задания 19 ЕГЭ профиль?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Для задания 19 нужно знать: признаки делимости (на 2, 3, 4, 5, 9, 11), понятие наибольшего общего делителя (НОД) и наименьшего общего кратного (НОК), алгоритм Евклида, основную теорему арифметики (разложение на простые множители), свойства натуральных чисел и остатков. Также пригодится умение работать со средним арифметическим множества чисел через суммы.",
      },
    },
  ],
};

const faqItems = [
  {
    question:
      "Сколько баллов дают за задание 19 ЕГЭ профильной математики?",
    answer:
      "4 первичных балла - максимум из всех заданий второй части. В тестовых - около 9-10 баллов. Подзадачи а) и б) по 1 баллу каждая, в) до 2 баллов. Частичные баллы возможны: решили а) и б) - получили 2 балла, даже если в) не вышло.",
  },
  {
    question:
      "Что такое задание 19 с синими и красными карточками?",
    answer:
      "Классический формат: есть карточки двух цветов, на каждой натуральное число. Условие задаёт ограничения (делимость, различность, среднее, зависимость между карточками). Три пункта: а/б) может ли быть указанное количество, в) найти наибольшее/наименьшее возможное. Встречается не только про карточки - задача может быть про натуральные числа с условиями на делители или суммы.",
  },
  {
    question:
      "Почему задание 19 выполняют только около 2% участников?",
    answer:
      "Нужно строить математические доказательства - этому не учат в большинстве школ. Теория чисел (делимость, НОД, признаки делимости на 11) почти не входит в стандартный курс. При целенаправленной подготовке - 3-4 балла реально за 2-3 месяца.",
  },
  {
    question:
      "Нужно ли задание 19 при цели 80 баллов?",
    answer:
      "При цели 80+ задание 19 желательно, но не обязательно: 80 берётся за часть 1 и задания 13-17. При цели 90+ нужно брать 19 хотя бы на 2-3 балла. Стратегия: сначала стабилизировать первую часть, потом добавлять задания второй.",
  },
  {
    question:
      "Какую теорию знать для задания 19 ЕГЭ профиль?",
    answer:
      "Обязательно: признаки делимости на 2, 3, 4, 5, 9, 11; НОД и НОК; алгоритм Евклида; основная теорема арифметики; свойства остатков. Дополнительно: среднее арифметическое через суммы, свойства простых чисел, метод от противного для доказательств.",
  },
];

const theoryTopics = [
  {
    title: "Признаки делимости",
    desc: "На 2, 3, 4, 5, 9, 11 и 12. Самое часто используемое в задании 19. Признак делимости на 11 через разность сумм цифр встречается в каждом третьем варианте.",
    badge: "Базовый уровень",
  },
  {
    title: "НОД и НОК",
    desc: "Наибольший общий делитель и наименьшее общее кратное. Алгоритм Евклида для нахождения НОД. Свойство: НОД(a, b) x НОК(a, b) = a x b.",
    badge: "Средний уровень",
  },
  {
    title: "Остатки от деления",
    desc: "Если число даёт остаток r при делении на m, пишем: a = mq + r. Сложение и умножение с остатками: (a + b) mod m = ((a mod m) + (b mod m)) mod m. Используется для доказательств невозможности.",
    badge: "Средний уровень",
  },
  {
    title: "Основная теорема арифметики",
    desc: "Любое натуральное число >1 единственным образом разлагается в произведение простых чисел. Помогает в задачах на количество делителей и свойства конкретных чисел.",
    badge: "Высокий уровень",
  },
  {
    title: "Доказательство от противного",
    desc: "Предположим, что утверждение неверно. Выводим следствия и получаем противоречие (например, сумма не может делиться на 9, но по условию должна). Значит, предположение неверно.",
    badge: "Метод доказательства",
  },
];

const commonMistakes = [
  {
    mistake: "Не проверить ВСЕ условия задачи",
    fix: "Выписывайте каждое ограничение из условия отдельной строкой. Пропустили одно - весь пункт аннулируется.",
  },
  {
    mistake: "Пример без проверки",
    fix: "Приводя конструктивный пример в пункте а), явно проверяйте каждое условие задачи для своего примера. Эксперт должен увидеть проверку.",
  },
  {
    mistake: "Доказательство словами без математики",
    fix: "Нельзя писать 'очевидно' или 'понятно, что'. Каждый шаг - формула или признак делимости с пояснением.",
  },
  {
    mistake: "В пункте в) только пример без доказательства невозможности большего",
    fix: "За наибольшее/наименьшее значение нужно: 1) показать пример с этим числом, 2) доказать, что больше (или меньше) невозможно. Без второй части - максимум 1 балл из 2.",
  },
];

export default function Zadanie19Page() {
  const personName = clientData.brand.person_name_short ?? "Артём";
  const personFullName = clientData.brand.person_full_name ?? "Чернов Артём Сергеевич";

  const breadcrumbItems = [
    { name: "Главная", href: "/" },
    { name: "Задания ЕГЭ профиль", href: "/ege/zadaniya" },
    { name: "Задание 19", href: "/ege/zadaniya/19" },
  ];

  return (
    <>
      <Header />
      <BreadcrumbSchema items={breadcrumbItems} />
      <JsonLd data={howToSchema} />
      <JsonLd data={faqSchemaData} />

      <main id="main-content">
        {/* Hero */}
        <section className="bg-brand-dark py-14 md:py-18">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8" data-animate>
            {/* Breadcrumbs */}
            <nav aria-label="Навигация" className="mb-6">
              <ol className="flex flex-wrap items-center gap-1.5 text-sm text-slate-400">
                <li>
                  <Link href="/" className="hover:text-white transition-colors">
                    Главная
                  </Link>
                </li>
                <li className="text-slate-600" aria-hidden="true">/</li>
                <li>
                  <Link
                    href="/ege/zadaniya"
                    className="hover:text-white transition-colors"
                  >
                    Задания ЕГЭ профиль
                  </Link>
                </li>
                <li className="text-slate-600" aria-hidden="true">/</li>
                <li className="text-slate-300" aria-current="page">
                  Задание 19
                </li>
              </ol>
            </nav>

            <div className="flex flex-wrap items-center gap-3 mb-5">
              <span className="bg-brand-accent text-white text-sm font-semibold px-3 py-1 rounded-full">
                19 задание
              </span>
              <span className="bg-slate-700 text-slate-300 text-sm px-3 py-1 rounded-full">
                Теория чисел
              </span>
              <span className="bg-slate-700 text-slate-300 text-sm px-3 py-1 rounded-full">
                4 первичных балла
              </span>
              <span className="bg-slate-700 text-slate-300 text-sm px-3 py-1 rounded-full">
                Высокая сложность
              </span>
            </div>

            <h1 className="font-heading font-bold text-3xl md:text-4xl lg:text-5xl text-white mb-5 leading-tight">
              Задание 19 ЕГЭ по профильной математике: разбор и алгоритм решения
            </h1>

            <p className="text-slate-300 text-lg md:text-xl leading-relaxed mb-8 max-w-3xl">
              Задание 19 профильного ЕГЭ по математике - это теория чисел: три
              подзадачи а/б/в, 4 первичных балла и средний процент выполнения
              около 2%. Разбираем структуру, классический тип с карточками,
              теорию делимости и алгоритм доказательств.
            </p>

            <div className="flex flex-wrap gap-3">
              <a
                href={telegramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-brand-accent hover:bg-orange-500 text-white font-semibold px-6 py-3 rounded-xl transition-colors"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="w-5 h-5"
                  aria-hidden="true"
                >
                  <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
                </svg>
                Разобрать задание 19 с репетитором
              </a>
              <Link
                href="/probnyj-urok"
                className="inline-flex items-center gap-2 border border-slate-500 hover:border-white text-slate-300 hover:text-white font-semibold px-6 py-3 rounded-xl transition-colors"
              >
                Бесплатный пробный урок
              </Link>
            </div>
          </div>
        </section>

        {/* Что такое задание 19 */}
        <section className="py-14 md:py-16 bg-white">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8" data-animate>
            <h2 className="font-heading font-bold text-2xl md:text-3xl text-brand-dark mb-6">
              Что такое задание 19 ЕГЭ профиль: тема и структура
            </h2>
            <div className="grid md:grid-cols-2 gap-8 items-start">
              <div>
                <p className="text-brand-text-muted text-lg leading-relaxed mb-4">
                  Задание 19 - единственное задание второй части профильного
                  ЕГЭ, посвящённое теории чисел. Тема кодификатора: «Числа и их
                  свойства». Задача состоит из трёх подзадач (а, б, в) и
                  суммарно стоит 4 первичных балла - столько же, сколько всё
                  задание 13 или 14.
                </p>
                <p className="text-brand-text-muted text-lg leading-relaxed mb-4">
                  По структуре КИМ задание 19 входит в блок заданий высокого
                  уровня сложности (наряду с 18). Это не случайно: решение
                  требует умения доказывать математические утверждения - навыка,
                  которого нет в базовой школьной программе.
                </p>
                <p className="text-brand-text-muted leading-relaxed">
                  Средний процент выполнения по стране - около 2%. Это значит,
                  что хорошая подготовка именно к этому заданию уже выгодно
                  отличает вас от большинства участников.
                </p>
              </div>
              <div className="bg-brand-surface rounded-2xl p-6 space-y-4">
                <h3 className="font-heading font-bold text-brand-dark text-lg mb-4">
                  Параметры задания 19
                </h3>
                {[
                  { label: "Тема", value: "Теория чисел / числа и их свойства" },
                  { label: "Часть ЕГЭ", value: "Вторая (развёрнутый ответ)" },
                  { label: "Первичных баллов", value: "4 (максимум)" },
                  { label: "Подзадач", value: "3: пункты а), б), в)" },
                  { label: "Время на решение", value: "около 40 минут" },
                  { label: "Уровень сложности", value: "Высокий" },
                  { label: "Средний процент выполнения", value: "около 2%" },
                ].map(({ label, value }) => (
                  <div
                    key={label}
                    className="flex justify-between items-start border-b border-slate-200 pb-3 last:border-0 last:pb-0"
                  >
                    <span className="text-brand-text-muted text-sm">{label}</span>
                    <span className="font-semibold text-brand-dark text-sm text-right max-w-[55%]">
                      {value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Баллы */}
        <section className="py-14 md:py-16 bg-brand-surface">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8" data-animate>
            <h2 className="font-heading font-bold text-2xl md:text-3xl text-brand-dark mb-6">
              Сколько баллов за задание 19 ЕГЭ профиль и почему их стоит брать
            </h2>
            <div className="grid md:grid-cols-3 gap-6 mb-8">
              {[
                {
                  pkt: "Пункт а)",
                  balls: "1 балл",
                  desc: "Конструктивный пример или простое доказательство. Пункт а) - самый доступный: часто достаточно подобрать числа, удовлетворяющие условию.",
                  color: "text-green-700 bg-green-50 border-green-200",
                },
                {
                  pkt: "Пункт б)",
                  balls: "1 балл",
                  desc: "Усложнённый случай: другое число или нужно доказать невозможность. Требует аккуратного рассуждения с признаками делимости или методом от противного.",
                  color: "text-amber-700 bg-amber-50 border-amber-200",
                },
                {
                  pkt: "Пункт в)",
                  balls: "до 2 баллов",
                  desc: "Экстремальное значение: найти наибольшее или наименьшее количество. Нужен пример с ответом плюс доказательство, что большего быть не может.",
                  color: "text-red-700 bg-red-50 border-red-200",
                },
              ].map(({ pkt, balls, desc, color }) => (
                <div
                  key={pkt}
                  className={`rounded-2xl border p-5 ${color}`}
                >
                  <div className="flex justify-between items-center mb-3">
                    <span className="font-heading font-bold text-lg">{pkt}</span>
                    <span className="font-bold text-xl">{balls}</span>
                  </div>
                  <p className="text-sm leading-relaxed">{desc}</p>
                </div>
              ))}
            </div>
            <div className="bg-white rounded-2xl p-6 border border-slate-200">
              <h3 className="font-heading font-bold text-brand-dark text-lg mb-3">
                Почему 4 балла за задание 19 - это выгодно
              </h3>
              <p className="text-brand-text-muted leading-relaxed mb-3">
                Первичный балл за задание 19 конвертируется в тестовые по той
                же шкале, что и другие задания второй части. Полные 4 балла за
                задание 19 добавляют около 9-10 тестовых баллов - это разница
                между 85 и 95 на ЕГЭ.
              </p>
              <p className="text-brand-text-muted leading-relaxed">
                Частичные баллы тоже работают: даже правильно решённый пункт
                а) при неверных б) и в) даёт 1 балл. При цели 90+: задание 19
                - обязательный приоритет. При цели 80+: стоит взять хотя бы
                пункт а) - это реально за 1-2 месяца подготовки.
              </p>
            </div>
          </div>
        </section>

        {/* Типы задач */}
        <section className="py-14 md:py-16 bg-white">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8" data-animate>
            <h2 className="font-heading font-bold text-2xl md:text-3xl text-brand-dark mb-3">
              Типы задач в задании 19: карточки и доказательства
            </h2>
            <p className="text-brand-text-muted text-lg mb-8 max-w-3xl">
              Задание 19 ЕГЭ профиль встречается в нескольких форматах. Самый
              распространённый - задача с синими и красными карточками. Но на
              экзамене встречаются и другие конструкции.
            </p>

            <div className="space-y-6">
              {/* Тип 1: карточки */}
              <div className="bg-brand-surface rounded-2xl p-6">
                <div className="flex flex-wrap items-center gap-3 mb-4">
                  <h3 className="font-heading font-bold text-brand-dark text-xl">
                    Тип 1: синие и красные карточки (самый частый)
                  </h3>
                  <span className="text-xs font-semibold bg-brand-primary text-white px-2 py-0.5 rounded-full">
                    Классика
                  </span>
                </div>
                <p className="text-brand-text-muted mb-4 leading-relaxed">
                  Есть карточки двух цветов с натуральными числами. Условие
                  задаёт ограничения на каждую группу: например, на синих все
                  числа различны и делятся на 5, среднее арифметическое всех
                  карточек равно 16, а наибольшее число на красной карточке
                  зависит от количества синих.
                </p>
                <div className="bg-white rounded-xl p-4 border border-slate-200 text-sm font-mono leading-relaxed text-brand-dark">
                  <p className="font-sans font-semibold text-brand-text-muted text-xs mb-2 uppercase tracking-wide">
                    Пример условия
                  </p>
                  <p>
                    Есть синие и красные карточки (всего 50 штук, хотя бы по
                    одной каждого цвета). На каждой написано натуральное число.
                    На синих все числа различные и кратные 5. Среднее
                    арифметическое всех чисел на всех карточках равно 16.
                    Наибольшее число на красных равно удвоенному количеству
                    синих.
                  </p>
                  <p className="mt-2 text-brand-text-muted">
                    а) Может ли синих карточек быть 10?
                    <br />
                    б) Может ли синих карточек быть 20?
                    <br />
                    в) Какое наибольшее количество синих карточек может быть?
                  </p>
                </div>
              </div>

              {/* Тип 2: натуральные числа */}
              <div className="bg-brand-surface rounded-2xl p-6">
                <div className="flex flex-wrap items-center gap-3 mb-4">
                  <h3 className="font-heading font-bold text-brand-dark text-xl">
                    Тип 2: натуральные числа с условиями на делители
                  </h3>
                  <span className="text-xs font-semibold bg-slate-600 text-white px-2 py-0.5 rounded-full">
                    Встречается реже
                  </span>
                </div>
                <p className="text-brand-text-muted leading-relaxed">
                  Условие формулируется напрямую через числа: «Найдите все
                  натуральные числа n такие, что ...» или «Доказать, что
                  выражение делится на ...». Требует знания признаков
                  делимости, НОД, разложения на множители. Структура подзадач
                  а/б/в сохраняется.
                </p>
              </div>

              {/* Тип 3: числовые последовательности */}
              <div className="bg-brand-surface rounded-2xl p-6">
                <div className="flex flex-wrap items-center gap-3 mb-4">
                  <h3 className="font-heading font-bold text-brand-dark text-xl">
                    Тип 3: числовые последовательности и прогрессии
                  </h3>
                  <span className="text-xs font-semibold bg-slate-600 text-white px-2 py-0.5 rounded-full">
                    Редкий
                  </span>
                </div>
                <p className="text-brand-text-muted leading-relaxed">
                  Условие связывает элементы последовательности через
                  арифметические или геометрические прогрессии плюс условие
                  делимости. Требует понимания формул суммы прогрессии и
                  свойств натуральных чисел одновременно.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Теория */}
        <section className="py-14 md:py-16 bg-brand-surface">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8" data-animate>
            <h2 className="font-heading font-bold text-2xl md:text-3xl text-brand-dark mb-3">
              Теория для задания 19 ЕГЭ: что нужно знать
            </h2>
            <p className="text-brand-text-muted text-lg mb-8 max-w-3xl">
              Теория чисел для ЕГЭ - не весь университетский курс, а конкретный
              набор инструментов. Ниже - только то, что реально встречается в
              задании 19 профиль.
            </p>
            <div className="space-y-4">
              {theoryTopics.map(({ title, desc, badge }) => (
                <div
                  key={title}
                  className="bg-white rounded-2xl p-5 border border-slate-200 flex flex-col sm:flex-row sm:items-start gap-4"
                >
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-2 mb-2">
                      <h3 className="font-heading font-bold text-brand-dark text-lg">
                        {title}
                      </h3>
                      <span className="text-xs bg-brand-surface text-brand-text-muted border border-slate-200 px-2 py-0.5 rounded-full">
                        {badge}
                      </span>
                    </div>
                    <p className="text-brand-text-muted leading-relaxed text-sm">
                      {desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-6 bg-white rounded-2xl p-5 border border-slate-200">
              <p className="text-brand-text-muted text-sm leading-relaxed">
                <strong className="text-brand-dark">Важно:</strong> большинство
                школьников знают признаки делимости на 2, 3 и 5 - и пытаются
                ими обойтись. Но задание 19 часто строится на делимости на 9
                или 11, а также на методе остатков. Если ваша теоретическая
                база заканчивается на признаке делимости на 3 - это и есть
                главный пробел, который нужно закрыть.
              </p>
            </div>
          </div>
        </section>

        {/* Алгоритм решения */}
        <section className="py-14 md:py-16 bg-white">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8" data-animate>
            <h2 className="font-heading font-bold text-2xl md:text-3xl text-brand-dark mb-3">
              Как решать задание 19 ЕГЭ по математике: алгоритм по подзадачам
            </h2>
            <p className="text-brand-text-muted text-lg mb-8 max-w-3xl">
              Алгоритм ниже - не теоретический, а практический: именно по
              такой схеме{" "}
              <Link
                href="/o-repetitore"
                className="text-brand-primary hover:underline"
              >
                {personName}
              </Link>{" "}
              разбирает задание 19 на занятиях.
            </p>

            <div className="space-y-6">
              {/* Шаг 0 */}
              <div className="flex gap-4 items-start">
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-brand-primary text-white font-bold flex items-center justify-center text-lg">
                  0
                </div>
                <div className="flex-1 pt-1">
                  <h3 className="font-heading font-bold text-brand-dark text-lg mb-2">
                    Выписать ВСЕ ограничения из условия
                  </h3>
                  <p className="text-brand-text-muted leading-relaxed">
                    Перечитайте задачу трижды. Выпишите каждое ограничение
                    отдельной строкой: «синих карточек N штук», «числа на синих
                    различные», «числа на синих кратны 5», «среднее всех = 16»,
                    «наибольшее на красных = 2N». Пропуск одного ограничения -
                    ошибка в каждом пункте.
                  </p>
                </div>
              </div>

              {/* Шаг а */}
              <div className="flex gap-4 items-start">
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-green-600 text-white font-bold flex items-center justify-center text-lg">
                  а
                </div>
                <div className="flex-1 pt-1">
                  <h3 className="font-heading font-bold text-brand-dark text-lg mb-2">
                    Подзадача а): конструктивный пример или опровержение
                  </h3>
                  <p className="text-brand-text-muted leading-relaxed mb-3">
                    Пункт а) обычно спрашивает: «Может ли синих карточек быть
                    10?». Если ответ «да» - приведите конкретный пример с
                    числами. Если «нет» - докажите невозможность.
                  </p>
                  <div className="bg-green-50 border border-green-200 rounded-xl p-4 text-sm text-green-800">
                    <strong>Как строить пример:</strong> возьмите наименьшие
                    возможные числа, удовлетворяющие делимости. Проверьте
                    условие на среднее арифметическое: сумма / (N + количество
                    красных) = 16. Если не сходится - скорректируйте числа.
                    Важно: числа на синих должны быть различными.
                  </div>
                </div>
              </div>

              {/* Шаг б */}
              <div className="flex gap-4 items-start">
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-amber-500 text-white font-bold flex items-center justify-center text-lg">
                  б
                </div>
                <div className="flex-1 pt-1">
                  <h3 className="font-heading font-bold text-brand-dark text-lg mb-2">
                    Подзадача б): доказательство невозможности
                  </h3>
                  <p className="text-brand-text-muted leading-relaxed mb-3">
                    Пункт б) обычно требует доказать невозможность. Метод: от
                    противного. Предположим, что N синих карточек существует.
                    Тогда выводим следствие для суммы или конкретного числа и
                    получаем противоречие.
                  </p>
                  <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 text-sm text-amber-800">
                    <strong>Пример хода рассуждений:</strong> N синих = 20.
                    Минимальная сумма на синих: 5 + 10 + 15 + ... + 100 = 1050.
                    Сумма красных = 16 x 50 - 1050 = 750. При N = 20 красных
                    30, наибольшее на красных = 2 x 20 = 40. Но 30 различных
                    натуральных чисел с наибольшим 40 имеют минимальную сумму
                    не менее ... - здесь и возникает противоречие.
                  </div>
                </div>
              </div>

              {/* Шаг в */}
              <div className="flex gap-4 items-start">
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-red-600 text-white font-bold flex items-center justify-center text-lg">
                  в
                </div>
                <div className="flex-1 pt-1">
                  <h3 className="font-heading font-bold text-brand-dark text-lg mb-2">
                    Подзадача в): найти наибольшее или наименьшее значение
                  </h3>
                  <p className="text-brand-text-muted leading-relaxed mb-3">
                    Пункт в) требует двух частей: показать, что найденное
                    значение достижимо (пример), и доказать, что большего (или
                    меньшего) быть не может. Без второй части - только 1 балл
                    из 2.
                  </p>
                  <div className="bg-red-50 border border-red-200 rounded-xl p-4 text-sm text-red-800">
                    <strong>Структура ответа на в):</strong> «Ответ: N = K.
                    1) Пример при N = K: [числа]. Проверка: [проверяем каждое
                    условие]. 2) Докажем, что N не может быть больше K: [вывод
                    противоречия из предположения N = K + 1 или N = K + 2]».
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Типичные ошибки */}
        <section className="py-14 md:py-16 bg-brand-surface">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8" data-animate>
            <h2 className="font-heading font-bold text-2xl md:text-3xl text-brand-dark mb-3">
              Типичные ошибки при решении задания 19 профильного ЕГЭ
            </h2>
            <p className="text-brand-text-muted text-lg mb-8 max-w-3xl">
              {personName} проверял работы на ЕГЭ как действующий эксперт. Ниже
              - реальные ошибки, за которые снимают баллы чаще всего.
            </p>
            <div className="space-y-4">
              {commonMistakes.map(({ mistake, fix }) => (
                <div
                  key={mistake}
                  className="bg-white rounded-2xl p-5 border border-slate-200"
                >
                  <div className="flex items-start gap-3 mb-3">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5"
                      aria-hidden="true"
                    >
                      <circle cx="12" cy="12" r="10" />
                      <line x1="15" y1="9" x2="9" y2="15" />
                      <line x1="9" y1="9" x2="15" y2="15" />
                    </svg>
                    <p className="font-semibold text-brand-dark">{mistake}</p>
                  </div>
                  <div className="flex items-start gap-3 pl-8">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5"
                      aria-hidden="true"
                    >
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    <p className="text-brand-text-muted text-sm leading-relaxed">
                      {fix}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Как готовиться */}
        <section className="py-14 md:py-16 bg-white">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8" data-animate>
            <h2 className="font-heading font-bold text-2xl md:text-3xl text-brand-dark mb-6">
              Задание 19 в контексте стратегии подготовки к ЕГЭ
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              {[
                {
                  goal: "Цель: 70 баллов",
                  rec: "Задание 19 пропускаем полностью. Фокус на стабильном решении первой части (задания 1-12) и заданий 13-15.",
                  bg: "bg-slate-50 border-slate-200",
                },
                {
                  goal: "Цель: 80 баллов",
                  rec: "Стоит разобрать задание 19 и научиться брать пункт а) - 1 балл из 4 реально за 2-3 недели подготовки.",
                  bg: "bg-amber-50 border-amber-200",
                },
                {
                  goal: "Цель: 90+ баллов",
                  rec: "Задание 19 обязательно: нужно брать стабильно 3-4 балла. Это значит уверенная теория и 30-40 разобранных задач на доказательства.",
                  bg: "bg-green-50 border-green-200",
                },
              ].map(({ goal, rec, bg }) => (
                <div
                  key={goal}
                  className={`rounded-2xl border p-5 ${bg}`}
                >
                  <h3 className="font-heading font-bold text-brand-dark text-lg mb-3">
                    {goal}
                  </h3>
                  <p className="text-brand-text-muted text-sm leading-relaxed">
                    {rec}
                  </p>
                </div>
              ))}
            </div>
            <div className="mt-8 bg-brand-surface rounded-2xl p-6">
              <div className="flex gap-4 items-start">
                <Image
                  src={siteConfig.images.portrait_formal}
                  alt={`${personFullName}, действующий эксперт ЕГЭ по математике`}
                  width={64}
                  height={64}
                  className="rounded-full flex-shrink-0 object-cover"
                  priority={false}
                />
                <div>
                  <p className="text-brand-dark font-semibold mb-1">
                    {personName} - действующий эксперт ЕГЭ по математике
                  </p>
                  <p className="text-brand-text-muted text-sm leading-relaxed">
                    Задание 19 - моё любимое в второй части. Оно честное: либо
                    вы понимаете, как строить доказательства - и берёте 3-4
                    балла, либо нет. Никакого угадывания. За 2 месяца
                    систематической работы над теорией чисел почти каждый
                    ученик выходит на стабильные 2-3 балла.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Результаты учеников */}
        <section className="py-14 md:py-16 bg-brand-surface">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8" data-animate>
            <h2 className="font-heading font-bold text-2xl md:text-3xl text-brand-dark mb-8 text-center">
              Результаты учеников на ЕГЭ по математике 2026
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                {
                  value: "86,8",
                  label: "средний балл учеников",
                  sub: "ЕГЭ-2026, 56 учеников",
                },
                {
                  value: "16",
                  label: "учеников набрали 90+ баллов",
                  sub: "из 56 в потоке 2026",
                },
                {
                  value: "2",
                  label: "стобалльных результата",
                  sub: "профильная математика",
                },
                {
                  value: "300+",
                  label: "учеников за 6 лет",
                  sub: "с 2020 года",
                },
              ].map(({ value, label, sub }) => (
                <div
                  key={label}
                  className="bg-white rounded-2xl p-5 text-center border border-slate-200"
                >
                  <div className="font-heading font-bold text-3xl text-brand-primary mb-1">
                    {value}
                  </div>
                  <div className="text-brand-dark text-sm font-semibold mb-1">
                    {label}
                  </div>
                  <div className="text-brand-text-muted text-xs">{sub}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-14 md:py-16 bg-white" id="faq">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8" data-animate>
            <h2 className="font-heading font-bold text-2xl md:text-3xl text-brand-dark text-center mb-10">
              Частые вопросы про задание 19 ЕГЭ профиль
            </h2>
            <FAQAccordion items={faqItems} bgWhite={false} />
          </div>
        </section>

        {/* Перелинковка на похожие разборы */}
        <section className="py-14 md:py-16 bg-brand-surface">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8" data-animate>
            <h2 className="font-heading font-bold text-2xl md:text-3xl text-brand-dark mb-8">
              Другие разборы заданий профильного ЕГЭ
            </h2>
            <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
              {[
                {
                  href: "/ege/zadaniya/13",
                  num: "13",
                  topic: "Уравнения с отбором корней",
                  balls: "1-2 балла",
                },
                {
                  href: "/ege/zadaniya/16",
                  num: "16",
                  topic: "Финансовая математика",
                  balls: "2 балла",
                },
                {
                  href: "/ege/zadaniya/11",
                  num: "11",
                  topic: "Графики функций",
                  balls: "1 балл",
                },
                {
                  href: "/ege/zadaniya",
                  num: "...",
                  topic: "Все 19 заданий профиля",
                  balls: "Хаб разборов",
                },
                {
                  href: "/ege/temy/metod-ratsionalizatsii",
                  num: "-",
                  topic: "Метод рационализации",
                  balls: "Тема ЕГЭ",
                },
                {
                  href: "/ege/temy/proizvodnaya",
                  num: "-",
                  topic: "Производная в ЕГЭ",
                  balls: "Задания 8, 9, 12",
                },
              ].map(({ href, num, topic, balls }) => (
                <Link
                  key={href}
                  href={href}
                  className="bg-white rounded-2xl p-4 border border-slate-200 hover:border-brand-primary hover:shadow-md transition-all group"
                >
                  <div className="flex items-start justify-between mb-2">
                    <span className="text-xs font-semibold bg-brand-surface text-brand-text-muted px-2 py-0.5 rounded-full">
                      {num !== "-" ? `Задание ${num}` : "Тема"}
                    </span>
                    <span className="text-xs text-brand-text-muted">{balls}</span>
                  </div>
                  <p className="text-brand-dark font-semibold text-sm group-hover:text-brand-primary transition-colors">
                    {topic}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 md:py-20 bg-brand-dark">
          <div
            className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
            data-animate
          >
            <h2 className="font-heading font-bold text-3xl md:text-4xl text-white mb-4">
              Разберите задание 19 с действующим экспертом ЕГЭ
            </h2>
            <p className="text-slate-300 text-lg mb-8 leading-relaxed">
              {personName} - действующий эксперт ЕГЭ по математике: проверяет
              реальные экзаменационные работы и знает критерии изнутри. Первое
              занятие - бесплатно.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a
                href={telegramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-brand-accent hover:bg-orange-500 text-white font-semibold px-8 py-4 rounded-xl transition-colors text-lg"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="w-5 h-5"
                  aria-hidden="true"
                >
                  <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
                </svg>
                Записаться в Telegram
              </a>
              <Link
                href="/probnyj-urok"
                className="inline-flex items-center gap-2 border border-slate-500 hover:border-white text-slate-300 hover:text-white font-semibold px-8 py-4 rounded-xl transition-colors text-lg"
              >
                Узнать про пробный урок
              </Link>
            </div>
            <p className="text-slate-500 text-sm mt-6">
              Пробный урок бесплатен. Формат: онлайн на доске, 60 минут.
            </p>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
