import { getTelegramCTAUrl, TELEGRAM_USERNAME } from "@/lib/site";

interface ContactCTAProps {
  label?: string;
  message?: string;
  variant?: "primary" | "outline";
  size?: "md" | "lg";
  className?: string;
}

export default function ContactCTA({
  label = "Записаться на пробный урок",
  message,
  variant = "primary",
  size = "md",
  className = "",
}: ContactCTAProps) {
  const href = getTelegramCTAUrl(message);

  const base =
    "inline-flex items-center justify-center gap-2 font-body font-medium rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-brand-primary focus:ring-offset-2";

  const sizeClasses =
    size === "lg" ? "px-8 py-4 text-lg" : "px-6 py-3 text-base";

  const variantClasses =
    variant === "primary"
      ? "bg-brand-primary text-white hover:bg-brand-primary-hover"
      : "border border-brand-border text-brand-text hover:bg-brand-surface";

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${label} — Telegram @${TELEGRAM_USERNAME}`}
      className={`${base} ${sizeClasses} ${variantClasses} ${className}`}
    >
      <svg
        aria-hidden="true"
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="currentColor"
      >
        <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.894 8.221-1.97 9.28c-.145.658-.537.818-1.084.508l-3-2.21-1.447 1.394c-.16.16-.295.295-.605.295l.213-3.053 5.56-5.023c.242-.213-.054-.333-.373-.12L7.16 13.67l-2.965-.924c-.645-.204-.657-.645.136-.953l11.57-4.461c.537-.194 1.006.131.993.889z" />
      </svg>
      {label}
    </a>
  );
}
