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
    <footer className="border-t border-[var(--color-border)] bg-[var(--color-surface)]">
      <div className="max-w-7xl mx-auto px-[var(--gutter)] py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="text-[var(--text-xl)] font-bold text-[var(--color-gold)] font-[var(--font-display)]">
                Mallorca
              </span>
              <span className="text-[var(--text-sm)] text-[var(--color-text-secondary)] font-light tracking-wider uppercase">
                as Local
              </span>
            </div>
            <p className="text-[var(--text-sm)] text-[var(--color-text-secondary)] leading-relaxed mb-4 max-w-xs">
              {dict.footer.tagline}
            </p>
            <a
              href={whatsappLink("Hi! I'd like to know more about Mallorca as Local.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-[var(--text-sm)] text-[var(--color-gold)] no-underline hover:underline"
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                <path d="M8 0C3.58 0 0 3.58 0 8c0 1.42.37 2.75 1.02 3.9L0 16l4.2-1.1A7.96 7.96 0 008 16c4.42 0 8-3.58 8-8s-3.58-8-8-8zm4.17 11.28c-.18.5-1.05.96-1.46 1.02-.38.06-.86.08-1.39-.09a12.7 12.7 0 01-1.26-.47c-2.22-.96-3.67-3.2-3.78-3.35-.1-.15-.86-1.15-.86-2.19s.54-1.55.74-1.77c.19-.21.42-.26.56-.26h.4c.13 0 .3-.05.47.36.18.42.6 1.47.65 1.57.06.11.1.23.02.37-.08.14-.12.22-.23.34l-.34.4c-.12.11-.24.24-.1.47.14.23.6 1 1.3 1.61.9.8 1.65 1.04 1.88 1.16.23.12.37.1.5-.06.14-.16.6-.7.76-.94.16-.24.32-.2.54-.12.22.08 1.4.66 1.64.78.24.12.4.18.46.28.06.1.06.58-.12 1.09z" />
              </svg>
              {dict.footer.contact}
            </a>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-[var(--text-sm)] font-semibold text-[var(--color-text-primary)] mb-4 uppercase tracking-wider">
              {dict.nav.explore}
            </h4>
            <nav className="flex flex-col gap-2.5">
              <Link href={`/${lang}/explore`} className="text-[var(--text-sm)] text-[var(--color-text-secondary)] no-underline hover:text-[var(--color-gold)] transition-colors">
                {dict.nav.explore}
              </Link>
              <Link href={`/${lang}/this-week`} className="text-[var(--text-sm)] text-[var(--color-text-secondary)] no-underline hover:text-[var(--color-gold)] transition-colors">
                {dict.nav.thisWeek}
              </Link>
              <Link href={`/${lang}/my-plan`} className="text-[var(--text-sm)] text-[var(--color-text-secondary)] no-underline hover:text-[var(--color-gold)] transition-colors">
                {dict.nav.myPlan}
              </Link>
              <Link href={`/${lang}/gallery`} className="text-[var(--text-sm)] text-[var(--color-text-secondary)] no-underline hover:text-[var(--color-gold)] transition-colors">
                Gallery
              </Link>
            </nav>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-[var(--text-sm)] font-semibold text-[var(--color-text-primary)] mb-4 uppercase tracking-wider">
              {dict.footer.legal}
            </h4>
            <nav className="flex flex-col gap-2.5">
              <Link href={`/${lang}/legal/terms`} className="text-[var(--text-sm)] text-[var(--color-text-secondary)] no-underline hover:text-[var(--color-gold)] transition-colors">
                {dict.footer.terms}
              </Link>
              <Link href={`/${lang}/legal/privacy`} className="text-[var(--text-sm)] text-[var(--color-text-secondary)] no-underline hover:text-[var(--color-gold)] transition-colors">
                {dict.footer.privacy}
              </Link>
              <Link href={`/${lang}/legal/cookies`} className="text-[var(--text-sm)] text-[var(--color-text-secondary)] no-underline hover:text-[var(--color-gold)] transition-colors">
                {dict.footer.cookies}
              </Link>
              <Link href={`/${lang}/legal/booking`} className="text-[var(--text-sm)] text-[var(--color-text-secondary)] no-underline hover:text-[var(--color-gold)] transition-colors">
                {dict.footer.booking}
              </Link>
            </nav>
          </div>
        </div>

        {/* Disclaimer & Copyright */}
        <div className="mt-12 pt-8 border-t border-[var(--color-border)]">
          <p className="text-[var(--text-xs)] text-[var(--color-text-muted)] mb-3 leading-relaxed">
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
