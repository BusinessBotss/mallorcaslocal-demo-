"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import type { Venue, CategoryInfo } from "@/types";
import type { DestinationPhoto } from "@/data/destination-photos";
import { CLOUDINARY_BASE } from "@/data/venues";
import { VenueImage } from "@/components/ui/VenueImage";

interface ExploreContentProps {
  lang: Locale;
  dict: Dictionary;
  venues: Venue[];
  categories: CategoryInfo[];
  destinationPhotos?: DestinationPhoto[];
}

export function ExploreContent({
  lang,
  dict,
  venues,
  categories,
  destinationPhotos = [],
}: ExploreContentProps) {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  const filteredVenues = activeCategory
    ? venues.filter((v) => v.category === activeCategory)
    : venues;

  const venueCategories = categories.filter(
    (c) => c.key !== "explore" && c.key !== "events"
  );

  const publishedPhotos = useMemo(
    () => destinationPhotos.filter((p) => p.publicationStatus === "published"),
    [destinationPhotos]
  );

  return (
    <>
      {/* Category filter chips */}
      <div
        className="flex gap-2 overflow-x-auto pb-4 mb-8 -mx-[var(--gutter)] px-[var(--gutter)] snap-x scroll-smooth"
        role="tablist"
        aria-label={dict.sections.categories}
      >
        <button
          role="tab"
          aria-selected={activeCategory === null}
          onClick={() => setActiveCategory(null)}
          className={`flex-shrink-0 px-4 py-2.5 min-h-[44px] rounded-[var(--radius-full)] text-[var(--text-sm)] font-medium snap-start cursor-pointer border transition-all duration-300 ${
            activeCategory === null
              ? "bg-[var(--color-gold)] text-[var(--color-text-inverse)] border-transparent"
              : "bg-[var(--glass-bg)] border-[var(--glass-border)] text-[var(--color-text-secondary)] hover:border-[var(--color-border-hover)] hover:text-[var(--color-text-primary)]"
          }`}
        >
          {dict.common.viewAll?.replace(" →", "") || "All"}
        </button>
        {venueCategories.map((cat) => (
          <button
            key={cat.key}
            role="tab"
            aria-selected={activeCategory === cat.key}
            onClick={() =>
              setActiveCategory(activeCategory === cat.key ? null : cat.key)
            }
            className={`flex-shrink-0 px-4 py-2.5 min-h-[44px] rounded-[var(--radius-full)] text-[var(--text-sm)] font-medium snap-start cursor-pointer border transition-all duration-300 ${
              activeCategory === cat.key
                ? "bg-[var(--color-gold)] text-[var(--color-text-inverse)] border-transparent"
                : "bg-[var(--glass-bg)] border-[var(--glass-border)] text-[var(--color-text-secondary)] hover:border-[var(--color-border-hover)] hover:text-[var(--color-text-primary)]"
            }`}
          >
            {cat.icon} {cat.label[lang]}
          </button>
        ))}
      </div>

      {/* Results count */}
      <p className="text-[var(--text-sm)] text-[var(--color-text-muted)] mb-6">
        {filteredVenues.length}{" "}
        {filteredVenues.length === 1
          ? dict.plan?.items?.replace(/s$/, "") || "result"
          : dict.plan?.items || "results"}
      </p>

      {/* Venue grid */}
      {filteredVenues.length === 0 ? (
        <div className="text-center py-20 bg-[var(--glass-bg)] border border-[var(--glass-border)] rounded-[var(--radius-xl)]">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-[var(--radius-lg)] bg-[var(--color-gold-muted)] text-[var(--color-gold)] mb-4">
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="11" cy="11" r="8" />
              <path d="M21 21l-4.35-4.35" />
            </svg>
          </div>
          <p className="text-[var(--text-base)] text-[var(--color-text-secondary)] mb-2">
            {dict.common.comingSoon}
          </p>
          <button
            onClick={() => setActiveCategory(null)}
            className="text-[var(--text-sm)] text-[var(--color-gold)] bg-transparent border-none cursor-pointer hover:underline underline-offset-4"
          >
            {dict.common.viewAll?.replace(" →", "") || "View all"}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredVenues.map((venue, idx) => {
            const photoIdx = Math.floor(idx / 3);
            const insertPhoto =
              idx > 0 &&
              idx % 3 === 0 &&
              photoIdx - 1 < publishedPhotos.length;
            const photo = insertPhoto
              ? publishedPhotos[photoIdx - 1]
              : null;

            return (
              <span key={venue.slug} className="contents">
                {photo && (
                  <article className="overflow-hidden rounded-[var(--radius-xl)] border border-[var(--glass-border)] bg-[var(--glass-bg)]">
                    <div className="relative aspect-[4/3] overflow-hidden">
                      <VenueImage
                        src={`https://res.cloudinary.com/${photo.cloudName}/image/upload/w_640,h_480,c_fill,q_auto,f_auto/${photo.publicId}`}
                        alt={photo.alt[lang] || photo.title}
                        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
                    </div>
                    <div className="p-5">
                      <h3 className="text-[var(--text-base)] font-semibold text-[var(--color-text-primary)] mb-1 font-[var(--font-display)]">
                        {photo.title}
                      </h3>
                      {photo.location && (
                        <div className="flex items-center gap-1 text-[var(--text-xs)] text-[var(--color-text-muted)]">
                          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                            <path d="M6 6.5a1.5 1.5 0 100-3 1.5 1.5 0 000 3z" stroke="currentColor" strokeWidth="0.75" />
                            <path d="M6 11S2 7.5 2 5a4 4 0 018 0c0 2.5-4 6-4 6z" stroke="currentColor" strokeWidth="0.75" />
                          </svg>
                          {photo.location}
                        </div>
                      )}
                    </div>
                  </article>
                )}
                <Link
                  href={`/${lang}/venues/${venue.slug}`}
                  className="group no-underline"
                >
                  <article className="overflow-hidden rounded-[var(--radius-xl)] border border-[var(--glass-border)] bg-[var(--glass-bg)] transition-all duration-500 ease-[var(--ease-spring)] hover:-translate-y-1 hover:shadow-[var(--shadow-hover)] hover:border-[var(--color-border-hover)]">
                    <div className="relative aspect-[4/3] overflow-hidden">
                      <VenueImage
                        src={`${CLOUDINARY_BASE}/w_640,h_480,c_fill,q_auto,f_auto/${venue.image}`}
                        alt={venue.name}
                        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover transition-transform duration-700 ease-[var(--ease-spring)] group-hover:scale-[1.03]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
                      <span className="absolute top-3 left-3 px-2.5 py-1 bg-black/40 backdrop-blur-xl text-[10px] text-white/90 rounded-[var(--radius-full)] border border-white/10">
                        {
                          dict.categories[
                            venue.category as keyof typeof dict.categories
                          ]
                        }
                      </span>
                      <span className="absolute top-3 right-3 px-2.5 py-1 bg-[var(--color-gold)]/80 backdrop-blur-xl text-[10px] text-black rounded-[var(--radius-full)] font-medium">
                        {dict.venue.onRequest}
                      </span>
                    </div>

                    <div className="p-5">
                      <h3 className="text-[var(--text-base)] font-semibold text-[var(--color-text-primary)] mb-1 font-[var(--font-display)] transition-colors duration-300 group-hover:text-[var(--color-gold)]">
                        {venue.name}
                      </h3>
                      <p className="text-[var(--text-sm)] text-[var(--color-text-secondary)] mb-2.5 line-clamp-1 leading-relaxed">
                        {venue.tagline[lang]}
                      </p>
                      <div className="flex items-center gap-1 text-[var(--text-xs)] text-[var(--color-text-muted)]">
                        <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                          <path
                            d="M6 6.5a1.5 1.5 0 100-3 1.5 1.5 0 000 3z"
                            stroke="currentColor"
                            strokeWidth="0.75"
                          />
                          <path
                            d="M6 11S2 7.5 2 5a4 4 0 018 0c0 2.5-4 6-4 6z"
                            stroke="currentColor"
                            strokeWidth="0.75"
                          />
                        </svg>
                        {venue.location}
                      </div>
                    </div>
                  </article>
                </Link>
              </span>
            );
          })}
        </div>
      )}
    </>
  );
}
