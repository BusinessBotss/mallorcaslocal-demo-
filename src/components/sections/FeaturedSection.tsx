import Link from "next/link";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { getFeaturedVenues } from "@/data/venues";

interface FeaturedSectionProps {
  lang: Locale;
  dict: Dictionary;
}

export function FeaturedSection({ lang, dict }: FeaturedSectionProps) {
  const featured = getFeaturedVenues();

  return (
    <section className="py-[var(--section-gap)] px-[var(--gutter)]">
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <div className="flex items-end justify-between mb-10">
          <div>
            <h2 className="text-[var(--text-3xl)] md:text-[var(--text-4xl)] font-bold font-[var(--font-display)] mb-2">
              {dict.sections.featured}
            </h2>
            <p className="text-[var(--text-base)] text-[var(--color-text-secondary)]">
              {dict.sections.featuredSubtitle}
            </p>
          </div>
          <Link
            href={`/${lang}/explore`}
            className="hidden md:inline-flex items-center gap-1 text-[var(--text-sm)] text-[var(--color-gold)] no-underline hover:underline"
          >
            {dict.common.viewAll}
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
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

        {/* Horizontal scroll on mobile, grid on desktop */}
        <div className="flex gap-5 overflow-x-auto pb-4 -mx-[var(--gutter)] px-[var(--gutter)] md:mx-0 md:px-0 md:grid md:grid-cols-3 md:overflow-visible snap-x snap-mandatory">
          {featured.map((venue) => (
            <Link
              key={venue.slug}
              href={`/${lang}/venues/${venue.slug}`}
              className="group flex-shrink-0 w-[280px] md:w-auto snap-start no-underline"
            >
              <article className="relative overflow-hidden rounded-[var(--radius-xl)] bg-[var(--color-bg-card)] border border-[var(--color-border)] hover:border-[var(--color-border-gold)] transition-all duration-300">
                {/* Image placeholder */}
                <div className="relative aspect-[4/3] bg-gradient-to-br from-[var(--color-bg-card)] to-[var(--color-bg-elevated)] overflow-hidden">
                  <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(201,169,110,0.1)_0%,_transparent_70%)]" />
                  <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-[var(--color-bg-card)] to-transparent" />

                  {/* Category badge */}
                  <span className="absolute top-4 left-4 px-3 py-1 bg-[var(--color-bg)]/70 backdrop-blur-sm text-[var(--text-xs)] text-[var(--color-gold)] rounded-[var(--radius-full)] border border-[var(--color-border-gold)]">
                    {dict.categories[venue.category as keyof typeof dict.categories]}
                  </span>

                  {/* On Request badge */}
                  <span className="absolute top-4 right-4 px-3 py-1 bg-[var(--color-gold)]/10 backdrop-blur-sm text-[var(--text-xs)] text-[var(--color-gold)] rounded-[var(--radius-full)] font-medium">
                    {dict.venue.onRequest}
                  </span>
                </div>

                {/* Content */}
                <div className="p-5">
                  <h3 className="text-[var(--text-lg)] font-semibold text-[var(--color-text-primary)] mb-1 group-hover:text-[var(--color-gold)] transition-colors duration-300">
                    {venue.name}
                  </h3>
                  <p className="text-[var(--text-sm)] text-[var(--color-text-secondary)] mb-3 line-clamp-2">
                    {venue.tagline[lang]}
                  </p>

                  {/* Location */}
                  <div className="flex items-center gap-1.5 text-[var(--text-xs)] text-[var(--color-text-muted)]">
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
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
              </article>
            </Link>
          ))}
        </div>

        {/* Mobile view all */}
        <div className="mt-6 text-center md:hidden">
          <Link
            href={`/${lang}/explore`}
            className="inline-flex items-center gap-1 text-[var(--text-sm)] text-[var(--color-gold)] no-underline"
          >
            {dict.common.viewAll}
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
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
      </div>
    </section>
  );
}
