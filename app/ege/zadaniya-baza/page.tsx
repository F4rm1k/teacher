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

// title: 59 chars, description: 144 chars
const SITE_URL = siteConfig.brand.site_url ?? "https://example.com";
const PAGE_URL = `${SITE_URL}/ege/zadaniya-baza`;

export const metadata: Metadata = {
  title: {
    absolute:
      "Задания базовой математики ЕГЭ: все 21 номер | Артём Чернов",
  },
  description:
    "Все 21 задание базового ЕГЭ по математике: темы, баллы, процент выполнения. Эксперт ЕГЭ Артём Чернов. Средний балл 86,8. Пробный урок бесплатен.",
  alternates: {
    canonical: PAGE_URL,
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "21 задание базовой математики ЕГЭ: разбор по номерам",
    description:
      "Полный справочник по 21 заданию базового ЕГЭ по математике: тема, сложность, оценки. Подготовка с действующим экспертом ЕГЭ Артёмом Черновым. Пробный урок бесплатен.",
    url: PAGE_URL,
    siteName: "Артём Чернов - репетитор по математике",
    locale: "ru_RU",
    type: "website",
    images: [
      {
        url: `${SITE_URL}/opengraph-image`,
        width: 1200,
        height: 630,
        alt: "Артём Чернов - разборы 21 задания базового ЕГЭ по математике",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "21 задание базовой математики ЕГЭ: разбор по номерам",
    description:
      "Полный справочник: тема и сложность каждого из 21 заданий базы. Действующий эксперт ЕГЭ, средний балл учеников 86,8.",
    images: [
      {
        url: `${SITE_URL}/opengraph-image`,
        alt: "Артём Чернов - разборы 21 задания базового ЕГЭ по математике",
      },
    ],
  },
  other: {
    "theme-color": siteConfig.brand.colors.primary,
  },
};

const teachingYears =
  new Date().getFullYear() - clientData.credentials.tutoring_since_year;

const telegramMessage =
  "Здравствуйте, хочу записаться на пробный урок по подготовке к ЕГЭ базовая математика";

interface TaskCard {
  number: number;
  topic: string;
  description: string;
  difficulty: "легкий" | "средний" | "сложный";
}

const tasks: TaskCard[] = [
  {
    number: 1,
    topic: "Округление и практические расчеты",
    description:
      "Округление чисел до целых, десятых, сотых. Задачи в бытовом контексте: стройматериалы, покупки, расход топлива. Проверяет умение работать с числами в реальной ситуации.",
    difficulty: "легкий",
  },
  {
    number: 2,
    topic: "Размеры и единицы измерения",
    description:
      "Перевод единиц: метры и километры, граммы и тонны, литры и кубометры, минуты и часы. Нужно знать таблицу мер и соотношения.",
    difficulty: "легкий",
  },
  {
    number: 3,
    topic: "Чтение графиков и диаграмм",
    description:
      "Столбчатые диаграммы, круговые диаграммы, линейные графики. Нужно найти конкретное значение, максимум или минимум по оси. Задание не требует вычислений.",
    difficulty: "легкий",
  },
  {
    number: 4,
    topic: "Действия с формулами",
    description:
      "Подставить значения в формулу и вычислить результат. Встречаются формулы площади, периметра, скорости, стоимости. Нужна аккуратная арифметика.",
    difficulty: "легкий",
  },
  {
    number: 5,
    topic: "Теория вероятностей",
    description:
      "Классическая вероятность: число благоприятных исходов делится на общее число исходов. Задачи с монетами, кубиками, выборками из набора.",
    difficulty: "легкий",
  },
  {
    number: 6,
    topic: "Выбор оптимального варианта",
    description:
      "Среди нескольких вариантов нужно выбрать наиболее выгодный по заданному критерию. Просчитывается каждый вариант, результаты сравниваются.",
    difficulty: "средний",
  },
  {
    number: 7,
    topic: "Анализ таблиц и диаграмм",
    description:
      "Более сложный анализ: нужно сравнить несколько показателей, найти среднее, определить тенденцию. Данные представлены таблицей или составной диаграммой.",
    difficulty: "средний",
  },
  {
    number: 8,
    topic: "Анализ утверждений",
    description:
      "Из нескольких утверждений выбрать верные. Нужна аккуратная работа с условием: проверить каждое утверждение на примере или через определение.",
    difficulty: "средний",
  },
  {
    number: 9,
    topic: "Задачи на клетчатой бумаге",
    description:
      "Задачи на клетчатом поле: найти площадь фигуры, периметр, количество клеток. Простая геометрия без формул - нужна внимательность.",
    difficulty: "средний",
  },
  {
    number: 10,
    topic: "Прикладная планиметрия",
    description:
      "Плоскостная геометрия в реальном контексте: план участка, схема дорог, чертеж здания. Нужно применить формулу площади или теорему Пифагора.",
    difficulty: "средний",
  },
  {
    number: 11,
    topic: "Прикладная стереометрия",
    description:
      "Трехмерная геометрия с практическим сюжетом: тара, упаковка, строительный объем. Формулы объема куба, параллелепипеда, цилиндра.",
    difficulty: "средний",
  },
  {
    number: 12,
    topic: "Геометрия: площади и периметры",
    description:
      "Вычисление площадей и периметров плоских фигур по заданным параметрам. Задание требует знания формул: треугольник, прямоугольник, трапеция, окружность.",
    difficulty: "средний",
  },
  {
    number: 13,
    topic: "Геометрия: объемы тел",
    description:
      "Объем и площадь поверхности пространственных тел: куба, цилиндра, конуса, пирамиды, шара. Нужно выбрать нужную формулу и аккуратно посчитать.",
    difficulty: "средний",
  },
  {
    number: 14,
    topic: "Числовые вычисления",
    description:
      "Вычисления с дробями, степенями, корнями. Упрощение числовых выражений по правилам арифметики. Частый источник ошибок - спешка при подсчетах.",
    difficulty: "средний",
  },
  {
    number: 15,
    topic: "Задачи на проценты",
    description:
      "Скидки, наценки, банковские вклады, налоги, кредиты. Нужно составить пропорцию или применить формулу процентного изменения. Задачи из реальной жизни.",
    difficulty: "средний",
  },
  {
    number: 16,
    topic: "Преобразование выражений",
    description:
      "Алгебраические преобразования: формулы сокращенного умножения, работа с алгебраическими дробями, упрощение. Требует знания тождеств из курса 7-9 класса.",
    difficulty: "средний",
  },
  {
    number: 17,
    topic: "Уравнения",
    description:
      "Линейные и квадратные уравнения. Нужно решить уравнение и записать ответ в виде целого числа или конечной десятичной дроби.",
    difficulty: "средний",
  },
  {
    number: 18,
    topic: "Неравенства и числовая прямая",
    description:
      "Решение линейных и квадратных неравенств. Изображение ответа на числовой прямой. Один из наиболее трудных номеров базы - ошибки в знаках и скобках при объединении промежутков.",
    difficulty: "сложный",
  },
  {
    number: 19,
    topic: "Числа и их свойства",
    description:
      "Задачи на свойства целых чисел: делимость, цифровая запись, остатки от деления. Нет единого алгоритма - нужны логика и систематический перебор.",
    difficulty: "сложный",
  },
  {
    number: 20,
    topic: "Текстовые задачи",
    description:
      "Задачи на движение, работу, концентрации растворов, сплавы. Нужно составить уравнение по условию. Процент выполнения 29% - многие не умеют правильно составить уравнение.",
    difficulty: "сложный",
  },
  {
    number: 21,
    topic: "Задачи на смекалку",
    description:
      "Нестандартные логические и прикладные задачи без строгого алгебраического метода: меридианы, этажи, монеты, бензоколонки. Самые непредсказуемые по сюжету.",
    difficulty: "сложный",
  },
];

const difficultyColors: Record<string, string> = {
  легкий: "bg-green-50 text-green-700 border-green-200",
  средний: "bg-blue-50 text-blue-700 border-blue-200",
  сложный: "bg-red-50 text-red-700 border-red-200",
};

const gradeSections = [
  {
    grade: "3",
    label: "Оценка 3",
    subtitle: "Минимум для аттестата",
    minPoints: 7,
    colorBg: "bg-blue-50",
    colorBorder: "border-blue-200",
    colorText: "text-blue-800",
    tasks: "Задания 1-7 без ошибок",
    tip: "Задания 1-7 (округление, единицы, графики, формулы, вероятность, выбор варианта, анализ таблиц) дают 7 гарантированных баллов при уверенном знании материала. Именно с них стоит начинать подготовку.",
  },
  {
    grade: "4",
    label: "Оценка 4",
    subtitle: "Хорошая оценка",
    minPoints: 12,
    colorBg: "bg-orange-50",
    colorBorder: "border-orange-200",
    colorText: "text-orange-800",
    tasks: "Задания 1-17 (из них 12+ правильно)",
    tip: "Нужно уверенно решать задания 1-10 и разбираться в заданиях 11-17 (геометрия, проценты, преобразования, уравнения). Сложные задания 18-21 здесь не обязательны - дают дополнительный запас.",
  },
  {
    grade: "5",
    label: "Оценка 5",
    subtitle: "Отличная оценка",
    minPoints: 17,
    colorBg: "bg-brand-surface",
    colorBorder: "border-brand-border",
    colorText: "text-brand-dark",
    tasks: "Задания 1-21 (из них 17+ правильно)",
    tip: "Часть 1-17 - без ошибок или с минимальными потерями. Плюс нужно уверенно решать хотя бы 3-4 из сложных заданий 18-21. Самое непредсказуемое - задание 21, поэтому начинать готовить его стоит заранее.",
  },
];

const hardTasks = [
  {
    number: 18,
    topic: "Неравенства",
    why: "Ошибки в знаках при умножении на отрицательное число, путаница с направлением неравенства. На числовой прямой - неверная расстановка скобок.",
    howToPrepare:
      "Отработать алгоритм: решить неравенство, нарисовать числовую прямую, правильно расставить скобки в ответе. Разобрать 15-20 примеров с проверкой.",
  },
  {
    number: 19,
    topic: "Свойства чисел",
    why: "Нет шаблонного алгоритма. Нужна логика, перебор вариантов, умение работать с делимостью и цифровой записью числа.",
    howToPrepare:
      "Изучить базовые признаки делимости (на 2, 3, 5, 9, 10). Разобрать типичные сюжеты: двузначные и трехзначные числа, цифры на определенных позициях.",
  },
  {
    number: 20,
    topic: "Текстовые задачи",
    why: "Сложность - в составлении уравнения, а не в его решении. Студенты теряются при переводе условия в математическую запись, особенно на работу и смеси.",
    howToPrepare:
      "Освоить типовые схемы: движение (скорость, время, расстояние), работа (производительность, время), концентрация (смеси и растворы). По 5-7 задач на каждый тип.",
  },
  {
    number: 21,
    topic: "Задачи на смекалку",
    why: "Непредсказуемый сюжет: меридианы на глобусе, монеты, нумерация квартир, распилка деталей. Одна задача не похожа на другую, формульного решения нет.",
    howToPrepare:
      "Решить 30-40 разных прototipov из банка ФИПИ. Главное - научиться читать условие максимально внимательно и не спешить: решение всегда следует из буквального чтения задачи.",
  },
];

const faqItems = [
  {
    question: "Сколько заданий в базовом ЕГЭ по математике?",
    answer:
      "В базовом ЕГЭ по математике 21 задание. Все они находятся в одной части и требуют краткого ответа: целого числа или конечной десятичной дроби. Части 2 с развернутым решением в базовом уровне нет. Максимальный первичный балл - 21 (по 1 баллу за каждое задание).",
  },
  {
    question: "Сколько баллов нужно для оценки 4 и 5?",
    answer:
      "Для оценки 3 достаточно набрать 7-11 баллов, для оценки 4 нужно 12-16 баллов, для оценки 5 - 17-21 балл. Минимальный порог для получения аттестата - 7 правильных ответов. При 0-6 баллах выставляется оценка 2 и аттестат не выдается.",
  },
  {
    question: "Чем базовый ЕГЭ по математике отличается от профильного?",
    answer:
      "Базовый ЕГЭ дает оценку в аттестат (2-5). Профильный дает баллы для поступления в вуз (от 27 до 100). В базовом 21 задание в одной части, в профильном 19 заданий в двух частях, включая сложную вторую часть с развернутыми решениями. Базовый сдают гуманитарии, которым математика не нужна для поступления в профессию.",
  },
  {
    question: "С каких заданий начать подготовку к базовой математике ЕГЭ?",
    answer:
      "Начинать стоит с заданий 1-7: округление, единицы измерения, чтение графиков, формулы, вероятность. Это самые легкие задания с процентом выполнения 90-96%. Они дают 7 гарантированных баллов - достаточно для оценки 3. После уверенного освоения первых семи переходите к заданиям 8-17.",
  },
  {
    question: "Можно ли самостоятельно подготовиться к базовой математике ЕГЭ?",
    answer:
      "Задания 1-17 реально отработать самостоятельно по учебнику и тренировочным вариантам. Задания 18-21 сложнее: особенно 19 (свойства чисел) и 21 (задачи на смекалку) - там нет единого алгоритма. С такими заданиями эффективнее разбираться с репетитором, который знает типичные формулировки ФИПИ и правильный подход.",
  },
];

const itemListSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Задания базового ЕГЭ по математике",
  description:
    "Все 21 задание базового ЕГЭ по математике: темы, уровень сложности",
  numberOfItems: 21,
  itemListElement: tasks.map((t) => ({
    "@type": "ListItem",
    position: t.number,
    name: `Задание ${t.number}: ${t.topic}`,
    description: t.description,
  })),
};

export default function EgeZadaniyaBazaPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Главная", href: "/" },
          { name: "ЕГЭ база", href: "/ege/baza" },
          { name: "Задания базового ЕГЭ", href: "/ege/zadaniya-baza" },
        ]}
      />
      <FAQSchema items={faqItems} />
      <JsonLd data={itemListSchema} />
      <Header />
      <main id="main-content">

        {/* Hero */}
        <section className="bg-brand-dark text-white py-14 sm:py-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8" data-animate>
            {/* Breadcrumb */}
            <nav aria-label="Навигация по разделам" className="mb-6 text-sm text-white/50">
              <ol className="flex flex-wrap items-center gap-1">
                <li>
                  <Link href="/" className="hover:text-white/80 transition-colors">
                    Главная
                  </Link>
                </li>
                <li aria-hidden="true" className="text-white/30">/</li>
                <li>
                  <Link href="/ege/baza" className="hover:text-white/80 transition-colors">
                    ЕГЭ база
                  </Link>
                </li>
                <li aria-hidden="true" className="text-white/30">/</li>
                <li className="text-white/80">Все задания</li>
              </ol>
            </nav>

            <h1 className="font-heading font-bold text-3xl sm:text-4xl lg:text-5xl leading-tight mb-6 max-w-4xl">
              Разборы всех 21 задания базового ЕГЭ по математике
            </h1>
            <p className="text-white/80 text-lg leading-relaxed max-w-3xl mb-8">
              Здесь собраны все 21 задание базового ЕГЭ по математике: тема каждого
              номера, что именно проверяется, уровень сложности и стратегия
              подготовки по целевой оценке. Разборы готовит действующий эксперт ЕГЭ
              Артём Чернов, который сам сдавал профильную математику на 100 и 98
              баллов.
            </p>

            {/* Stats row */}
            <div className="flex flex-wrap gap-6 mb-10">
              {[
                { value: "21", label: "задание в экзамене" },
                { value: "21", label: "первичный балл максимум" },
                { value: "3 часа", label: "продолжительность" },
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
              href={getTelegramCTAUrl(telegramMessage)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Записаться на пробный урок по базовой математике - Telegram @${TELEGRAM_USERNAME}`}
              className="inline-flex items-center justify-center gap-2 font-body font-medium rounded-lg transition-colors px-7 py-3.5 text-base bg-brand-accent text-white hover:bg-brand-accent-dark focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-brand-dark"
            >
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.894 8.221-1.97 9.28c-.145.658-.537.818-1.084.508l-3-2.21-1.447 1.394c-.16.16-.295.295-.605.295l.213-3.053 5.56-5.023c.242-.213-.054-.333-.373-.12L7.16 13.67l-2.965-.924c-.645-.204-.657-.645.136-.953l11.57-4.461c.537-.194 1.006.131.993.889z" />
              </svg>
              Записаться на пробный урок
            </a>
          </div>
        </section>

        {/* Section 1: Exam structure */}
        <section className="py-14 sm:py-16 bg-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8" data-animate>
            <h2 className="font-heading font-bold text-2xl sm:text-3xl text-brand-dark mb-8">
              Параметры базового ЕГЭ по математике
            </h2>
            <div className="grid sm:grid-cols-2 gap-6 mb-10">
              <div className="rounded-2xl border border-brand-border p-6 bg-brand-surface">
                <h3 className="font-heading font-bold text-brand-dark text-lg mb-3">
                  Структура экзамена
                </h3>
                <ul className="space-y-2 text-sm text-brand-text-muted leading-relaxed">
                  <li className="flex gap-2">
                    <span className="text-brand-accent font-bold shrink-0">-</span>
                    <span>21 задание в одной части (части 2 нет)</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-brand-accent font-bold shrink-0">-</span>
                    <span>Каждое задание дает 1 первичный балл</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-brand-accent font-bold shrink-0">-</span>
                    <span>Ответ: целое число или конечная десятичная дробь</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-brand-accent font-bold shrink-0">-</span>
                    <span>Продолжительность: 3 часа (180 минут)</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-brand-accent font-bold shrink-0">-</span>
                    <span>Максимум: 21 первичный балл = оценка 5</span>
                  </li>
                </ul>
              </div>
              <div className="rounded-2xl border border-brand-border p-6 bg-brand-surface">
                <h3 className="font-heading font-bold text-brand-dark text-lg mb-3">
                  Шкала оценок
                </h3>
                <div className="space-y-2">
                  {[
                    { grade: "2", range: "0-6 баллов", note: "Аттестат не выдается", color: "text-red-600" },
                    { grade: "3", range: "7-11 баллов", note: "Минимум для аттестата", color: "text-orange-600" },
                    { grade: "4", range: "12-16 баллов", note: "Хорошая оценка", color: "text-blue-600" },
                    { grade: "5", range: "17-21 балл", note: "Отличная оценка", color: "text-green-600" },
                  ].map((row) => (
                    <div key={row.grade} className="flex items-center gap-3">
                      <span className={`font-heading font-bold text-xl w-6 shrink-0 ${row.color}`}>
                        {row.grade}
                      </span>
                      <span className="text-sm font-medium text-brand-dark w-28 shrink-0">
                        {row.range}
                      </span>
                      <span className="text-sm text-brand-text-muted">{row.note}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Comparison with profile */}
            <div className="rounded-2xl border border-brand-border overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-brand-primary text-white">
                    <th className="text-left px-4 py-3 font-heading font-bold">Параметр</th>
                    <th className="text-left px-4 py-3 font-heading font-bold">База</th>
                    <th className="text-left px-4 py-3 font-heading font-bold">Профиль</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { param: "Заданий", base: "21 (одна часть)", profil: "19 (две части)" },
                    { param: "Тип ответа", base: "Краткий ответ", profil: "Краткий + развернутый" },
                    { param: "Максимум", base: "21 первичный балл", profil: "32 первичных балла" },
                    { param: "Результат", base: "Оценка 2-5 в аттестат", profil: "Баллы 27-100 для вуза" },
                    { param: "Аудитория", base: "Гуманитарии", profil: "Технические специальности" },
                  ].map((row, i) => (
                    <tr
                      key={row.param}
                      className={`border-t border-brand-border ${i % 2 === 0 ? "bg-white" : "bg-brand-surface"}`}
                    >
                      <td className="px-4 py-3 font-medium text-brand-dark">{row.param}</td>
                      <td className="px-4 py-3 text-brand-text-muted">{row.base}</td>
                      <td className="px-4 py-3 text-brand-text-muted">{row.profil}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-brand-text-muted text-sm mt-4">
              Подготовка к профильной математике{" "}
              <Link
                href="/ege/profil"
                className="text-brand-primary hover:text-brand-primary-hover font-medium transition-colors"
              >
                описана на отдельной странице
              </Link>
              .
            </p>
          </div>
        </section>

        {/* Section 2: All 21 tasks grid */}
        <section className="py-14 sm:py-16 bg-brand-surface">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8" data-animate>
            <h2 className="font-heading font-bold text-2xl sm:text-3xl text-brand-dark mb-3">
              Все 21 задание базового ЕГЭ по темам
            </h2>
            <p className="text-brand-text-muted text-base leading-relaxed mb-4 max-w-3xl">
              Все задания равноценны: за каждое начисляется 1 балл. Цветовая
              маркировка отражает реальный процент выполнения по данным ФИПИ:
              зеленый - решают более 85% участников, красный - менее 45%.
            </p>
            <div className="flex flex-wrap gap-3 mb-8 text-xs">
              {[
                { label: "Легкие (1-5)", color: "bg-green-50 text-green-700 border-green-200" },
                { label: "Средние (6-17)", color: "bg-blue-50 text-blue-700 border-blue-200" },
                { label: "Сложные (18-21)", color: "bg-red-50 text-red-700 border-red-200" },
              ].map((item) => (
                <span
                  key={item.label}
                  className={`px-3 py-1.5 rounded-full border font-medium ${item.color}`}
                >
                  {item.label}
                </span>
              ))}
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {tasks.map((task) => (
                <div
                  key={task.number}
                  className="rounded-2xl border border-brand-border bg-white p-5 flex flex-col gap-3"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-3">
                      <span
                        className={`w-9 h-9 rounded-full font-heading font-bold text-sm flex items-center justify-center shrink-0 text-white ${
                          task.difficulty === "сложный"
                            ? "bg-red-500"
                            : task.difficulty === "легкий"
                            ? "bg-green-600"
                            : "bg-brand-primary"
                        }`}
                      >
                        {task.number}
                      </span>
                      <h3 className="font-heading font-bold text-brand-dark text-base leading-tight">
                        {task.topic}
                      </h3>
                    </div>
                    <span
                      className={`shrink-0 text-xs font-medium px-2 py-1 rounded-full border ${difficultyColors[task.difficulty]}`}
                    >
                      {task.difficulty}
                    </span>
                  </div>
                  <p className="text-brand-text-muted text-sm leading-relaxed flex-1">
                    {task.description}
                  </p>
                  <div className="pt-1 border-t border-brand-border flex items-center justify-between">
                    <span className="text-xs text-brand-text-muted">
                      Первичных баллов:
                    </span>
                    <span className="font-heading font-bold text-brand-primary text-sm">
                      1
                    </span>
                  </div>
                </div>
              ))}
            </div>
            <p className="text-brand-text-muted text-sm mt-6 max-w-2xl">
              Подробные разборы каждого задания с примерами и типичными ошибками
              готовятся. Разобрать нужные задания уже сейчас можно на{" "}
              <Link
                href="/probnyj-urok"
                className="text-brand-primary hover:text-brand-primary-hover font-medium transition-colors"
              >
                бесплатном пробном уроке
              </Link>
              .
            </p>
          </div>
        </section>

        {/* Section 3: Hardest tasks */}
        <section className="py-14 sm:py-16 bg-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8" data-animate>
            <h2 className="font-heading font-bold text-2xl sm:text-3xl text-brand-dark mb-3">
              Самые сложные задания базового ЕГЭ: 18-21
            </h2>
            <p className="text-brand-text-muted text-base leading-relaxed mb-8 max-w-3xl">
              Задания 18-21 набирает менее половины участников экзамена. Они
              отличаются от заданий 1-17: нет единого алгоритма, нужна логика и
              внимательность. Именно они разделяют оценки 3 и 4, 4 и 5.
            </p>
            <div className="grid sm:grid-cols-2 gap-6">
              {hardTasks.map((task) => (
                <div
                  key={task.number}
                  className="rounded-2xl border border-red-200 bg-red-50/30 p-6"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <span className="w-10 h-10 rounded-full bg-red-500 text-white font-heading font-bold text-sm flex items-center justify-center shrink-0">
                      {task.number}
                    </span>
                    <h3 className="font-heading font-bold text-brand-dark text-base">
                      Задание {task.number}: {task.topic}
                    </h3>
                  </div>
                  <p className="text-xs font-bold text-red-700 uppercase tracking-wide mb-1.5">
                    Почему трудно:
                  </p>
                  <p className="text-sm text-brand-text-muted leading-relaxed mb-3">
                    {task.why}
                  </p>
                  <p className="text-xs font-bold text-brand-primary uppercase tracking-wide mb-1.5">
                    Как готовиться:
                  </p>
                  <p className="text-sm text-brand-text-muted leading-relaxed">
                    {task.howToPrepare}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Section 4: Strategy by grade */}
        <section className="py-14 sm:py-16 bg-brand-surface">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8" data-animate>
            <h2 className="font-heading font-bold text-2xl sm:text-3xl text-brand-dark mb-3">
              Стратегия подготовки по целевой оценке
            </h2>
            <p className="text-brand-text-muted text-base leading-relaxed mb-8 max-w-3xl">
              Три сценария в зависимости от того, какая оценка нужна в аттестат.
              Начинать готовиться стоит с 10-го класса - так больше времени на
              проработку сложных заданий 18-21.
            </p>
            <div className="grid sm:grid-cols-3 gap-6">
              {gradeSections.map((item) => (
                <div
                  key={item.grade}
                  className={`rounded-2xl border p-6 ${item.colorBg} ${item.colorBorder}`}
                >
                  <p className={`font-heading text-2xl font-bold mb-0.5 ${item.colorText}`}>
                    {item.label}
                  </p>
                  <p className={`text-sm font-medium mb-1 ${item.colorText} opacity-80`}>
                    {item.subtitle}
                  </p>
                  <p className={`text-xs font-bold mb-4 ${item.colorText} opacity-70`}>
                    Минимум {item.minPoints} баллов
                  </p>
                  <p className="text-xs font-bold text-brand-dark mb-2 uppercase tracking-wide">
                    Приоритетные задания:
                  </p>
                  <p className="text-sm font-medium text-brand-dark mb-3">
                    {item.tasks}
                  </p>
                  <p className="text-sm text-brand-text-muted leading-relaxed">
                    {item.tip}
                  </p>
                </div>
              ))}
            </div>
            <p className="text-brand-text-muted text-sm mt-8 max-w-3xl leading-relaxed">
              Точный план - только после диагностики текущего уровня. На{" "}
              <Link
                href="/probnyj-urok"
                className="text-brand-primary hover:text-brand-primary-hover font-medium transition-colors"
              >
                пробном уроке
              </Link>{" "}
              Артём оценивает, какие задания уже решаются уверенно, а какие требуют
              работы. Подготовку начинают с 10-го или 11-го класса: результаты
              учеников за{" "}
              <Link
                href="/kejsy"
                className="text-brand-primary hover:text-brand-primary-hover font-medium transition-colors"
              >
                прошлый сезон
              </Link>{" "}
              подтверждают, что оба варианта дают результат.
            </p>
          </div>
        </section>

        {/* Section 5: Expert E-E-A-T */}
        <section className="py-14 sm:py-16 bg-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8" data-animate>
            <h2 className="font-heading font-bold text-2xl sm:text-3xl text-brand-dark mb-8">
              Как эксперт ЕГЭ подходит к подготовке по базовой математике
            </h2>
            <div className="flex flex-col sm:flex-row gap-8 items-start">
              <div className="shrink-0">
                <Image
                  src={siteConfig.images.portrait_smiling}
                  alt="Артём Чернов - репетитор по математике, готовит к базовому ЕГЭ"
                  width={260}
                  height={300}
                  priority
                  className="rounded-2xl object-cover w-full sm:w-[260px]"
                  sizes="(max-width: 640px) 100vw, 260px"
                />
              </div>
              <div className="max-w-2xl">
                <p className="font-heading text-xl font-bold text-brand-dark mb-0.5">
                  Артём Чернов
                </p>
                <p className="text-brand-text-muted text-sm mb-6">
                  Действующий эксперт ЕГЭ по математике. Репетиторствует с 2020 года.
                  Призёр Всероссийской олимпиады по математике (2020).
                </p>
                <ul className="space-y-5">
                  {[
                    {
                      title: "Базовая математика - не простая",
                      text: `Многие ученики недооценивают экзамен и начинают готовиться слишком поздно. За ${teachingYears} лет работы Артём видел, как задания 18-21 уводят оценку с 4 на 3 у тех, кто не готовился к ним целенаправленно.`,
                    },
                    {
                      title: "Знает, что реально встречается на экзамене",
                      text: "Как действующий эксперт ЕГЭ Артём видит, какие формулировки чаще всего попадаются в задании 21, какие ошибки типичны в задании 18, и какие сюжеты ФИПИ повторяет из года в год. Это ускоряет подготовку.",
                    },
                    {
                      title: "Ориентир - конкретная оценка",
                      text: "Подготовка строится под цель: оценка 3, 4 или 5. Если нужна только тройка - не тратим время на сложные задания 18-21. Если нужна пятерка - прорабатываем все 21 задание методично.",
                    },
                    {
                      title: "Онлайн-формат и мини-группы",
                      text: "Занятия проходят онлайн в мини-группах 3-5 человек. У каждого ученика свой холст на онлайн-доске. Записи занятий сохраняются для повторения перед экзаменом.",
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

        {/* Section 6: FAQ */}
        <section className="py-14 sm:py-16 bg-brand-surface" id="faq">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8" data-animate>
            <h2 className="font-heading font-bold text-2xl sm:text-3xl text-brand-dark text-center mb-10">
              Частые вопросы о заданиях базового ЕГЭ
            </h2>
            <FAQAccordion items={faqItems} bgWhite />
          </div>
        </section>

        {/* CTA Bottom */}
        <section className="py-16 sm:py-20 bg-brand-primary text-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="font-heading text-2xl sm:text-3xl font-bold mb-4">
              Разберём нужные задания на пробном уроке
            </h2>
            <p className="text-white/80 text-lg mb-8 max-w-xl mx-auto leading-relaxed">
              Выберите задания, которые не получаются, и Артём разберёт их подход
              на бесплатном первом занятии. Без обязательств. Можно сразу перейти
              к{" "}
              <Link
                href="/ege/baza"
                className="text-white/90 underline hover:text-white transition-colors"
              >
                странице подготовки к базовому ЕГЭ
              </Link>
              .
            </p>
            <a
              href={getTelegramCTAUrl(telegramMessage)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Записаться на пробный урок по базовой математике - Telegram @${TELEGRAM_USERNAME}`}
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
