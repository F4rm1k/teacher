import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Страница не найдена",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <main
      id="main-content"
      className="flex-1 flex flex-col items-center justify-center px-4 py-24 text-center"
    >
      <p className="text-6xl font-heading font-bold text-brand-primary mb-4">
        404
      </p>
      <h1 className="text-2xl font-heading font-bold text-brand-text mb-3">
        Страница не найдена
      </h1>
      <p className="text-brand-text-muted mb-8 max-w-sm">
        Возможно, адрес изменился или страница была удалена.
      </p>
      <nav
        aria-label="Полезные ссылки"
        className="flex flex-col sm:flex-row gap-3"
      >
        <Link
          href="/"
          className="px-6 py-3 bg-brand-primary text-white font-body font-medium rounded-lg hover:bg-brand-primary-hover transition-colors focus:outline-none focus:ring-2 focus:ring-brand-primary focus:ring-offset-2"
        >
          На главную
        </Link>
        <Link
          href="/ege/profil"
          className="px-6 py-3 border border-brand-border text-brand-text font-body font-medium rounded-lg hover:bg-brand-surface transition-colors focus:outline-none focus:ring-2 focus:ring-brand-primary focus:ring-offset-2"
        >
          Подготовка к ЕГЭ
        </Link>
        <Link
          href="/probnyj-urok"
          className="px-6 py-3 border border-brand-border text-brand-text font-body font-medium rounded-lg hover:bg-brand-surface transition-colors focus:outline-none focus:ring-2 focus:ring-brand-primary focus:ring-offset-2"
        >
          Пробный урок
        </Link>
      </nav>
    </main>
  );
}
