import Link from "next/link";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { whatsappLink } from "@/lib/constants";

interface FooterSectionProps {
  lang: Locale;
  dict: Dictionary;
}

export function FooterSection({ lang, dict }: FooterSectionProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[var(--color-border)]">
      <div className="max-w-6xl mx-auto px-[var(--gutter)] py-14 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-16">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="text-[var(--text-lg)] font-bold text-[var(--color-gold)] font-[var(--font-display)] tracking-tight">
                Mallorca
              </span>
              <span className="text-[var(--text-xs)] text-[var(--color-text-muted)] font-medium tracking-[0.15em] uppercase">
                as Local
              </span>
            </div>
            <p className="text-[var(--text-sm)] text-[var(--color-text-secondary)] leading-relaxed mb-5 max-w-xs">
              {dict.footer.tagline}
            </p>
            <a
              href={whatsappLink("Hi! I'd like to know more about Mallorca as Local.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 bg-[var(--glass-bg)] border border-[var(--glass-border)] rounded-[var(--radius-full)] text-[var(--text-xs)] text-[var(--color-gold)] no-underline transition-all duration-300 hover:bg-[var(--glass-bg-hover)] hover:border-[var(--color-border-hover)]"
            >
              <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor">
                <path d="M8 0C3.58 0 0 3.58 0 8c0 1.42.37 2.75 1.02 3.9L0 16l4.2-1.1A7.96 7.96 0 008 16c4.42 0 8-3.58 8-8s-3.58-8-8-8zm4.17 11.28c-.18.5-1.05.96-1.46 1.02-.38.06-.86.08-1.39-.09a12.7 12.7 0 01-1.26-.47c-2.22-.96-3.67-3.2-3.78-3.35-.1-.15-.86-1.15-.86-2.19s.54-1.55.74-1.77c.19-.21.42-.26.56-.26h.4c.13 0 .3-.05.47.36.18.42.6 1.47.65 1.57.06.11.1.23.02.37-.08.14-.12.22-.23.34l-.34.4c-.12.11-.24.24-.1.47.14.23.6 1 1.3 1.61.9.8 1.65 1.04 1.88 1.16.23.12.37.1.5-.06.14-.16.6-.7.76-.94.16-.24.32-.2.54-.12.22.08 1.4.66 1.64.78.24.12.4.18.46.28.06.1.06.58-.12 1.09z" />
              </svg>
              {dict.footer.contact}
            </a>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-[var(--text-xs)] font-semibold text-[var(--color-text-primary)] mb-5 uppercase tracking-[0.15em]">
              {dict.nav.explore}
            </h4>
            <nav className="flex flex-col">
              <Link href={`/${lang}/explore`} className="py-2 text-[var(--text-sm)] text-[var(--color-text-secondary)] no-underline hover:text-[var(--color-text-primary)] transition-colors duration-300">
                {dict.nav.explore}
              </Link>
              <Link href={`/${lang}/this-week`} className="py-2 text-[var(--text-sm)] text-[var(--color-text-secondary)] no-underline hover:text-[var(--color-text-primary)] transition-colors duration-300">
                {dict.nav.thisWeek}
              </Link>
              <Link href={`/${lang}/my-plan`} className="py-2 text-[var(--text-sm)] text-[var(--color-text-secondary)] no-underline hover:text-[var(--color-text-primary)] transition-colors duration-300">
                {dict.nav.myPlan}
              </Link>
              <Link href={`/${lang}/gallery`} className="py-2 text-[var(--text-sm)] text-[var(--color-text-secondary)] no-underline hover:text-[var(--color-text-primary)] transition-colors duration-300">
                Gallery
              </Link>
            </nav>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-[var(--text-xs)] font-semibold text-[var(--color-text-primary)] mb-5 uppercase tracking-[0.15em]">
              {dict.footer.legal}
            </h4>
            <nav className="flex flex-col">
              <Link href={`/${lang}/legal/terms`} className="py-2 text-[var(--text-sm)] text-[var(--color-text-secondary)] no-underline hover:text-[var(--color-text-primary)] transition-colors duration-300">
                {dict.footer.terms}
              </Link>
              <Link href={`/${lang}/legal/privacy`} className="py-2 text-[var(--text-sm)] text-[var(--color-text-secondary)] no-underline hover:text-[var(--color-text-primary)] transition-colors duration-300">
                {dict.footer.privacy}
              </Link>
              <Link href={`/${lang}/legal/cookies`} className="py-2 text-[var(--text-sm)] text-[var(--color-text-secondary)] no-underline hover:text-[var(--color-text-primary)] transition-colors duration-300">
                {dict.footer.cookies}
              </Link>
              <Link href={`/${lang}/legal/booking`} className="py-2 text-[var(--text-sm)] text-[var(--color-text-secondary)] no-underline hover:text-[var(--color-text-primary)] transition-colors duration-300">
                {dict.footer.booking}
              </Link>
            </nav>
          </div>
        </div>

        {/* Disclaimer & Copyright */}
        <div className="mt-14 pt-8 border-t border-[var(--color-border)]">
          <p className="text-[var(--text-xs)] text-[var(--color-text-muted)] mb-3 leading-relaxed max-w-3xl">
            {dict.footer.disclaimer}
          </p>
          <p className="text-[var(--text-xs)] text-[var(--color-text-muted)]">
            {dict.footer.copyright.replace("{year}", String(year))}
          </p>
        </div>
      </div>

      {/* Bottom safe area for mobile nav */}
      <div className="h-[var(--bottom-nav-height)] md:hidden" />
    </footer>
  );
}
