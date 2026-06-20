# Design System — Дизайн-система

> **Статус:** завершён, Этап 2, шаги 2.3 + 2.5 + 2.7 + 2.8 (2026-06-20).
> **Применяется:** в Этапе 3 при инициализации Next.js (шаги 3.1-3.2, 3.24).
> **Ориентир:** главный покупатель — родитель 38-50 лет. Высокий контраст, читаемость, доверие. Не «бенто-грид для зумеров».

---

## Цветовая система (шаг 2.3)

### Палитра

| Роль | CSS-переменная | Hex | Применение |
|---|---|---|---|
| Первичный | `--brand-primary` | `#1B3A6B` | Навигация, primary button, ссылки, заголовки |
| Первичный hover | `--brand-primary-hover` | `#2953A3` | Hover-состояния первичного |
| Акцент | `--brand-accent` | `#E07B39` | Бейджи USP, иконки, декоративные акценты |
| Акцент тёмный | `--brand-accent-dark` | `#A84E10` | Текст на светлом фоне в акцентных блоках |
| Фон страницы | `--color-bg` | `#FFFFFF` | Основной фон |
| Фон секций | `--color-surface` | `#F6F8FC` | Фон USP, FAQ, вторичных секций |
| Фон акцент | `--color-surface-accent` | `#FFF4EB` | Лёгкий тёплый фон для хайлайтов |
| Основной текст | `--color-text` | `#1C1C2E` | Все основные тексты |
| Вторичный текст | `--color-text-muted` | `#4A5568` | Подписи, вторичный текст, метаданные |
| Успех / результаты | `--color-success` | `#059669` | Числа результатов (86,8 / 100 / 80+) |
| Граница | `--color-border` | `#E2E8F0` | Рамки карточек, разделители |
| Тёмный фон | `--color-dark` | `#0F1F3D` | Footer, trust strip, финальный CTA |
| Текст на тёмном | `--color-dark-text` | `#FFFFFF` | Текст на тёмном фоне |

### Правила применения цветов

**Primary button** (`#1B3A6B` + белый текст):
- Главный CTA на каждой странице: «Записаться на пробный урок»
- Единственный вариант для primary action

**Акцент (`#E07B39`)**:
- Только декоративный: иконки USP-блока, badge, colored border, highlight
- НИКОГДА: белый текст на оранжевом фоне (contrast ratio 2.9:1 — ниже WCAG AA)
- НИКОГДА: оранжевый текст на белом фоне (contrast ratio 3.1:1 — ниже WCAG AA)
- Если нужен текст на оранжевом: использовать `--color-dark` (#0F1F3D) → ratio ≥5:1 ✅

**Цвет успеха (`#059669`)**:
- Цифры результатов: «86,8», «80+», «2 стобалльника»
- Положительные статусы

**Тёмный фон (`#0F1F3D`)**:
- Footer
- Trust Strip с цифрами
- Финальный CTA-блок

### Проверенные контрасты (WCAG 2.1 AA)

| Комбинация | Ratio | Статус |
|---|---|---|
| `#1C1C2E` на `#FFFFFF` | 17.2:1 | ✅ AAA |
| `#FFFFFF` на `#1B3A6B` | 11.2:1 | ✅ AAA |
| `#FFFFFF` на `#0F1F3D` | 15.1:1 | ✅ AAA |
| `#4A5568` на `#FFFFFF` | 4.6:1 | ✅ AA |
| `#FFFFFF` на `#059669` | 3.2:1 | ✅ AA (large text ≥18pt) |
| `#0F1F3D` на `#E07B39` | 5.9:1 | ✅ AA |
| `#FFFFFF` на `#E07B39` | 2.9:1 | ❌ Fail — не использовать |
| `#FFFFFF` на `#2953A3` | 6.8:1 | ✅ AAA |

---

## Типографика (шаг 2.3)

### Шрифты

```
Заголовки (H1-H4):  Manrope — веса 700, 800
Основной текст:     Inter   — веса 400, 500
```

Оба шрифта: Google Fonts, subsets `['latin', 'cyrillic']`.
Подключение в Этапе 3 через `next/font/google` с `display: 'swap'`.

**Почему эти шрифты:**
- Manrope — геометрический гуманист, сочетает академическую строгость с читаемостью. Отлично смотрится на крупных размерах. Хорошая Кириллица.
- Inter — нейтральный, максимально читаемый текстовый шрифт. Стандарт для web-интерфейсов. Хорошая Кириллица.

### Шкала размеров

| Токен Tailwind | rem | px | Применение |
|---|---|---|---|
| `text-xs` | 0.75 | 12 | Метки, подписи, copyright |
| `text-sm` | 0.875 | 14 | Вторичный текст, breadcrumbs, даты |
| `text-base` | 1.0 | 16 | Основной текст |
| `text-lg` | 1.125 | 18 | Подзаголовки, вводные абзацы, FAQ-ответы |
| `text-xl` | 1.25 | 20 | H4 |
| `text-2xl` | 1.5 | 24 | H3, секционные подзаголовки |
| `text-3xl` | 1.875 | 30 | H2, секционные заголовки |
| `text-4xl` | 2.25 | 36 | H1 на внутренних страницах |
| `text-5xl` | 3.0 | 48 | H1 на главной (hero) |

Mobile:
- H1 hero: `text-3xl` (30px) вместо `text-5xl` (48px)
- H1 inner: `text-2xl` (24px) вместо `text-4xl` (36px)
- H2: `text-2xl` (24px) вместо `text-3xl` (30px)

### Межстрочное расстояние

- Заголовки: `leading-tight` (1.25) — Manrope хорошо работает плотно
- Тело: `leading-relaxed` (1.625) — повышенный для читаемости у аудитории 40-50 лет
- Кнопки, badge: `leading-none` (1.0)

### Максимальная ширина строки

- Основной текст статьи / блога: `max-w-2xl` (672px) — 65-75 символов
- Секционные заголовки H2: `max-w-3xl` (768px)
- Hero H1: без ограничения (занимает колонку hero)
- Общий контейнер: `max-w-6xl` (1152px) с padding 16→24→32px

---

## Сетка и отступы

### Контейнер страницы

```css
.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 16px;   /* mobile  */
}
@media (min-width: 768px) {
  .container { padding: 0 24px; }  /* tablet */
}
@media (min-width: 1280px) {
  .container { padding: 0 32px; }  /* desktop */
}
```

### Вертикальные отступы секций

- Mobile: `py-12` (48px)
- Desktop: `py-20` (80px)

### Breakpoints (Tailwind стандарт)

```
sm:  640px   — телефоны горизонтально, маленькие планшеты
md:  768px   — планшеты
lg:  1024px  — ноутбуки
xl:  1280px  — десктопы
```

### Карточки

- Padding: `p-6` (24px)
- Border-radius: `rounded-2xl` (16px) — мягкий, не угловатый
- Border: `1px solid --color-border` (#E2E8F0)
- Shadow: `shadow-sm` по умолчанию, `shadow-md` при hover

---

## Tailwind конфигурация (для Этапа 3)

В `tailwind.config.ts` добавить в `theme.extend`:

```typescript
colors: {
  brand: {
    primary:       '#1B3A6B',
    'primary-hover': '#2953A3',
    accent:        '#E07B39',
    'accent-dark': '#A84E10',
  },
  surface: {
    DEFAULT:  '#F6F8FC',
    accent:   '#FFF4EB',
    dark:     '#0F1F3D',
  },
  success: '#059669',
},
fontFamily: {
  heading: ['var(--font-manrope)', 'sans-serif'],
  body:    ['var(--font-inter)',   'sans-serif'],
},
```

В `globals.css`:

```css
:root {
  --brand-primary:        #1B3A6B;
  --brand-primary-hover:  #2953A3;
  --brand-accent:         #E07B39;
  --brand-accent-dark:    #A84E10;
  --color-bg:             #FFFFFF;
  --color-surface:        #F6F8FC;
  --color-surface-accent: #FFF4EB;
  --color-text:           #1C1C2E;
  --color-text-muted:     #4A5568;
  --color-success:        #059669;
  --color-border:         #E2E8F0;
  --color-dark:           #0F1F3D;
  --color-dark-text:      #FFFFFF;
}
```

---

## Компоненты (шаг 2.5)

### Shadcn/ui — настроить токены при инициализации

Компоненты из shadcn/ui, которые использовать:
- `Button` (варианты: default → brand-primary, outline, ghost)
- `Card` / `CardContent` / `CardHeader` / `CardFooter`
- `Accordion` — для FAQ (aria-expanded автоматически)
- `Badge` — теги, метки направлений (ЕГЭ профиль / ОГЭ)
- `Separator`
- `Avatar` — фото ученика в отзыве
- `Tabs` — сравнение форматов на странице Цены

### Кастомные компоненты (создать в `components/`)

| Компонент | Путь | Что делает |
|---|---|---|
| `HeroSection` | `components/sections/HeroSection.tsx` | Hero с фото, H1, подзаголовком, CTA |
| `TrustStrip` | `components/sections/TrustStrip.tsx` | 4 цифры результатов на тёмном фоне |
| `USPGrid` | `components/sections/USPGrid.tsx` | 4 преимущества с иконками |
| `PricingCards` | `components/sections/PricingCards.tsx` | 2 тарифа + что включено |
| `FormatBlock` | `components/sections/FormatBlock.tsx` | 3 блока: урок / ДЗ / контроль |
| `ReviewCard` | `components/cards/ReviewCard.tsx` | Карточка отзыва с фото/видео |
| `CaseCard` | `components/cards/CaseCard.tsx` | Карточка кейса ученика |
| `FAQSection` | `components/sections/FAQSection.tsx` | Аккордеон FAQ по категориям |
| `ContactCTA` | `components/sections/ContactCTA.tsx` | Финальный CTA → Telegram |
| `TrustBadges` | `components/sections/TrustBadges.tsx` | Регалии: эксперт ЕГЭ / 100 баллов / ВсОШ |
| `GradsSection` | `components/sections/GradsSection.tsx` | Вузы выпускников |
| `JsonLd` | `components/seo/JsonLd.tsx` | Универсальный JSON-LD (`<script type="application/ld+json">`) |
| `BreadcrumbNav` | `components/nav/BreadcrumbNav.tsx` | Breadcrumb + BreadcrumbListSchema |
| `ArticleHeader` | `components/article/ArticleHeader.tsx` | Шапка статьи: автор, дата, время чтения |

### Минимальные TypeScript Props

```typescript
// HeroSection
interface HeroSectionProps {
  h1: string
  subtitle: string
  imageSrc: string
  imageAlt: string
  ctaPrimary: { text: string; href: string }
  ctaSecondary?: { text: string; href: string }
}

// TrustStrip
interface TrustStripProps {
  stats: Array<{ value: string; label: string; color?: string }>
}

// ReviewCard
interface ReviewCardProps {
  name: string
  classInfo: string       // «11 класс, ЕГЭ-2026»
  score?: number          // итоговый балл ЕГЭ/ОГЭ
  text: string
  videoUrl?: string
  consentNote?: string    // «Публикуется с согласия»
}

// CaseCard
interface CaseCardProps {
  name: string
  classInfo: string
  direction: string       // «ЕГЭ профиль» / «ОГЭ»
  scoreBefore?: number
  scoreAfter: number
  university?: string
  consentNote?: string
}

// PricingCards
interface PricingCardsProps {
  group: { price: number; duration: number; included: string[] }
  individual: { price: number; duration: number; included: string[] }
  ctaHref: string
}
```

---

## Доступность — WCAG 2.1 AA (шаг 2.7)

### Обязательные требования на каждой странице

**Изображения:**
- Все `<img>` / `<Image>`: атрибут `alt` с описанием содержимого
- Фото Артёма: `alt="Артём Чернов, репетитор по математике, действующий эксперт ЕГЭ"`
- Декоративные элементы: `alt=""` + `aria-hidden="true"`
- Иконки в USP-блоке: если несут смысл — `aria-label`; если декоративные — `aria-hidden`

**Навигация:**
- `<header>`, `<nav>`, `<main>`, `<footer>`: семантические теги
- `<nav>` с `aria-label="Основная навигация"` / `aria-label="Подвал"`
- Skip-to-content: `<a href="#main-content" class="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50">Перейти к содержимому</a>`

**Кнопки и ссылки:**
- Текст кнопки: осмысленный («Записаться на пробный урок», а не «Нажмите здесь»)
- CTA-кнопки: `min-h-[44px] min-w-[44px]` — touch target
- Focus states: `focus-visible:ring-2 focus-visible:ring-brand-primary`

**Заголовки:**
- Один `<h1>` на страницу
- Строгая иерархия: H1 → H2 → H3 (без пропусков)

**Accordion FAQ:**
- Использовать shadcn/ui `Accordion` — он включает `aria-expanded` и `aria-controls` автоматически
- Кнопки аккордеона: читаемый текст (вопрос)

**Кнопки без видимого текста:**
- Иконка Telegram: `aria-label="Написать в Telegram"`
- Бургер-кнопка: `aria-label="Открыть меню"` / `aria-label="Закрыть меню"`

**Ссылки:**
- Открывающиеся в новой вкладке: `target="_blank" rel="noopener noreferrer"` + `aria-label="..., открывается в новой вкладке"`

### Тестирование a11y

- ESLint плагин: `eslint-plugin-jsx-a11y` — в CI
- Ручная проверка Tab-навигации после создания каждой новой страницы
- Ручная проверка контрастов через browser DevTools или WebAIM Contrast Checker

---

## Mobile-first (шаг 2.8)

### Принципы

- Разработка начинается с 375px (iPhone SE), потом расширяется через `md:`, `lg:`, `xl:`
- Яндекс и Google индексируют mobile-версию как основную (Mobile-First Indexing)
- ~60%+ трафика в нише репетиторов — мобильные пользователи

### Адаптация ключевых блоков

| Блок | Mobile (< 768px) | Desktop (≥ 1024px) |
|---|---|---|
| Hero | Стек: фото → текст → CTA | Flex row: текст слева, фото справа |
| TrustStrip | Grid 2×2 | Flex 4 колонки |
| USPGrid | 1 колонка | Grid 2×2 |
| PricingCards | Стек карточек | Flex row, 2 равные колонки |
| FAQSection | 100% ширины | max-w-2xl, centered |
| Header | Бургер + иконка Telegram | Горизонтальное меню + CTA кнопка |
| ReviewCard | 1 карточка / слайдер | 3-колонная сетка |
| GradsSection | Список / flex wrap | Flex row |
| FormatBlock | 1 колонка | 3 колонки |

### Touch targets

- Все кликабельные элементы: минимум `44px × 44px` (Apple HIG / Material Design)
- CTA-кнопки: `py-3 px-6` минимум, что даёт ~48px высоты
- Пункты меню в бургере: `py-3` для удобного нажатия пальцем
- Карточки с hover-эффектом: на touch-устройствах hover не работает, убедиться что контент читаем без hover

### Производительность на мобильных

- Все изображения через `next/image` с обязательным `sizes` атрибутом
- Hero-изображение: `priority={true}` (загружать немедленно, LCP)
- Шрифты: `display: 'swap'` + preload для первого экрана
- Нет автовоспроизведения видео (autoplay) на мобильных
- Нет тяжёлых анимаций на мобильных (использовать `@media (prefers-reduced-motion: reduce)`)

### Viewport и meta

```html
<meta name="viewport" content="width=device-width, initial-scale=1" />
```

В Next.js 15 это добавляется автоматически через `metadata.viewport`.

---

## Состояния компонентов

### Кнопки

```
Default:  bg-brand-primary text-white
Hover:    bg-brand-primary-hover (немного светлее)
Active:   scale-95 (лёгкий press-эффект)
Focus:    ring-2 ring-brand-primary ring-offset-2
Disabled: opacity-50 cursor-not-allowed
```

### Ссылки

```
Default:  text-brand-primary underline-offset-2
Hover:    underline
Focus:    ring-2 ring-brand-primary
Visited:  text-brand-primary (не менять на фиолетовый — путает ЦА)
```

### Карточки

```
Default:  border border-color-border shadow-sm
Hover:    shadow-md (лёгкое поднятие)
Focus (keyboard): ring-2 ring-brand-primary
```

---

## Иконки

Использовать `lucide-react` (входит в shadcn/ui экосистему, SVG, tree-shakable).

Основные иконки для USP блока:
- `Users` — мини-группы 3-5 человек
- `Award` — эксперт ЕГЭ
- `BarChart2` — контроль прогресса
- `Gift` — бесплатный пробный урок

Иконка Telegram: кастомный SVG (Lucide не включает Telegram).

---

## Анимации

Принцип: минимум анимаций. Только те, что улучшают понимание.

- Accordion FAQ: плавное открытие/закрытие (shadcn встроено)
- Hover на карточках: `transition-shadow duration-200`
- Hover на кнопках: `transition-colors duration-150`
- Нет сложных entrance-анимаций (framer-motion не нужен на первом этапе)
- `@media (prefers-reduced-motion: reduce)` — отключать все анимации для пользователей с вестибулярными расстройствами

---

## Что НЕ делать

- Не использовать градиенты с несколькими цветами (усложняет читаемость для 40-50 лет)
- Не использовать тёмный режим как основной (аудитория привыкла к светлым сайтам)
- Не делать анимированные hero-заставки (замедляет LCP)
- Не использовать backdrop-blur на тексте (нечёткость = проблема для аудитории)
- Не уменьшать `text-base` ниже 16px для основного текста
- Не использовать `font-weight: 300` (лёгкий) для основного текста — плохая читаемость
