"use client";

import { useState } from "react";
import Link from "next/link";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import type { Venue, CategoryInfo } from "@/types";
import { CLOUDINARY_BASE } from "@/data/venues";
import { VenueImage } from "@/components/ui/VenueImage";

interface GalleryContentProps {
  lang: Locale;
  dict: Dictionary;
  venues: Venue[];
  categories: CategoryInfo[];
}

export function GalleryContent({
  lang,
  dict,
  venues,
  categories,
}: GalleryContentProps) {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [selectedVenue, setSelectedVenue] = useState<Venue | null>(null);

  const venueCategories = categories.filter(
    (c) => c.key !== "explore" && c.key !== "events"
  );

  const filteredVenues = activeCategory
    ? venues.filter((v) => v.category === activeCategory)
    : venues;

  return (
    <>
      {/* Filter chips */}
      <div
        className="flex gap-2 overflow-x-auto pb-4 mb-8 -mx-[var(--gutter)] px-[var(--gutter)] snap-x"
        role="tablist"
        style={{ position: "relative", zIndex: 10 }}
      >
        <button
          role="tab"
          aria-selected={activeCategory === null}
          onClick={() => setActiveCategory(null)}
          className={`flex-shrink-0 px-4 py-2.5 min-h-[44px] rounded-[var(--radius-full)] text-[var(--text-sm)] font-medium snap-start cursor-pointer border transition-colors ${
            activeCategory === null
              ? "bg-[var(--color-gold)] text-[var(--color-text-inverse)] border-transparent"
              : "bg-transparent border-[var(--color-border)] text-[var(--color-text-secondary)] hover:border-[var(--color-border-gold)] hover:text-[var(--color-gold)]"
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
            className={`flex-shrink-0 px-4 py-2.5 min-h-[44px] rounded-[var(--radius-full)] text-[var(--text-sm)] font-medium snap-start cursor-pointer border transition-colors ${
              activeCategory === cat.key
                ? "bg-[var(--color-gold)] text-[var(--color-text-inverse)] border-transparent"
                : "bg-transparent border-[var(--color-border)] text-[var(--color-text-secondary)] hover:border-[var(--color-border-gold)] hover:text-[var(--color-gold)]"
            }`}
          >
            {cat.icon} {cat.label[lang]}
          </button>
        ))}
      </div>

      {/* Gallery grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
        {filteredVenues.map((venue, idx) => {
          const spanClass = idx % 7 === 0 ? "col-span-2 row-span-2" : "";
          const aspectClass = idx % 7 === 0 ? "aspect-square" : idx % 3 === 1 ? "aspect-[3/4]" : "aspect-[4/3]";

          return (
            <button
              key={venue.slug}
              onClick={() => setSelectedVenue(venue)}
              className={`block w-full min-w-0 bg-transparent border-none p-0 cursor-pointer group ${spanClass}`}
            >
              <div className={`relative ${aspectClass} overflow-hidden rounded-[var(--radius-xl)] border border-[var(--color-border)] group-hover:border-[var(--color-border-gold)] transition-all duration-300 h-full max-w-full`}>
                <VenueImage
                  src={`${CLOUDINARY_BASE}/w_800,c_fill,q_auto,f_auto/${venue.image}`}
                  alt={venue.name}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <p className="text-white font-semibold text-[var(--text-base)]">
                    {venue.name}
                  </p>
                  <p className="text-white/70 text-[var(--text-xs)]">
                    {venue.location}
                  </p>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Photo count */}
      <p className="text-center text-[var(--text-sm)] text-[var(--color-text-muted)] mt-8">
        {filteredVenues.length} {filteredVenues.length === 1 ? "photo" : "photos"}
      </p>

      {/* Lightbox overlay */}
      {selectedVenue && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedVenue(null)}
          role="dialog"
          aria-label={selectedVenue.name}
        >
          <div
            className="relative max-w-4xl w-full max-h-[85vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close button */}
            <button
              onClick={() => setSelectedVenue(null)}
              className="absolute -top-12 right-0 text-white/70 hover:text-white bg-transparent border-none cursor-pointer p-2 z-10"
              aria-label="Close"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>

            {/* Image */}
            <div className="relative aspect-[16/10] rounded-[var(--radius-xl)] overflow-hidden">
              <VenueImage
                src={`${CLOUDINARY_BASE}/w_1200,q_auto,f_auto/${selectedVenue.image}`}
                alt={selectedVenue.name}
                sizes="(max-width: 1024px) 100vw, 1200px"
                priority
              />
            </div>

            {/* Info bar */}
            <div className="flex items-center justify-between mt-4 px-1">
              <div>
                <h3 className="text-white text-[var(--text-lg)] font-semibold">
                  {selectedVenue.name}
                </h3>
                <p className="text-white/60 text-[var(--text-sm)]">
                  {selectedVenue.tagline[lang]} &middot; {selectedVenue.location}
                </p>
              </div>
              <Link
                href={`/${lang}/venues/${selectedVenue.slug}`}
                className="px-5 py-2.5 bg-[var(--color-gold)] text-[var(--color-text-inverse)] font-semibold rounded-[var(--radius-full)] text-[var(--text-sm)] no-underline hover:bg-[var(--color-gold-light)] transition-colors"
                onClick={(e) => e.stopPropagation()}
              >
                {dict.common.viewAll?.split(" ")[0] || "View"} &rarr;
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
