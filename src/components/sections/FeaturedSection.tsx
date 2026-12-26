"use client";

import Link from "next/link";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { getFeaturedVenues, CLOUDINARY_BASE } from "@/data/venues";
import { VenueImage } from "@/components/ui/VenueImage";
import { FadeIn } from "@/components/ui/FadeIn";

interface FeaturedSectionProps {
  lang: Locale;
  dict: Dictionary;
}

export function FeaturedSection({ lang, dict }: FeaturedSectionProps) {
  const featured = getFeaturedVenues();

  return (
    <section className="py-[var(--section-gap)] px-[var(--gutter)]">
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <FadeIn>
          <div className="flex items-end justify-between mb-10 md:mb-14">
            <div>
              <p className="text-[var(--text-xs)] tracking-[0.2em] uppercase text-[var(--color-gold)] mb-2 font-medium">
                {dict.sections.featuredSubtitle}
              </p>
              <h2 className="text-[var(--text-3xl)] md:text-[var(--text-4xl)] font-bold font-[var(--font-display)]">
                {dict.sections.featured}
              </h2>
            </div>
            <Link
              href={`/${lang}/explore`}
              className="hidden md:inline-flex items-center gap-1.5 text-[var(--text-sm)] text-[var(--color-gold)] no-underline hover:underline underline-offset-4"
            >
              {dict.common.viewAll}
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                <path
                  d="M3 8h10m0 0l-3-3m3 3l-3 3"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Link>
          </div>
        </FadeIn>

        {/* Scroll on mobile, symmetric grid on desktop */}
        <div className="flex gap-4 overflow-x-auto pb-4 -mx-[var(--gutter)] px-[var(--gutter)] md:mx-0 md:px-0 md:grid md:grid-cols-3 md:overflow-visible snap-x snap-mandatory scroll-smooth">
          {featured.map((venue, i) => (
            <FadeIn key={venue.slug} delay={i * 100} className="flex-shrink-0 w-[280px] md:w-auto snap-start">
              <Link
                href={`/${lang}/venues/${venue.slug}`}
                className="group block no-underline"
              >
                <article className="relative overflow-hidden rounded-[var(--radius-xl)] border border-[var(--glass-border)] bg-[var(--glass-bg)] transition-all duration-500 ease-[var(--ease-spring)] hover:-translate-y-1.5 hover:shadow-[var(--shadow-hover)] hover:border-[var(--color-border-hover)]">
                  {/* Image */}
                  <div className="relative aspect-[4/5] overflow-hidden rounded-t-[var(--radius-xl)]">
                    <VenueImage
                      src={`${CLOUDINARY_BASE}/w_640,h_800,c_fill,q_auto,f_auto/${venue.image}`}
                      alt={venue.name}
                      sizes="(max-width: 768px) 280px, 320px"
                      className="object-cover transition-transform duration-700 ease-[var(--ease-spring)] group-hover:scale-[1.03]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

                    {/* Category pill */}
                    <span className="absolute top-4 left-4 px-3 py-1 bg-black/40 backdrop-blur-xl text-[var(--text-xs)] text-white/90 rounded-[var(--radius-full)] border border-white/10">
                      {dict.categories[venue.category as keyof typeof dict.categories]}
                    </span>

                    {/* On Request pill */}
                    <span className="absolute top-4 right-4 px-3 py-1 bg-[var(--color-gold)]/80 backdrop-blur-xl text-[var(--text-xs)] text-black rounded-[var(--radius-full)] font-medium">
                      {dict.venue.onRequest}
                    </span>

                    {/* Content overlay */}
                    <div className="absolute bottom-0 left-0 right-0 p-5">
                      <h3 className="text-[var(--text-lg)] font-semibold text-white mb-1 font-[var(--font-display)]">
                        {venue.name}
                      </h3>
                      <p className="text-[var(--text-sm)] text-white/70 mb-2.5 line-clamp-2 leading-relaxed">
                        {venue.tagline[lang]}
                      </p>
                      <div className="flex items-center gap-1.5 text-[var(--text-xs)] text-white/50">
                        <svg width="12" height="12" viewBox="0 0 14 14" fill="none">
                          <path
                            d="M7 7.583a1.75 1.75 0 100-3.5 1.75 1.75 0 000 3.5z"
                            stroke="currentColor"
                            strokeWidth="1"
                          />
                          <path
                            d="M7 12.833S2.333 9.333 2.333 5.833a4.667 4.667 0 019.334 0c0 3.5-4.667 7-4.667 7z"
                            stroke="currentColor"
                            strokeWidth="1"
                          />
                        </svg>
                        {venue.location}
                      </div>
                    </div>
                  </div>
                </article>
              </Link>
            </FadeIn>
          ))}
        </div>

        {/* Mobile view all */}
        <FadeIn>
          <div className="mt-8 text-center md:hidden">
            <Link
              href={`/${lang}/explore`}
              className="inline-flex items-center gap-1.5 px-6 py-3 bg-[var(--glass-bg)] border border-[var(--glass-border)] rounded-[var(--radius-full)] text-[var(--text-sm)] text-[var(--color-gold)] no-underline transition-all duration-300 hover:bg-[var(--glass-bg-hover)]"
            >
              {dict.common.viewAll}
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                <path
                  d="M3 8h10m0 0l-3-3m3 3l-3 3"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Link>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
