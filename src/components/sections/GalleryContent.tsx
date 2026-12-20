"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import type { Venue, CategoryInfo } from "@/types";
import type { DestinationPhoto } from "@/data/destination-photos";
import { CLOUDINARY_BASE } from "@/data/venues";
import { VenueImage } from "@/components/ui/VenueImage";

type GalleryItem =
  | { type: "venue"; venue: Venue }
  | { type: "destination"; photo: DestinationPhoto };

interface GalleryContentProps {
  lang: Locale;
  dict: Dictionary;
  venues: Venue[];
  categories: CategoryInfo[];
  destinationPhotos?: DestinationPhoto[];
}

const DESTINATION_CATEGORY_LABELS: Record<string, Record<string, string>> = {
  beach: { en: "Beaches", es: "Playas", de: "Strände", fr: "Plages", it: "Spiagge", ar: "شواطئ", ru: "Пляжи" },
  sunset: { en: "Sunsets", es: "Atardeceres", de: "Sonnenuntergänge", fr: "Couchers de soleil", it: "Tramonti", ar: "غروب الشمس", ru: "Закаты" },
  viewpoint: { en: "Viewpoints", es: "Miradores", de: "Aussichtspunkte", fr: "Points de vue", it: "Panorami", ar: "نقاط المشاهدة", ru: "Смотровые" },
  sailing: { en: "Sailing", es: "Navegación", de: "Segeln", fr: "Voile", it: "Vela", ar: "إبحار", ru: "Парусный спорт" },
  "hidden-gem": { en: "Hidden Gems", es: "Joyas ocultas", de: "Geheimtipps", fr: "Pépites cachées", it: "Gemme nascoste", ar: "جواهر مخفية", ru: "Скрытые жемчужины" },
  nightscape: { en: "Nightscapes", es: "Nocturnos", de: "Nachtansichten", fr: "Nocturnes", it: "Notturni", ar: "مشاهد ليلية", ru: "Ночные пейзажи" },
};

const DESTINATION_CATEGORY_ICONS: Record<string, string> = {
  beach: "🏖️",
  sunset: "🌅",
  viewpoint: "🏔️",
  sailing: "⛵",
  "hidden-gem": "💎",
  nightscape: "🌙",
};

export function GalleryContent({
  lang,
  dict,
  venues,
  categories,
  destinationPhotos = [],
}: GalleryContentProps) {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);

  const publishedPhotos = useMemo(
    () => destinationPhotos.filter((p) => p.publicationStatus === "published"),
    [destinationPhotos]
  );

  const venueCategories = categories.filter(
    (c) => c.key !== "explore" && c.key !== "events"
  );

  const destinationCategoryKeys = useMemo(() => {
    const keys = new Set(publishedPhotos.map((p) => p.category));
    return Array.from(keys);
  }, [publishedPhotos]);

  const galleryItems: GalleryItem[] = useMemo(() => {
    const venueItems: GalleryItem[] = venues
      .filter((v) => !activeCategory || v.category === activeCategory)
      .map((v) => ({ type: "venue" as const, venue: v }));

    const photoItems: GalleryItem[] = publishedPhotos
      .filter((p) => !activeCategory || p.category === activeCategory)
      .map((p) => ({ type: "destination" as const, photo: p }));

    const merged: GalleryItem[] = [];
    let vi = 0;
    let pi = 0;
    let count = 0;
    while (vi < venueItems.length || pi < photoItems.length) {
      if (count % 5 === 3 && pi < photoItems.length) {
        merged.push(photoItems[pi++]);
      } else if (vi < venueItems.length) {
        merged.push(venueItems[vi++]);
      } else if (pi < photoItems.length) {
        merged.push(photoItems[pi++]);
      }
      count++;
    }
    return merged;
  }, [venues, publishedPhotos, activeCategory]);

  function getItemImageUrl(item: GalleryItem, width: number): string {
    if (item.type === "venue") {
      return `${CLOUDINARY_BASE}/w_${width},c_fill,q_auto,f_auto/${item.venue.image}`;
    }
    const p = item.photo;
    return `https://res.cloudinary.com/${p.cloudName}/image/upload/w_${width},c_fill,q_auto,f_auto/${p.publicId}`;
  }

  function getItemAlt(item: GalleryItem): string {
    if (item.type === "venue") return item.venue.name;
    return item.photo.alt[lang] || item.photo.title;
  }

  function getItemTitle(item: GalleryItem): string {
    if (item.type === "venue") return item.venue.name;
    return item.photo.title;
  }

  function getItemLocation(item: GalleryItem): string {
    if (item.type === "venue") return item.venue.location;
    return item.photo.location || "";
  }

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
        {destinationCategoryKeys.map((key) => (
          <button
            key={`dest-${key}`}
            role="tab"
            aria-selected={activeCategory === key}
            onClick={() =>
              setActiveCategory(activeCategory === key ? null : key)
            }
            className={`flex-shrink-0 px-4 py-2.5 min-h-[44px] rounded-[var(--radius-full)] text-[var(--text-sm)] font-medium snap-start cursor-pointer border transition-colors ${
              activeCategory === key
                ? "bg-[var(--color-gold)] text-[var(--color-text-inverse)] border-transparent"
                : "bg-transparent border-[var(--color-border)] text-[var(--color-text-secondary)] hover:border-[var(--color-border-gold)] hover:text-[var(--color-gold)]"
            }`}
          >
            {DESTINATION_CATEGORY_ICONS[key] || "📷"}{" "}
            {DESTINATION_CATEGORY_LABELS[key]?.[lang] || key}
          </button>
        ))}
      </div>

      {/* Gallery grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
        {galleryItems.map((item, idx) => {
          const key = item.type === "venue" ? item.venue.slug : item.photo.id;
          const spanClass = idx % 7 === 0 ? "col-span-2 row-span-2" : "";
          const aspectClass = idx % 7 === 0 ? "aspect-square" : idx % 3 === 1 ? "aspect-[3/4]" : "aspect-[4/3]";

          return (
            <button
              key={key}
              onClick={() => setSelectedItem(item)}
              className={`block w-full min-w-0 bg-transparent border-none p-0 cursor-pointer group ${spanClass}`}
            >
              <div className={`relative ${aspectClass} overflow-hidden rounded-[var(--radius-xl)] border border-[var(--color-border)] group-hover:border-[var(--color-border-gold)] transition-all duration-300 h-full max-w-full`}>
                <VenueImage
                  src={getItemImageUrl(item, 800)}
                  alt={getItemAlt(item)}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <p className="text-white font-semibold text-[var(--text-base)]">
                    {getItemTitle(item)}
                  </p>
                  <p className="text-white/70 text-[var(--text-xs)]">
                    {getItemLocation(item)}
                  </p>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Photo count */}
      <p className="text-center text-[var(--text-sm)] text-[var(--color-text-muted)] mt-8">
        {galleryItems.length} {galleryItems.length === 1 ? "photo" : "photos"}
      </p>

      {/* Lightbox overlay */}
      {selectedItem && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedItem(null)}
          role="dialog"
          aria-label={getItemTitle(selectedItem)}
        >
          <div
            className="relative max-w-4xl w-full max-h-[85vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedItem(null)}
              className="absolute -top-12 right-0 text-white/70 hover:text-white bg-transparent border-none cursor-pointer p-2 z-10"
              aria-label="Close"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>

            <div className="relative aspect-[16/10] rounded-[var(--radius-xl)] overflow-hidden">
              <VenueImage
                src={getItemImageUrl(selectedItem, 1200)}
                alt={getItemAlt(selectedItem)}
                sizes="(max-width: 1024px) 100vw, 1200px"
                priority
              />
            </div>

            <div className="flex items-center justify-between mt-4 px-1">
              <div>
                <h3 className="text-white text-[var(--text-lg)] font-semibold">
                  {getItemTitle(selectedItem)}
                </h3>
                <p className="text-white/60 text-[var(--text-sm)]">
                  {selectedItem.type === "venue"
                    ? `${selectedItem.venue.tagline[lang]} \u00B7 ${selectedItem.venue.location}`
                    : getItemLocation(selectedItem)}
                </p>
              </div>
              {selectedItem.type === "venue" && (
                <Link
                  href={`/${lang}/venues/${selectedItem.venue.slug}`}
                  className="px-5 py-2.5 bg-[var(--color-gold)] text-[var(--color-text-inverse)] font-semibold rounded-[var(--radius-full)] text-[var(--text-sm)] no-underline hover:bg-[var(--color-gold-light)] transition-colors"
                  onClick={(e) => e.stopPropagation()}
                >
                  {dict.common.viewAll?.split(" ")[0] || "View"} &rarr;
                </Link>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
