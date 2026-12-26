"use client";

import { useEffect, useState } from "react";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import StaggeredText from "@/components/react-bits/staggered-text";
import { conciergeImg, CONCIERGE_GALLERY, type ConciergeImage } from "@/data/concierge-gallery";
import { whatsappLink } from "@/lib/constants";

type ConciergeLocale = "en" | "es" | "de" | "ar";
function localText(map: ConciergeImage["alt"], lang: string): string {
  return map[lang as ConciergeLocale] ?? map.en;
}

interface ConciergeHeroProps {
  lang: Locale;
  dict: Dictionary;
}

const HERO_IMG = CONCIERGE_GALLERY.find(
  (img) => img.id === "cg-016"
)!;

export function ConciergeHero({ lang, dict }: ConciergeHeroProps) {
  const [mounted, setMounted] = useState(false);
  const c = dict.concierge;

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 150);
    return () => clearTimeout(t);
  }, []);

  return (
    <section className="relative min-h-dvh flex items-end overflow-hidden">
      <img
        src={conciergeImg(HERO_IMG.publicId, 1600)}
        alt={localText(HERO_IMG.alt, lang)}
        loading="eager"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover"
      />

      <div className="absolute inset-0 bg-gradient-to-b from-[var(--color-bg)]/60 via-[var(--color-bg)]/20 to-[var(--color-bg)]" />
      <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-bg)] via-[var(--color-bg)]/50 to-transparent" />

      <div className="relative z-10 w-full px-[var(--gutter)] max-w-5xl mx-auto pb-28 md:pb-36 pt-[var(--nav-height)]">
        <p
          className="text-[var(--text-xs)] tracking-[0.3em] uppercase text-[var(--color-gold)] mb-6 font-medium"
          style={{
            opacity: mounted ? 1 : 0,
            transform: mounted ? "none" : "translateY(12px)",
            transition:
              "opacity 0.9s var(--ease-spring) 200ms, transform 0.9s var(--ease-spring) 200ms",
          }}
        >
          {c.tagline}
        </p>

        <StaggeredText
          text={c.headline}
          as="h1"
          segmentBy="words"
          delay={120}
          duration={0.8}
          direction="bottom"
          blur
          className="text-[var(--text-5xl)] md:text-[6rem] font-extralight leading-[0.95] tracking-[-0.04em] font-[var(--font-display)] text-[var(--color-text-primary)] mb-6"
        />

        <p
          className="text-[var(--text-lg)] md:text-[var(--text-xl)] text-[var(--color-text-secondary)] mb-10 leading-relaxed max-w-xl"
          style={{
            opacity: mounted ? 1 : 0,
            transform: mounted ? "none" : "translateY(12px)",
            transition:
              "opacity 0.8s var(--ease-spring) 700ms, transform 0.8s var(--ease-spring) 700ms",
          }}
        >
          {c.subtitle}
        </p>

        <div
          style={{
            opacity: mounted ? 1 : 0,
            transform: mounted ? "none" : "translateY(12px)",
            transition:
              "opacity 0.8s var(--ease-spring) 900ms, transform 0.8s var(--ease-spring) 900ms",
          }}
        >
          <a
            href={whatsappLink(c.whatsappMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-10 py-4 bg-[var(--color-gold)] text-[var(--color-text-inverse)] font-semibold rounded-[var(--radius-full)] text-[var(--text-sm)] no-underline transition-all duration-500 hover:shadow-[0_0_60px_rgba(201,169,110,0.3)] hover:brightness-110 active:scale-[0.98]"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            {c.cta}
          </a>
        </div>
      </div>

      <div
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        style={{
          opacity: mounted ? 0.3 : 0,
          transition: "opacity 1.2s var(--ease-spring) 1400ms",
        }}
      >
        <div className="w-5 h-8 rounded-full border border-[var(--color-text-muted)] flex items-start justify-center p-1.5">
          <div className="w-1 h-1.5 rounded-full bg-[var(--color-text-muted)] animate-bounce" />
        </div>
      </div>
    </section>
  );
}
