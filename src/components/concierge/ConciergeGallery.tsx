"use client";

import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNavigation,
} from "@/components/motion-primitives/carousel";
import { InView } from "@/components/motion-primitives/in-view";
import { conciergeImg, CONCIERGE_GALLERY, type ConciergeImage } from "@/data/concierge-gallery";

type ConciergeLocale = "en" | "es" | "de" | "ar";
function localText(map: ConciergeImage["alt"], lang: string): string {
  return map[lang as ConciergeLocale] ?? map.en;
}

interface ConciergeGalleryProps {
  lang: Locale;
  dict: Dictionary;
}

const GALLERY_IDS = [
  "cg-003", "cg-010", "cg-017", "cg-025", "cg-033",
  "cg-042", "cg-050", "cg-058", "cg-065", "cg-073",
  "cg-080", "cg-088",
];

function getGalleryImages(): ConciergeImage[] {
  return GALLERY_IDS
    .map((id) => CONCIERGE_GALLERY.find((img) => img.id === id))
    .filter((img): img is ConciergeImage => img != null);
}

export function ConciergeGallery({ lang, dict }: ConciergeGalleryProps) {
  const c = dict.concierge;
  const images = getGalleryImages();

  return (
    <section id="experience" className="py-[var(--section-gap)] md:py-[var(--section-gap-lg)]">
      <div className="max-w-6xl mx-auto px-[var(--gutter)]">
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
      </div>

      <div className="max-w-7xl mx-auto px-[var(--gutter)]">
        <Carousel>
          <CarouselContent
            className="-ml-4"
            transition={{
              type: "spring",
              stiffness: 120,
              damping: 20,
            }}
          >
            {images.map((img) => (
              <CarouselItem
                key={img.id}
                className="pl-4 basis-[85%] sm:basis-[60%] md:basis-[40%] lg:basis-[30%]"
              >
                <div className="group relative aspect-[3/4] rounded-[var(--radius-lg)] overflow-hidden">
                  <img
                    src={conciergeImg(img.publicId, 600)}
                    alt={localText(img.alt, lang)}
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-5">
                    <p className="text-[var(--text-sm)] font-semibold text-white mb-1">
                      {localText(img.title, lang)}
                    </p>
                    <p className="text-[var(--text-xs)] text-white/70">
                      {img.location}
                    </p>
                  </div>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselNavigation
            className="mt-6"
            classNameButton="bg-[var(--glass-bg)] border border-[var(--glass-border)] backdrop-blur-sm hover:bg-[var(--glass-bg-hover)]"
            alwaysShow
          />
        </Carousel>
      </div>
    </section>
  );
}
