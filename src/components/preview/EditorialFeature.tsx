"use client";

import { img, type PreviewVenue } from "@/lib/preview-data";

export function EditorialFeature({
  venue,
  headline,
  onTap,
}: {
  venue: PreviewVenue;
  headline: string;
  onTap: () => void;
}) {
  return (
    <button
      onClick={onTap}
      className="relative w-full h-[280px] md:h-[320px] rounded-2xl overflow-hidden text-left group"
    >
      <img
        src={img(venue.image, 800, 640)}
        alt={venue.name}
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] group-active:scale-[1.03]"
        loading="lazy"
      />
      <div
        className="absolute inset-0 transition-opacity duration-500"
        style={{
          background:
            "linear-gradient(to top, rgba(0,0,0,0.92) 0%, rgba(0,0,0,0.4) 45%, rgba(0,0,0,0.12) 100%)",
        }}
      />
      <div className="absolute bottom-5 md:bottom-6 left-5 md:left-6 right-5 md:right-6">
        <p
          className="text-[10px] tracking-[0.14em] uppercase mb-2.5"
          style={{
            fontFamily: "var(--font-display)",
            color: "var(--color-gold)",
            fontWeight: 600,
          }}
        >
          On request
        </p>
        <h3
          className="text-[26px] md:text-[30px] text-white tracking-[-0.03em] leading-tight"
          style={{ fontFamily: "var(--font-display)", fontWeight: 200 }}
        >
          {headline}
        </h3>
        <p
          className="text-[12px] md:text-[13px] opacity-45 mt-1.5"
          style={{ fontFamily: "var(--font-body)" }}
        >
          {venue.name} · {venue.location}
        </p>
      </div>
    </button>
  );
}
