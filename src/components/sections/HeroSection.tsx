import Link from "next/link";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";

interface HeroSectionProps {
  lang: Locale;
  dict: Dictionary;
}

export function HeroSection({ lang, dict }: HeroSectionProps) {
  return (
    <section className="relative min-h-dvh flex items-center justify-center overflow-hidden">
      {/* Background gradient — will be replaced with hero image/video */}
      <div className="absolute inset-0 bg-gradient-to-b from-[var(--color-bg)] via-[#0a0908] to-[var(--color-bg)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(201,169,110,0.08)_0%,_transparent_70%)]" />

      {/* Decorative gold line */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-32 bg-gradient-to-b from-transparent via-[var(--color-gold)] to-transparent opacity-30" />

      <div className="relative z-10 text-center px-[var(--gutter)] max-w-3xl mx-auto pt-[var(--nav-height)]">
        {/* Tagline */}
        <p className="text-[var(--text-sm)] tracking-[0.3em] uppercase text-[var(--color-gold)] mb-6 font-medium">
          {dict.hero.tagline}
        </p>

        {/* Main headline */}
        <h1 className="text-[var(--text-4xl)] md:text-[var(--text-6xl)] font-bold leading-[1.1] mb-6 font-[var(--font-display)]">
          <span className="block text-[var(--color-text-primary)]">
            {dict.hero.headline.split(" ").slice(0, -2).join(" ")}
          </span>
          <span className="block bg-gradient-to-r from-[var(--color-gold)] to-[var(--color-gold-light)] bg-clip-text text-transparent">
            {dict.hero.headline.split(" ").slice(-2).join(" ")}
          </span>
        </h1>

        {/* Subtitle */}
        <p className="text-[var(--text-lg)] md:text-[var(--text-xl)] text-[var(--color-text-secondary)] mb-10 leading-relaxed max-w-xl mx-auto">
          {dict.hero.subtitle}
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href={`/${lang}/explore`}
            className="inline-flex items-center justify-center px-8 py-4 bg-[var(--color-gold)] text-[var(--color-text-inverse)] font-semibold rounded-[var(--radius-full)] text-[var(--text-base)] no-underline hover:bg-[var(--color-gold-light)] transition-all duration-300 hover:shadow-[0_0_30px_rgba(201,169,110,0.3)]"
          >
            {dict.hero.cta}
          </Link>
          <Link
            href={`/${lang}/this-week`}
            className="inline-flex items-center justify-center px-8 py-4 border border-[var(--color-border-gold)] text-[var(--color-gold)] font-semibold rounded-[var(--radius-full)] text-[var(--text-base)] no-underline hover:bg-[var(--color-gold-muted)] transition-all duration-300"
          >
            {dict.hero.secondary}
          </Link>
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[var(--color-bg)] to-transparent" />

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50">
        <div className="w-5 h-8 rounded-full border border-[var(--color-gold)] flex items-start justify-center p-1">
          <div className="w-1 h-2 rounded-full bg-[var(--color-gold)] animate-bounce" />
        </div>
      </div>
    </section>
  );
}
