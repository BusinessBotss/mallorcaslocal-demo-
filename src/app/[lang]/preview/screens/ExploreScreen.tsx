"use client";

import { TextEffect } from "@/components/motion-primitives/text-effect";
import { AnimatedGroup } from "@/components/motion-primitives/animated-group";
import { CATEGORIES, getVenuesByCategory } from "@/lib/preview-data";
import { ExperienceCard } from "@/components/preview/ExperienceCard";

function balancedSpan(index: number, total: number): string {
  const remainder = total % 3;
  if (remainder === 1 && index === total - 1) return "col-span-2 md:col-span-3";
  return "";
}

function balancedAspect(index: number, total: number): string {
  const remainder = total % 3;
  if (remainder === 1 && index === total - 1) return "21/9";
  return "3/4";
}

export function ExploreScreen({
  filter,
  setFilter,
  onVenue,
  inTrip,
  toggle,
}: {
  filter: string;
  setFilter: (f: string) => void;
  onVenue: (s: string) => void;
  inTrip: (s: string) => boolean;
  toggle: (s: string) => void;
}) {
  const venues = getVenuesByCategory(filter);

  return (
    <div className="pt-[max(16px,env(safe-area-inset-top,16px))] md:pt-4">
      <div className="px-5 md:px-12 lg:px-16 pt-4 pb-5">
        <TextEffect
          per="word"
          preset="fade-in-blur"
          speedReveal={1.2}
          className="text-[32px] md:text-[42px] tracking-[-0.03em] leading-tight mb-1"
          as="h1"
          style={{ fontFamily: "var(--font-display)", fontWeight: 800 }}
        >
          Explore Mallorca
        </TextEffect>
        <p
          className="text-sm opacity-50"
          style={{ fontFamily: "var(--font-body)" }}
        >
          All experiences on request
        </p>
      </div>

      {/* Filter chips */}
      <div
        className="flex gap-2 px-5 md:px-12 lg:px-16 pb-5 overflow-x-auto"
        style={{ scrollbarWidth: "none" }}
      >
        {CATEGORIES.map((c) => (
          <button
            key={c.id}
            onClick={() => setFilter(c.id)}
            aria-pressed={filter === c.id}
            className="flex-shrink-0 px-4 py-2 rounded-full text-[13px] font-semibold transition-all duration-200"
            style={{
              fontFamily: "var(--font-display)",
              background:
                filter === c.id ? "var(--color-gold)" : "transparent",
              color:
                filter === c.id
                  ? "var(--color-bg)"
                  : "var(--color-text-secondary)",
              border: `1px solid ${filter === c.id ? "var(--color-gold)" : "var(--color-border)"}`,
            }}
          >
            {c.label}
          </button>
        ))}
      </div>

      {/* Responsive grid: 2-col mobile, 3-col desktop with balanced last row */}
      <AnimatedGroup
        key={filter}
        preset="blur-slide"
        className="px-5 md:px-12 lg:px-16 pb-8 grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4"
      >
        {venues.map((v, i) => (
          <div key={v.slug} className={balancedSpan(i, venues.length)}>
            <ExperienceCard
              venue={v}
              aspect={balancedAspect(i, venues.length)}
              onTap={() => onVenue(v.slug)}
              inTrip={inTrip(v.slug)}
              onToggle={() => toggle(v.slug)}
            />
          </div>
        ))}
      </AnimatedGroup>
    </div>
  );
}
