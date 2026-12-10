"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { HERO_IMAGE_ID, CLOUDINARY_BASE } from "@/data/venues";
import { VenueImage } from "@/components/ui/VenueImage";

interface HeroSectionProps {
  lang: Locale;
  dict: Dictionary;
}

export function HeroSection({ lang, dict }: HeroSectionProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 100);
    return () => clearTimeout(t);
  }, []);

  const words = dict.hero.headline.split(" ");
  const mainWords = words.slice(0, -2).join(" ");
  const accentWords = words.slice(-2).join(" ");

  return (
    <section className="relative min-h-dvh flex items-end overflow-hidden">
      {/* Background image */}
      <VenueImage
        src={`${CLOUDINARY_BASE}/w_1400,q_auto,f_auto/${HERO_IMAGE_ID}`}
        alt="Mallorca"
        priority
        sizes="100vw"
        className="object-cover"
      />

      {/* Soft gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-[var(--color-bg)]/30 via-transparent to-[var(--color-bg)]" />
      <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-bg)] via-[var(--color-bg)]/60 to-transparent" />

      <div className="relative z-10 w-full px-[var(--gutter)] max-w-4xl mx-auto pb-28 md:pb-36 pt-[var(--nav-height)]">
        {/* Tagline */}
        <p
          className="text-[var(--text-xs)] tracking-[0.25em] uppercase text-[var(--color-gold)] mb-5 font-medium"
          style={{
            opacity: mounted ? 1 : 0,
            transform: mounted ? "none" : "translateY(12px)",
            transition: "opacity 0.8s cubic-bezier(0.25,0.46,0.45,0.94) 200ms, transform 0.8s cubic-bezier(0.25,0.46,0.45,0.94) 200ms",
          }}
        >
          {dict.hero.tagline}
        </p>

        {/* Main headline — large, clean */}
        <h1 className="text-[var(--text-4xl)] md:text-[var(--text-6xl)] font-bold leading-[1.05] mb-5 font-[var(--font-display)]">
          <span
            className="block text-[var(--color-text-primary)]"
            style={{
              opacity: mounted ? 1 : 0,
              transform: mounted ? "none" : "translateY(16px)",
              transition: "opacity 0.9s cubic-bezier(0.25,0.46,0.45,0.94) 350ms, transform 0.9s cubic-bezier(0.25,0.46,0.45,0.94) 350ms",
            }}
          >
            {mainWords}
          </span>
          <span
            className="block text-[var(--color-gold)]"
            style={{
              opacity: mounted ? 1 : 0,
              transform: mounted ? "none" : "translateY(16px)",
              transition: "opacity 0.9s cubic-bezier(0.25,0.46,0.45,0.94) 500ms, transform 0.9s cubic-bezier(0.25,0.46,0.45,0.94) 500ms",
            }}
          >
            {accentWords}
          </span>
        </h1>

        {/* Subtitle */}
        <p
          className="text-[var(--text-lg)] md:text-[var(--text-xl)] text-[var(--color-text-secondary)] mb-10 leading-relaxed max-w-lg"
          style={{
            opacity: mounted ? 1 : 0,
            transform: mounted ? "none" : "translateY(12px)",
            transition: "opacity 0.8s cubic-bezier(0.25,0.46,0.45,0.94) 650ms, transform 0.8s cubic-bezier(0.25,0.46,0.45,0.94) 650ms",
          }}
        >
          {dict.hero.subtitle}
        </p>

        {/* CTAs — pill shape, soft hover */}
        <div
          className="flex flex-col sm:flex-row gap-3"
          style={{
            opacity: mounted ? 1 : 0,
            transform: mounted ? "none" : "translateY(12px)",
            transition: "opacity 0.8s cubic-bezier(0.25,0.46,0.45,0.94) 800ms, transform 0.8s cubic-bezier(0.25,0.46,0.45,0.94) 800ms",
          }}
        >
          <Link
            href={`/${lang}/explore`}
            className="inline-flex items-center justify-center px-8 py-3.5 bg-[var(--color-gold)] text-[var(--color-text-inverse)] font-semibold rounded-[var(--radius-full)] text-[var(--text-sm)] no-underline transition-all duration-500 hover:shadow-[var(--shadow-glow)] hover:brightness-110 active:scale-[0.98]"
          >
            {dict.hero.cta}
          </Link>
          <Link
            href={`/${lang}/this-week`}
            className="inline-flex items-center justify-center px-8 py-3.5 bg-[var(--glass-bg)] backdrop-blur-md border border-[var(--glass-border)] text-[var(--color-text-primary)] font-semibold rounded-[var(--radius-full)] text-[var(--text-sm)] no-underline transition-all duration-500 hover:bg-[var(--glass-bg-hover)] hover:border-[var(--color-border-hover)] active:scale-[0.98]"
          >
            {dict.hero.secondary}
          </Link>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        style={{
          opacity: mounted ? 0.4 : 0,
          transition: "opacity 1.2s cubic-bezier(0.25,0.46,0.45,0.94) 1200ms",
        }}
      >
        <div className="w-5 h-8 rounded-full border border-[var(--color-text-muted)] flex items-start justify-center p-1.5">
          <div className="w-1 h-1.5 rounded-full bg-[var(--color-text-muted)] animate-bounce" />
        </div>
      </div>
    </section>
  );
}
