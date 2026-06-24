import Link from "next/link";
import ContactCTA from "@/components/contact/ContactCTA";

const navLinks = [
  { href: "/o-repetitore", label: "Об Артёме" },
  { href: "/ege/profil", label: "ЕГЭ профиль" },
  { href: "/tseny", label: "Цены" },
  { href: "/otzyvy", label: "Отзывы" },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-brand-border">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        <Link
          href="/"
          aria-label="Главная страница - Артём Чернов, репетитор по математике"
          className="font-heading font-bold text-xl text-brand-primary hover:text-brand-primary-hover transition-colors shrink-0"
        >
          Артём Чернов
        </Link>
        <nav className="hidden md:flex items-center gap-6" aria-label="Основная навигация">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm text-brand-text-muted hover:text-brand-primary transition-colors font-body"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <ContactCTA
          label="Пробный урок"
          message="Здравствуйте! Хочу записаться на пробный урок по математике."
          size="md"
        />
      </div>
    </header>
  );
}
