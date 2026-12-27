"use client";

import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { InView } from "@/components/motion-primitives/in-view";
import {
  conciergeImg,
  CONCIERGE_GALLERY,
  type ConciergeImage,
} from "@/data/concierge-gallery";

function localText(map: ConciergeImage["alt"], lang: Locale): string {
  return map[lang] ?? map.en;
}

interface ConciergeGalleryProps {
  lang: Locale;
  dict: Dictionary;
}

interface GallerySlot {
  id: string;
  tall?: boolean;
}

const GALLERY_SLOTS: GallerySlot[] = [
  { id: "cg-011", tall: true },
  { id: "cg-035" },
  { id: "cg-003" },
  { id: "cg-060" },
  { id: "cg-081", tall: true },
  { id: "cg-070" },
  { id: "cg-088" },
  { id: "cg-095" },
];

function findImage(id: string): ConciergeImage | undefined {
  return CONCIERGE_GALLERY.find((img) => img.id === id);
}

export function ConciergeGallery({ lang, dict }: ConciergeGalleryProps) {
  const c = dict.concierge;

  return (
    <section
      id="experience"
      className="py-[var(--section-gap)] md:py-[var(--section-gap-lg)] px-[var(--gutter)]"
    >
      <div className="max-w-6xl mx-auto">
        <InView
          variants={{
            hidden: { opacity: 0, y: 30 },
            visible: { opacity: 1, y: 0 },
          }}
          transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
          viewOptions={{ once: true, margin: "-100px" }}
        >
          <div className="text-center mb-12 md:mb-16">
            <p className="text-[var(--text-xs)] tracking-[0.3em] uppercase text-[var(--color-gold)] mb-4 font-medium">
              {c.experience}
            </p>
            <p className="text-[var(--text-base)] text-[var(--color-text-secondary)] max-w-md mx-auto">
              {c.experienceSubtitle}
            </p>
          </div>
        </InView>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4 auto-rows-[180px] md:auto-rows-[200px]">
          {GALLERY_SLOTS.map((slot, i) => {
            const img = findImage(slot.id);
            if (!img) return null;

            return (
              <div
                key={slot.id}
                className={slot.tall ? "row-span-2" : ""}
              >
                <InView
                  variants={{
                    hidden: { opacity: 0, scale: 0.95 },
                    visible: { opacity: 1, scale: 1 },
                  }}
                  transition={{
                    duration: 0.6,
                    delay: i * 0.07,
                    ease: [0.25, 0.46, 0.45, 0.94],
                  }}
                  viewOptions={{ once: true, margin: "-40px" }}
                >
                  <div className="group relative h-full overflow-hidden rounded-[var(--radius-lg)]"
                    style={{ height: slot.tall ? "calc(400px + 1rem)" : "180px" }}
                  >
                    <img
                      src={conciergeImg(img.publicId, slot.tall ? 800 : 500)}
                      alt={localText(img.alt, lang)}
                      loading="lazy"
                      decoding="async"
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                      <p className="text-[var(--text-sm)] font-medium text-white">
                        {localText(img.title, lang)}
                      </p>
                      <p className="text-[var(--text-xs)] text-white/60">
                        {img.location}
                      </p>
                    </div>
                  </div>
                </InView>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
