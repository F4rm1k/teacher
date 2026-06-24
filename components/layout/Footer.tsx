import Link from "next/link";
import { TELEGRAM_URL, TELEGRAM_USERNAME, AVITO_URL } from "@/lib/site";

const footerLinks = [
  { href: "/", label: "Главная" },
  { href: "/ege/profil", label: "ЕГЭ профиль" },
  { href: "/ege/baza", label: "ЕГЭ база" },
  { href: "/o-repetitore", label: "Об Артёме" },
  { href: "/tseny", label: "Цены" },
  { href: "/otzyvy", label: "Отзывы" },
  { href: "/kejsy", label: "Кейсы" },
  { href: "/voprosy", label: "Вопросы" },
  { href: "/kontakty", label: "Контакты" },
  { href: "/blog", label: "Блог" },
];

export default function Footer() {
  return (
    <footer className="bg-brand-dark text-white mt-auto py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <p className="font-heading font-bold text-xl mb-1">Артём Чернов</p>
            <p className="text-white/60 text-sm">Репетитор по математике онлайн</p>
            <p className="text-white/60 text-sm mt-1">Самозанятый. Занятия только онлайн.</p>
          </div>
          <div>
            <p className="font-body font-medium text-sm mb-3 text-white/80">Связаться</p>
            <a
              href={TELEGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-brand-accent hover:text-brand-accent-dark transition-colors text-sm block"
            >
              Telegram @{TELEGRAM_USERNAME}
            </a>
            {AVITO_URL && (
              <a
                href={AVITO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/60 hover:text-white/80 transition-colors text-sm mt-2 block"
              >
                Профиль на Авито
              </a>
            )}
          </div>
          <nav aria-label="Навигация в подвале">
            <p className="font-body font-medium text-sm mb-3 text-white/80">Разделы сайта</p>
            <ul className="space-y-1.5">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/60 hover:text-white transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="border-t border-white/10 pt-6 text-center">
          <p className="text-white/40 text-xs">
            &copy; 2024-2026 Артём Чернов. Репетитор по математике онлайн.
          </p>
        </div>
      </div>
    </footer>
  );
}
