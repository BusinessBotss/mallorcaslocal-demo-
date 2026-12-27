"use client";

import { TextEffect } from "@/components/motion-primitives/text-effect";
import { AnimatedGroup } from "@/components/motion-primitives/animated-group";
import { CATEGORIES, getVenuesByCategory } from "@/lib/preview-data";
import { ExperienceCard } from "@/components/preview/ExperienceCard";
import { getPhotosByPlacement } from "@/data/destination-photos";
import StaggeredText from "@/components/react-bits/staggered-text";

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
  const heroPhoto = getPhotosByPlacement("explore").find((p) => p.category === "viewpoint");

  return (
    <div className="pt-0 md:pt-0">
      {/* Hero — destination photo */}
      <div className="relative h-[240px] md:h-[320px]">
        {heroPhoto && (
          <img
            src={`${heroPhoto.originalUrl.replace("/upload/", "/upload/w_1600,h_640,c_fill,q_auto,f_auto/")}`}
            alt={heroPhoto.alt.en}
            className="absolute inset-0 w-full h-full object-cover"
          />
        )}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, rgba(5,5,5,0.4) 0%, rgba(5,5,5,0.1) 30%, rgba(5,5,5,0.6) 65%, var(--color-bg) 100%)",
          }}
        />
        <div className="absolute bottom-6 md:bottom-10 left-5 md:left-12 lg:left-16 right-5 md:right-12">
          <StaggeredText
            text="Explore Mallorca"
            segmentBy="words"
            direction="bottom"
            blur
            delay={70}
            duration={0.6}
            className="text-[32px] md:text-[42px] tracking-[-0.03em] leading-tight mb-1"
            as="h1"
            style={{ fontFamily: "var(--font-display)", fontWeight: 800 }}
          />
          <p
            className="text-sm opacity-50"
            style={{ fontFamily: "var(--font-body)" }}
          >
            All experiences on request
          </p>
        </div>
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
