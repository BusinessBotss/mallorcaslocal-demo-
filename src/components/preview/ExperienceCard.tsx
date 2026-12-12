"use client";

import { img, type PreviewVenue } from "@/lib/preview-data";

export function ExperienceCard({
  venue,
  aspect = "3/4",
  compact,
  onTap,
  inTrip,
  onToggle,
}: {
  venue: PreviewVenue;
  aspect?: string;
  compact?: boolean;
  onTap: () => void;
  inTrip: boolean;
  onToggle: () => void;
}) {
  const w = compact ? 400 : 600;
  const h = compact ? 500 : aspect === "16/9" ? 340 : 800;

  return (
    <div
      className="relative rounded-2xl overflow-hidden group cursor-pointer transition-shadow duration-500 hover:shadow-[0_0_24px_rgba(201,169,110,0.08)]"
      style={{ aspectRatio: aspect }}
    >
      <button onClick={onTap} className="absolute inset-0 w-full h-full">
        <img
          src={img(venue.image, w, h)}
          alt={venue.name}
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] group-active:scale-[1.03]"
          loading="lazy"
        />
        <div
          className="absolute inset-0"
          style={{
            background: compact
              ? "linear-gradient(to top, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.15) 50%, transparent 100%)"
              : "linear-gradient(to top, rgba(0,0,0,0.75) 0%, rgba(0,0,0,0.1) 55%, transparent 100%)",
          }}
        />
      </button>

      <button
        onClick={(e) => {
          e.stopPropagation();
          onToggle();
        }}
        className="absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center z-10 transition-all duration-200 active:scale-90"
        style={{
          background: inTrip ? "var(--color-gold)" : "rgba(0,0,0,0.4)",
          backdropFilter: inTrip ? "none" : "blur(8px)",
        }}
        aria-label={inTrip ? "Remove from trip" : "Add to trip"}
      >
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill={inTrip ? "var(--color-bg)" : "none"}
          stroke={inTrip ? "var(--color-bg)" : "#fff"}
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {inTrip ? (
            <path d="M20 6L9 17l-5-5" />
          ) : (
            <path d="M12 5v14M5 12h14" />
          )}
        </svg>
      </button>

      <div
        className={`absolute bottom-0 left-0 right-0 ${compact ? "p-3.5" : "p-4"}`}
        onClick={onTap}
        role="button"
        tabIndex={-1}
      >
        {!compact && (
          <p
            className="text-[10px] tracking-[0.1em] uppercase mb-1 opacity-60"
            style={{ fontFamily: "var(--font-display)", fontWeight: 500 }}
          >
            {venue.location}
          </p>
        )}
        <p
          className={`font-bold text-white tracking-tight leading-tight ${compact ? "text-[14px]" : "text-[16px]"}`}
          style={{ fontFamily: "var(--font-display)" }}
        >
          {venue.name}
        </p>
        {!compact && (
          <p
            className="text-[12px] opacity-50 mt-0.5"
            style={{ fontFamily: "var(--font-body)" }}
          >
            {venue.tagline}
          </p>
        )}
      </div>
    </div>
  );
}
