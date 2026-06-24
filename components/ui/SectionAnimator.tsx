"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";

export default function SectionAnimator() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      document.querySelectorAll<HTMLElement>("[data-animate]").forEach((el) => {
        el.style.transition = "none";
        el.style.opacity = "1";
        el.style.transform = "none";
      });
      return;
    }

    const vh = window.innerHeight;
    let stagger = 0;

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target as HTMLElement;
            el.style.opacity = "1";
            el.style.transform = "none";
            obs.unobserve(el);
          }
        });
      },
      { threshold: 0.08 }
    );

    document.querySelectorAll<HTMLElement>("[data-animate]").forEach((el) => {
      if (el.getBoundingClientRect().top < vh) {
        // Above-fold: animate in on page load with stagger
        const delay = stagger * 0.1;
        stagger++;
        requestAnimationFrame(() => {
          el.style.transitionDelay = `${delay}s`;
          el.style.opacity = "1";
          el.style.transform = "none";
        });
      } else {
        // Below-fold: reveal on scroll
        observer.observe(el);
      }
    });

    return () => observer.disconnect();
  }, [pathname]); // Re-runs on every client-side navigation

  return null;
}
