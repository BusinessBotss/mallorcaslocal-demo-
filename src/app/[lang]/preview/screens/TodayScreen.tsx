"use client";

import { motion } from "motion/react";
import { TextEffect } from "@/components/motion-primitives/text-effect";
import { TextShimmer } from "@/components/motion-primitives/text-shimmer";
import { AnimatedGroup } from "@/components/motion-primitives/animated-group";
import { InView } from "@/components/motion-primitives/in-view";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselIndicator,
} from "@/components/motion-primitives/carousel";
import {
  DISCOVERY_INTENTS,
  img,
  getFeatured,
  getVenue,
  getHiddenGems,
} from "@/lib/preview-data";
import { getPhotosByPlacement } from "@/data/destination-photos";
import { SectionHeader } from "@/components/preview/SectionHeader";
import { ExperienceCard } from "@/components/preview/ExperienceCard";
import { EditorialFeature } from "@/components/preview/EditorialFeature";
import type { Tab } from "@/components/preview/types";

const HERO_IMG = "v1774300396/28_dwfybr.png";

export function TodayScreen({
  onVenue,
  onTab,
  inTrip,
  toggle,
  tripCount,
}: {
  onVenue: (s: string) => void;
  onTab: (t: Tab) => void;
  inTrip: (s: string) => boolean;
  toggle: (s: string) => void;
  tripCount: number;
}) {
  const featured = getFeatured();
  const hiddenGems = getHiddenGems();

  return (
    <>
      {/* Hero — full-width immersive */}
      <div className="relative h-[70vh] min-h-[480px] max-h-[700px]">
        <img
          src={img(HERO_IMG, 1920, 1080)}
          alt="Mediterranean coastline at golden hour"
          className="absolute inset-0 w-full h-full object-cover"
          style={{ objectPosition: "center 30%" }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, rgba(5,5,5,0.5) 0%, rgba(5,5,5,0.05) 30%, rgba(5,5,5,0.5) 65%, var(--color-bg) 100%)",
          }}
        />
        {/* Brand — only visible on mobile since desktop has top nav */}
        <div className="md:hidden absolute top-0 left-0 right-0 px-5 pt-[max(16px,env(safe-area-inset-top,16px))] flex justify-between items-center">
          <TextShimmer
            duration={3}
            spread={2}
            className="text-xs tracking-[0.2em] uppercase [--base-color:var(--color-gold)] [--base-gradient-color:#e8d5a8]"
            as="p"
          >
            Mallorca as Local
          </TextShimmer>
        </div>
        <div className="absolute bottom-12 md:bottom-16 left-5 md:left-12 lg:left-16 right-5 md:right-12 max-w-[720px]">
          <TextEffect
            per="word"
            preset="fade-in-blur"
            speedReveal={1.1}
            delay={0.2}
            className="text-[42px] md:text-[64px] lg:text-[72px] leading-[0.96] tracking-[-0.04em] mb-4"
            as="h1"
            style={{ fontFamily: "var(--font-display)", fontWeight: 800 }}
          >
            Discover more. Plan less.
          </TextEffect>
          <motion.div
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 1 }}
            transition={{ delay: 0.7, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="h-px w-12 md:w-16 mb-3 origin-left"
            style={{ background: "var(--color-gold)" }}
          />
          <motion.p
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 0.5, y: 0 }}
            transition={{ delay: 0.9, duration: 0.6 }}
            className="text-[13px] md:text-[15px] tracking-[0.02em]"
            style={{ fontFamily: "var(--font-body)" }}
          >
            Magaluf, Mallorca
          </motion.p>
        </div>
      </div>

      {/* Discovery intents — responsive grid */}
      <InView
        variants={{
          hidden: { opacity: 0, y: 24 },
          visible: { opacity: 1, y: 0 },
        }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        viewOptions={{ once: true, margin: "-60px" }}
      >
        <div className="px-5 md:px-12 lg:px-16 pt-16 pb-2">
          <SectionHeader label="What are you looking for?" />
          <AnimatedGroup
            preset="blur-slide"
            className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4"
          >
            {DISCOVERY_INTENTS.map((intent) => (
              <button
                key={intent.id}
                onClick={() => onTab("explore")}
                aria-label={`Explore ${intent.label}`}
                className="relative rounded-2xl overflow-hidden group text-left h-[150px] md:h-[200px]"
              >
                <img
                  src={img(intent.image, 500, 400)}
                  alt={intent.label}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 group-active:scale-105"
                  loading="lazy"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(to top, rgba(0,0,0,0.78) 0%, rgba(0,0,0,0.2) 55%, transparent 100%)",
                  }}
                />
                <span
                  className="absolute bottom-3.5 left-4 text-[15px] font-bold text-white tracking-tight"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {intent.label}
                </span>
              </button>
            ))}
          </AnimatedGroup>
        </div>
      </InView>

      {/* Featured — balanced editorial layout */}
      <InView
        variants={{
          hidden: { opacity: 0, y: 24 },
          visible: { opacity: 1, y: 0 },
        }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        viewOptions={{ once: true, margin: "-60px" }}
      >
        <div className="pt-20 pb-2">
          <div className="px-5 md:px-12 lg:px-16 mb-5">
            <SectionHeader
              label="Featured"
              action="See all"
              onAction={() => onTab("explore")}
            />
          </div>

          {/* Mobile carousel */}
          <div className="md:hidden px-5">
            <Carousel>
              <CarouselContent className="gap-3">
                {featured.map((v) => (
                  <CarouselItem key={v.slug} className="basis-[75%]">
                    <ExperienceCard
                      venue={v}
                      aspect="3/4"
                      onTap={() => onVenue(v.slug)}
                      inTrip={inTrip(v.slug)}
                      onToggle={() => toggle(v.slug)}
                    />
                  </CarouselItem>
                ))}
              </CarouselContent>
              <div className="mt-4 flex justify-center">
                <CarouselIndicator
                  className="gap-1.5"
                  classNameButton="w-1.5 h-1.5 rounded-full bg-white/20 data-[active]:bg-[var(--color-gold)] transition-colors"
                />
              </div>
            </Carousel>
          </div>

          {/* Desktop — balanced 2+3 editorial grid */}
          <div className="hidden md:block px-12 lg:px-16">
            <div className="grid grid-cols-2 gap-4 mb-4">
              {featured.slice(0, 2).map((v) => (
                <ExperienceCard
                  key={v.slug}
                  venue={v}
                  aspect="16/10"
                  onTap={() => onVenue(v.slug)}
                  inTrip={inTrip(v.slug)}
                  onToggle={() => toggle(v.slug)}
                />
              ))}
            </div>
            <div className="grid grid-cols-3 gap-4">
              {featured.slice(2).map((v) => (
                <ExperienceCard
                  key={v.slug}
                  venue={v}
                  aspect="3/4"
                  onTap={() => onVenue(v.slug)}
                  inTrip={inTrip(v.slug)}
                  onToggle={() => toggle(v.slug)}
                />
              ))}
            </div>
          </div>
        </div>
      </InView>

      {/* Tonight editorial — responsive layout */}
      <InView
        variants={{
          hidden: { opacity: 0, y: 24 },
          visible: { opacity: 1, y: 0 },
        }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        viewOptions={{ once: true, margin: "-60px" }}
      >
        <div className="px-5 md:px-12 lg:px-16 pt-20 pb-2">
          <SectionHeader label="Tonight" />
          <div className="md:grid md:grid-cols-2 md:gap-6 lg:gap-8">
            <EditorialFeature
              venue={getVenue("bcm-nightlife")!}
              headline="Where the night begins"
              onTap={() => onVenue("bcm-nightlife")}
            />
            <div className="grid grid-cols-2 gap-3 mt-4 md:mt-0">
              <ExperienceCard
                venue={getVenue("social-club")!}
                aspect="4/5"
                compact
                onTap={() => onVenue("social-club")}
                inTrip={inTrip("social-club")}
                onToggle={() => toggle("social-club")}
              />
              <ExperienceCard
                venue={getVenue("tabana")!}
                aspect="4/5"
                compact
                onTap={() => onVenue("tabana")}
                inTrip={inTrip("tabana")}
                onToggle={() => toggle("tabana")}
              />
            </div>
          </div>
        </div>
      </InView>

      {/* Hidden Gems — refined editorial */}
      <InView
        variants={{
          hidden: { opacity: 0, y: 24 },
          visible: { opacity: 1, y: 0 },
        }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        viewOptions={{ once: true, margin: "-60px" }}
      >
        <div className="px-5 md:px-12 lg:px-16 pt-20 pb-2">
          <SectionHeader label="Hidden Gems" />
          <p
            className="text-[13px] opacity-40 -mt-3 mb-6 leading-relaxed"
            style={{ fontFamily: "var(--font-body)" }}
          >
            Beyond the tourist trail — places locals love
          </p>
          {/* Mobile: stacked full-width cards */}
          <div className="md:hidden space-y-3">
            {hiddenGems.map((gem) => (
              <div
                key={gem.slug}
                className="relative rounded-2xl overflow-hidden group h-[200px]"
              >
                <img
                  src={img(gem.image, 800, 400, gem.cloudName)}
                  alt={gem.name}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  loading="lazy"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(to top, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.3) 50%, transparent 100%)",
                  }}
                />
                <div className="absolute bottom-4 left-4 right-4">
                  <p
                    className="text-[10px] tracking-[0.14em] uppercase mb-1.5"
                    style={{
                      fontFamily: "var(--font-display)",
                      color: "var(--color-gold)",
                      fontWeight: 600,
                    }}
                  >
                    {gem.collection}
                  </p>
                  <h3
                    className="text-[20px] font-bold text-white tracking-tight leading-tight"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {gem.name}
                  </h3>
                  <p
                    className="text-[12px] opacity-50 mt-0.5"
                    style={{ fontFamily: "var(--font-body)" }}
                  >
                    {gem.tagline}
                  </p>
                </div>
              </div>
            ))}
          </div>
          {/* Desktop: balanced 2x2 grid */}
          <div className="hidden md:grid md:grid-cols-2 gap-4">
            {hiddenGems.map((gem, i) => (
              <div
                key={gem.slug}
                className="relative rounded-2xl overflow-hidden group h-[280px]"
              >
                <img
                  src={img(gem.image, 800, 560, gem.cloudName)}
                  alt={gem.name}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  loading="lazy"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(to top, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.3) 50%, transparent 100%)",
                  }}
                />
                <div className="absolute bottom-5 left-5 right-5">
                  <p
                    className="text-[10px] tracking-[0.14em] uppercase mb-1.5"
                    style={{
                      fontFamily: "var(--font-display)",
                      color: "var(--color-gold)",
                      fontWeight: 600,
                    }}
                  >
                    {gem.collection}
                  </p>
                  <h3
                    className="text-[24px] font-bold text-white tracking-tight leading-tight"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {gem.name}
                  </h3>
                  <p
                    className="text-[13px] opacity-50 mt-1"
                    style={{ fontFamily: "var(--font-body)" }}
                  >
                    {gem.tagline}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </InView>

      {/* Destination Photography — editorial spread */}
      <InView
        variants={{
          hidden: { opacity: 0, y: 24 },
          visible: { opacity: 1, y: 0 },
        }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        viewOptions={{ once: true, margin: "-60px" }}
      >
        <div className="px-5 md:px-12 lg:px-16 pt-20 pb-2">
          <SectionHeader label="The island" />
          <p
            className="text-[13px] opacity-40 -mt-3 mb-6 leading-relaxed"
            style={{ fontFamily: "var(--font-body)" }}
          >
            Sunsets, hidden beaches, local viewpoints
          </p>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
            {getPhotosByPlacement("discover")
              .concat(getPhotosByPlacement("explore").slice(0, 4))
              .map((photo, i) => (
                <div
                  key={photo.id}
                  className={`relative rounded-2xl overflow-hidden ${
                    i === 0 ? "col-span-2 md:col-span-2 h-[220px] md:h-[280px]" : "h-[180px] md:h-[220px]"
                  }`}
                >
                  <img
                    src={`${photo.originalUrl.replace("/upload/", "/upload/w_800,h_600,c_fill,q_auto,f_auto/")}`}
                    alt={photo.alt.en}
                    className="absolute inset-0 w-full h-full object-cover"
                    loading="lazy"
                  />
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(to top, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.15) 50%, transparent 100%)",
                    }}
                  />
                  <div className="absolute bottom-3 left-3 right-3">
                    <p
                      className="text-[13px] md:text-[14px] font-bold text-white tracking-tight"
                      style={{ fontFamily: "var(--font-display)" }}
                    >
                      {photo.title}
                    </p>
                    {photo.location && (
                      <p
                        className="text-[10px] opacity-50 mt-0.5"
                        style={{ fontFamily: "var(--font-body)" }}
                      >
                        {photo.location}
                      </p>
                    )}
                  </div>
                </div>
              ))}
          </div>
        </div>
      </InView>

      {/* Groups CTA — full width banner */}
      <InView
        variants={{
          hidden: { opacity: 0, y: 24 },
          visible: { opacity: 1, y: 0 },
        }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        viewOptions={{ once: true, margin: "-60px" }}
      >
        <div className="px-5 md:px-12 lg:px-16 pt-20 pb-2">
          <SectionHeader label="Group trips" />
          <button
            onClick={() => onTab("groups")}
            aria-label="Plan your perfect group weekend"
            className="relative w-full h-[260px] md:h-[320px] rounded-2xl overflow-hidden text-left group"
          >
            <img
              src={img("v1774107981/6_iivrjt.png", 1600, 640)}
              alt="Group celebrations"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] group-active:scale-105"
              loading="lazy"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(to top, rgba(0,0,0,0.88) 0%, rgba(0,0,0,0.3) 50%, transparent 100%)",
              }}
            />
            <div className="absolute bottom-6 md:bottom-8 left-5 md:left-8 right-5 md:right-8">
              <p
                className="text-[10px] tracking-[0.14em] uppercase mb-2.5"
                style={{
                  fontFamily: "var(--font-display)",
                  color: "var(--color-gold)",
                  fontWeight: 600,
                }}
              >
                Stag / Hen / Birthdays
              </p>
              <h3
                className="text-[26px] md:text-[36px] tracking-[-0.03em] text-white leading-tight"
                style={{ fontFamily: "var(--font-display)", fontWeight: 800 }}
              >
                Plan your perfect weekend
              </h3>
            </div>
          </button>
        </div>
      </InView>

      {/* Trip summary nudge with WhatsApp CTA */}
      {tripCount > 0 && (
        <div className="px-5 md:px-12 lg:px-16 pt-20 pb-2">
          <div
            className="rounded-2xl overflow-hidden max-w-[600px]"
            style={{
              background: "var(--color-bg-elevated)",
              border: "1px solid var(--color-border-gold)",
            }}
          >
            <button
              onClick={() => onTab("trip")}
              aria-label="View your trip plan"
              className="w-full px-5 py-4 flex items-center justify-between"
            >
              <div>
                <p
                  className="text-[11px] tracking-[0.14em] uppercase mb-1 text-left"
                  style={{
                    fontFamily: "var(--font-display)",
                    color: "var(--color-gold)",
                    fontWeight: 600,
                  }}
                >
                  Your trip
                </p>
                <p className="text-sm opacity-70">
                  {tripCount} {tripCount === 1 ? "experience" : "experiences"}{" "}
                  saved
                </p>
              </div>
              <span style={{ color: "var(--color-gold)" }}>
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </span>
            </button>
            <a
              href={`https://wa.me/34644075065?text=${encodeURIComponent("Hi! I'm interested in booking experiences in Mallorca. Can you check availability?")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 mx-5 mb-4 py-3 rounded-xl text-[13px] font-bold transition-transform active:scale-[0.97]"
              style={{
                fontFamily: "var(--font-display)",
                background: "#25D366",
                color: "#fff",
              }}
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="#fff"
              >
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                <path d="M12 0C5.373 0 0 5.373 0 12c0 2.625.846 5.059 2.284 7.034L.789 23.492a.5.5 0 00.609.609l4.458-1.495A11.952 11.952 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-2.37 0-4.567-.807-6.303-2.164l-.44-.347-3.198 1.072 1.072-3.198-.347-.44A9.955 9.955 0 012 12C2 6.486 6.486 2 12 2s10 4.486 10 10-4.486 10-10 10z" />
              </svg>
              Request Availability
            </a>
          </div>
        </div>
      )}

      <div className="h-8 md:h-16" />
    </>
  );
}
