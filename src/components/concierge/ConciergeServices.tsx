"use client";

import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { InView } from "@/components/motion-primitives/in-view";
import { conciergeImg, CONCIERGE_GALLERY, type ConciergeImage } from "@/data/concierge-gallery";

interface ConciergeServicesProps {
  lang: Locale;
  dict: Dictionary;
}

type ServiceKey =
  | "privateJets"
  | "yachts"
  | "jetSki"
  | "villas"
  | "shisha"
  | "photography"
  | "barber"
  | "nightlife";

const SERVICE_IMAGE_MAP: Record<ServiceKey, string> = {
  privateJets: "cg-044",
  yachts: "cg-082",
  jetSki: "cg-084",
  villas: "cg-101",
  shisha: "cg-093",
  photography: "cg-040",
  barber: "cg-075",
  nightlife: "cg-097",
};

const SERVICE_LAYOUT: { key: ServiceKey; span: 1 | 2 }[] = [
  { key: "privateJets", span: 2 },
  { key: "yachts", span: 1 },
  { key: "jetSki", span: 1 },
  { key: "villas", span: 1 },
  { key: "shisha", span: 1 },
  { key: "photography", span: 2 },
  { key: "barber", span: 2 },
  { key: "nightlife", span: 2 },
];

function getServiceImage(key: ServiceKey): ConciergeImage | undefined {
  return CONCIERGE_GALLERY.find((img) => img.id === SERVICE_IMAGE_MAP[key]);
}

function localText(
  map: ConciergeImage["alt"],
  lang: Locale
): string {
  return map[lang] ?? map.en;
}

export function ConciergeServices({ lang, dict }: ConciergeServicesProps) {
  const c = dict.concierge;

  return (
    <section
      id="services"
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
          <div className="text-center mb-16 md:mb-20">
            <p className="text-[var(--text-xs)] tracking-[0.3em] uppercase text-[var(--color-gold)] mb-4 font-medium">
              {c.services}
            </p>
            <p className="text-[var(--text-base)] text-[var(--color-text-secondary)] max-w-md mx-auto">
              {c.servicesSubtitle}
            </p>
          </div>
        </InView>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
          {SERVICE_LAYOUT.map(({ key, span }, i) => {
            const img = getServiceImage(key);
            return (
              <InView
                key={key}
                variants={{
                  hidden: { opacity: 0, y: 24, scale: 0.97 },
                  visible: { opacity: 1, y: 0, scale: 1 },
                }}
                transition={{
                  duration: 0.7,
                  delay: i * 0.06,
                  ease: [0.25, 0.46, 0.45, 0.94],
                }}
                viewOptions={{ once: true, margin: "-60px" }}
              >
                <div
                  className={`group relative overflow-hidden rounded-[var(--radius-lg)] border border-[var(--glass-border)] transition-all duration-500 hover:border-[var(--color-border-gold)] hover:shadow-[var(--shadow-glow)] ${
                    span === 2
                      ? "sm:col-span-2 aspect-[16/9]"
                      : "aspect-[3/4] sm:aspect-square"
                  }`}
                >
                  {img && (
                    <img
                      src={conciergeImg(img.publicId, span === 2 ? 1000 : 600)}
                      alt={localText(img.alt, lang)}
                      loading="lazy"
                      decoding="async"
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  )}

                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                  <div className="absolute inset-0 flex flex-col justify-end p-5 md:p-6">
                    <h3 className="text-[var(--text-lg)] md:text-[var(--text-xl)] font-semibold text-white mb-1 font-[var(--font-display)] tracking-[-0.02em]">
                      {c[key as keyof typeof c] as string}
                    </h3>
                    <p className="text-[var(--text-sm)] text-white/70 leading-relaxed line-clamp-2">
                      {c[`${key}Desc` as keyof typeof c] as string}
                    </p>
                  </div>
                </div>
              </InView>
            );
          })}
        </div>
      </div>
    </section>
  );
}
