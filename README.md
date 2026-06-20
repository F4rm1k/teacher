# Сайт репетитора по математике

Next.js 16 + Tailwind CSS v4 + shadcn/ui. Static export для Timeweb App Platform.

## Запуск

```bash
npm install
npm run dev       # http://localhost:3000
```

## Сборка

```bash
npm run build     # генерирует out/ — статичный билд
```

## Деплой

Загрузить содержимое папки `out/` на Timeweb Cloud App Platform (статичный фронтенд).

## Структура

```
app/            — Next.js App Router страницы
components/     — UI-компоненты
  seo/          — Schema.org разметка
  contact/      — CTA-компоненты
  ui/           — shadcn/ui компоненты
lib/            — хелперы (site.ts — чтение конфига)
config/         — site.config.json (главный конфиг клиента)
data/           — client.json, services.json, faq.json, reviews.json, cases.json
docs/           — документация проекта
public/         — статичные файлы
```

## Смена клиента

Инструкция: `docs/client-swap.md`
