"use client";

import { motion } from "motion/react";
import { TextEffect } from "@/components/motion-primitives/text-effect";
import { TextShimmer } from "@/components/motion-primitives/text-shimmer";
import { AnimatedGroup } from "@/components/motion-primitives/animated-group";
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
      {/* Hero */}
      <div className="relative h-[560px]">
        <img
          src={img(HERO_IMG, 960, 1120)}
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
        <div className="absolute top-0 left-0 right-0 px-5 pt-[max(16px,env(safe-area-inset-top,16px))] flex justify-between items-center">
          <TextShimmer
            duration={3}
            spread={2}
            className="text-xs tracking-[0.2em] uppercase [--base-color:var(--color-gold)] [--base-gradient-color:#e8d5a8]"
            as="p"
          >
            Mallorca as Local
          </TextShimmer>
        </div>
        <div className="absolute bottom-12 left-5 right-5">
          <TextEffect
            per="word"
            preset="fade-in-blur"
            speedReveal={1.1}
            delay={0.2}
            className="text-[46px] leading-[0.96] tracking-[-0.04em] mb-4"
            as="h1"
            style={{ fontFamily: "var(--font-display)", fontWeight: 200 }}
          >
            Discover more. Plan less.
          </TextEffect>
          <motion.div
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 1 }}
            transition={{ delay: 0.7, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="h-px w-12 mb-3 origin-left"
            style={{ background: "var(--color-gold)" }}
          />
          <motion.p
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 0.5, y: 0 }}
            transition={{ delay: 0.9, duration: 0.6 }}
            className="text-[13px] tracking-[0.02em]"
            style={{ fontFamily: "var(--font-body)" }}
          >
            Magaluf, Mallorca
          </motion.p>
        </div>
      </div>

      {/* Discovery intents */}
      <div className="px-5 pt-16 pb-2">
        <SectionHeader label="What are you looking for?" />
        <AnimatedGroup
          preset="blur-slide"
          className="grid grid-cols-2 gap-3"
        >
          {DISCOVERY_INTENTS.map((intent) => (
            <button
              key={intent.id}
              onClick={() => onTab("explore")}
              className="relative h-[150px] rounded-2xl overflow-hidden group text-left"
            >
              <img
                src={img(intent.image, 400, 300)}
                alt={intent.label}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-active:scale-105"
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

      {/* Featured — Carousel */}
      <div className="pt-20 pb-2">
        <div className="px-5 mb-5">
          <SectionHeader
            label="Featured"
            action="See all"
            onAction={() => onTab("explore")}
          />
        </div>
        <div className="px-5">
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
      </div>

      {/* Tonight editorial */}
      <div className="px-5 pt-20 pb-2">
        <SectionHeader label="Tonight" />
        <EditorialFeature
          venue={getVenue("bcm-nightlife")!}
          headline="Where the night begins"
          onTap={() => onVenue("bcm-nightlife")}
        />
        <div className="grid grid-cols-2 gap-3 mt-4">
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

      {/* Hidden Gems — editorial section */}
      <div className="px-5 pt-20 pb-2">
        <SectionHeader label="Hidden Gems" />
        <p
          className="text-[13px] opacity-40 -mt-3 mb-6 leading-relaxed"
          style={{ fontFamily: "var(--font-body)" }}
        >
          Beyond the tourist trail — places locals love
        </p>
        <div className="space-y-3">
          {hiddenGems.map((gem, i) => (
            <div
              key={gem.slug}
              className="relative rounded-2xl overflow-hidden group"
              style={{ height: i === 0 ? 240 : 180 }}
            >
              <img
                src={img(gem.image, 800, i === 0 ? 480 : 360)}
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
      </div>

      {/* Groups CTA */}
      <div className="px-5 pt-20 pb-2">
        <SectionHeader label="Group trips" />
        <button
          onClick={() => onTab("groups")}
          className="relative w-full h-[240px] rounded-2xl overflow-hidden text-left group"
        >
          <img
            src={img("v1774107981/6_iivrjt.png", 800, 480)}
            alt="Group celebrations"
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-active:scale-105"
            loading="lazy"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(to top, rgba(0,0,0,0.88) 0%, rgba(0,0,0,0.3) 50%, transparent 100%)",
            }}
          />
          <div className="absolute bottom-6 left-5 right-5">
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
              className="text-[26px] tracking-[-0.03em] text-white leading-tight"
              style={{ fontFamily: "var(--font-display)", fontWeight: 200 }}
            >
              Plan your perfect weekend
            </h3>
          </div>
        </button>
      </div>

      {/* Trip summary nudge */}
      {tripCount > 0 && (
        <div className="px-5 pt-20 pb-2">
          <button
            onClick={() => onTab("trip")}
            className="w-full px-5 py-4 rounded-2xl flex items-center justify-between"
            style={{
              background: "var(--color-bg-elevated)",
              border: "1px solid var(--color-border-gold)",
            }}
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
        </div>
      )}

      <div className="h-8" />
    </>
  );
}
