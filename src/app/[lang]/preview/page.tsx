"use client";

import { useState, useCallback, useEffect, useRef, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  VENUES,
  CATEGORIES,
  DISCOVERY_INTENTS,
  img,
  getVenuesByCategory,
  getFeatured,
  getGroupFriendly,
  getVenue,
  type PreviewVenue,
} from "@/lib/preview-data";
import { WHATSAPP_BASE_URL } from "@/lib/constants";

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
import { TransitionPanel } from "@/components/motion-primitives/transition-panel";
import { Magnetic } from "@/components/motion-primitives/magnetic";
import { ScrollProgress } from "@/components/motion-primitives/scroll-progress";

const STORAGE_KEY = "mal-preview-trip";
const HERO_IMG = "v1774300396/28_dwfybr.png";

type Tab = "today" | "explore" | "trip" | "groups";

function loadTrip(): string[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch {}
  return [];
}

function saveTrip(slugs: string[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(slugs));
  } catch {}
}

function waLink(msg: string) {
  return `${WHATSAPP_BASE_URL}?text=${encodeURIComponent(msg)}`;
}

const TAB_INDEX: Record<Tab, number> = {
  today: 0,
  explore: 1,
  trip: 2,
  groups: 3,
};

const WHATSAPP_SVG = (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
    <path d="M12 0C5.373 0 0 5.373 0 12c0 2.625.846 5.059 2.284 7.034L.789 23.492a.5.5 0 00.611.611l4.458-1.495A11.952 11.952 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-2.293 0-4.408-.764-6.108-2.052l-.424-.334-2.635.883.883-2.635-.334-.424A9.935 9.935 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z" />
  </svg>
);

export default function PreviewPage() {
  const [tab, setTab] = useState<Tab>("today");
  const [trip, setTrip] = useState<string[]>([]);
  const [sheet, setSheet] = useState<string | null>(null);
  const [filter, setFilter] = useState("all");
  const [toast, setToast] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setTrip(loadTrip());
  }, []);

  const notify = useCallback((msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(""), 2200);
  }, []);

  const toggle = useCallback(
    (slug: string) => {
      setTrip((prev) => {
        const next = prev.includes(slug)
          ? prev.filter((s) => s !== slug)
          : [...prev, slug];
        saveTrip(next);
        notify(next.includes(slug) ? "Added to your trip" : "Removed");
        return next;
      });
    },
    [notify]
  );

  const switchTab = useCallback((t: Tab) => {
    setTab(t);
    scrollRef.current?.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  const inTrip = useCallback(
    (slug: string) => trip.includes(slug),
    [trip]
  );

  const sheetVenue = sheet ? getVenue(sheet) : null;

  return (
    <div className="relative mx-auto max-w-[480px] h-dvh flex flex-col overflow-hidden bg-[var(--color-bg)]">
      {/* Scroll progress */}
      <div className="fixed top-0 left-0 right-0 z-50 mx-auto max-w-[480px]">
        <ScrollProgress
          className="h-[2px] bg-[var(--color-gold)]"
          containerRef={scrollRef}
        />
      </div>

      {/* Scrollable content with TransitionPanel */}
      <div
        ref={scrollRef}
        className="flex-1 overflow-y-auto overflow-x-hidden"
        style={{ scrollbarWidth: "none" }}
      >
        <TransitionPanel
          activeIndex={TAB_INDEX[tab]}
          transition={{ duration: 0.3, ease: "easeInOut" }}
          variants={{
            enter: { opacity: 0, filter: "blur(4px)" },
            center: { opacity: 1, filter: "blur(0px)" },
            exit: { opacity: 0, filter: "blur(4px)" },
          }}
        >
          <TodayScreen
            onVenue={setSheet}
            onTab={switchTab}
            inTrip={inTrip}
            toggle={toggle}
            tripCount={trip.length}
          />
          <ExploreScreen
            filter={filter}
            setFilter={setFilter}
            onVenue={setSheet}
            inTrip={inTrip}
            toggle={toggle}
          />
          <TripScreen
            trip={trip}
            setTrip={setTrip}
            toggle={toggle}
            onVenue={setSheet}
          />
          <GroupsScreen
            onVenue={setSheet}
            onTab={switchTab}
            inTrip={inTrip}
            toggle={toggle}
          />
        </TransitionPanel>
      </div>

      {/* Bottom nav */}
      <BottomNav tab={tab} setTab={switchTab} tripCount={trip.length} />

      {/* Venue detail sheet */}
      <AnimatePresence>
        {sheetVenue && (
          <VenueSheet
            venue={sheetVenue}
            inTrip={inTrip(sheetVenue.slug)}
            onToggle={() => toggle(sheetVenue.slug)}
            onClose={() => setSheet(null)}
          />
        )}
      </AnimatePresence>

      {/* Toast */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed top-12 left-1/2 -translate-x-1/2 z-[200] px-5 py-2.5 rounded-full text-sm font-semibold pointer-events-none"
            style={{
              fontFamily: "var(--font-display)",
              background: "var(--color-bg-elevated)",
              border: "1px solid var(--color-border)",
            }}
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ═══════════════════════════════════════════
   TODAY SCREEN
   ═══════════════════════════════════════════ */

function TodayScreen({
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

  return (
    <>
      {/* Hero */}
      <div className="relative h-[540px]">
        <img
          src={img(HERO_IMG, 960, 1080)}
          alt="Mediterranean coastline at golden hour"
          className="absolute inset-0 w-full h-full object-cover"
          style={{ objectPosition: "center 30%" }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, rgba(5,5,5,0.25) 0%, rgba(5,5,5,0.08) 35%, rgba(5,5,5,0.6) 70%, var(--color-bg) 100%)",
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
        <div className="absolute bottom-10 left-5 right-5">
          <TextEffect
            per="word"
            preset="fade-in-blur"
            speedReveal={1.1}
            delay={0.2}
            className="text-[44px] leading-[1.0] tracking-[-0.04em] mb-3"
            as="h1"
            style={{ fontFamily: "var(--font-display)", fontWeight: 200 }}
          >
            Discover more. Plan less.
          </TextEffect>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            transition={{ delay: 0.8, duration: 0.6 }}
            className="text-sm tracking-wide"
            style={{ fontFamily: "var(--font-body)" }}
          >
            Magaluf — December — Golden hour at 17:42
          </motion.p>
        </div>
      </div>

      {/* Discovery intents */}
      <InView
        variants={{
          hidden: { opacity: 0, y: 20 },
          visible: { opacity: 1, y: 0 },
        }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        viewOptions={{ once: true, margin: "-40px" }}
      >
        <div className="px-5 pt-14 pb-2">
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
      </InView>

      {/* Featured — Carousel */}
      <InView
        variants={{
          hidden: { opacity: 0, y: 20 },
          visible: { opacity: 1, y: 0 },
        }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        viewOptions={{ once: true, margin: "-40px" }}
      >
        <div className="pt-14 pb-2">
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
      </InView>

      {/* Tonight editorial */}
      <InView
        variants={{
          hidden: { opacity: 0, y: 20 },
          visible: { opacity: 1, y: 0 },
        }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        viewOptions={{ once: true, margin: "-40px" }}
      >
        <div className="px-5 pt-14 pb-2">
          <SectionHeader label="Tonight" />
          <EditorialFeature
            venue={getVenue("bcm-nightlife")!}
            headline="Where the night begins"
            onTap={() => onVenue("bcm-nightlife")}
          />
          <AnimatedGroup
            preset="blur-slide"
            className="grid grid-cols-2 gap-3 mt-4"
          >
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
          </AnimatedGroup>
        </div>
      </InView>

      {/* Groups CTA */}
      <InView
        variants={{
          hidden: { opacity: 0, y: 20 },
          visible: { opacity: 1, y: 0 },
        }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        viewOptions={{ once: true, margin: "-40px" }}
      >
        <div className="px-5 pt-14 pb-2">
          <SectionHeader label="Group trips" />
          <button
            onClick={() => onTab("groups")}
            className="relative w-full h-[220px] rounded-2xl overflow-hidden text-left group"
          >
            <img
              src={img("v1774107981/6_iivrjt.png", 800, 440)}
              alt="Group celebrations"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-active:scale-105"
              loading="lazy"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.3) 50%, transparent 100%)",
              }}
            />
            <div className="absolute bottom-5 left-5 right-5">
              <p
                className="text-[11px] tracking-[0.14em] uppercase mb-2"
                style={{
                  fontFamily: "var(--font-display)",
                  color: "var(--color-gold)",
                  fontWeight: 600,
                }}
              >
                Stag / Hen / Birthdays
              </p>
              <h3
                className="text-[24px] font-bold text-white tracking-tight leading-tight"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Plan your perfect weekend
              </h3>
            </div>
          </button>
        </div>
      </InView>

      {/* Trip summary nudge */}
      {tripCount > 0 && (
        <InView
          variants={{
            hidden: { opacity: 0, y: 20 },
            visible: { opacity: 1, y: 0 },
          }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          viewOptions={{ once: true }}
        >
          <div className="px-5 pt-14 pb-2">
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
              <span className="text-xl" style={{ color: "var(--color-gold)" }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </span>
            </button>
          </div>
        </InView>
      )}

      <div className="h-8" />
    </>
  );
}

/* ═══════════════════════════════════════════
   EXPLORE SCREEN
   ═══════════════════════════════════════════ */

function ExploreScreen({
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
    <div className="pt-[max(16px,env(safe-area-inset-top,16px))]">
      <div className="px-5 pt-4 pb-5">
        <TextEffect
          per="word"
          preset="fade-in-blur"
          speedReveal={1.2}
          className="text-[32px] tracking-[-0.03em] leading-tight mb-1"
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
        className="flex gap-2 px-5 pb-5 overflow-x-auto"
        style={{ scrollbarWidth: "none" }}
      >
        {CATEGORIES.map((c) => (
          <button
            key={c.id}
            onClick={() => setFilter(c.id)}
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

      {/* Venue grid */}
      <AnimatedGroup
        key={filter}
        preset="blur-slide"
        className="px-5 pb-8 grid grid-cols-2 gap-3"
      >
        {venues.map((v, i) => (
          <div
            key={v.slug}
            className={i === 0 ? "col-span-2" : ""}
          >
            <ExperienceCard
              venue={v}
              aspect={i === 0 ? "16/9" : "3/4"}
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

/* ═══════════════════════════════════════════
   MY TRIP SCREEN
   ═══════════════════════════════════════════ */

function TripScreen({
  trip,
  setTrip,
  toggle,
  onVenue,
}: {
  trip: string[];
  setTrip: (t: string[]) => void;
  toggle: (s: string) => void;
  onVenue: (s: string) => void;
}) {
  const venues = trip.map(getVenue).filter(Boolean) as PreviewVenue[];

  const clearAll = () => {
    setTrip([]);
    saveTrip([]);
  };

  const shareTrip = () => {
    const text =
      "My Mallorca Trip\n\n" +
      venues.map((v, i) => `${i + 1}. ${v.name} - ${v.location}`).join("\n") +
      "\n\nPlanned with Mallorca as Local";
    if (navigator.share) {
      navigator.share({ title: "My Mallorca Trip", text }).catch(() => {});
    } else {
      navigator.clipboard.writeText(text).catch(() => {});
    }
  };

  const whatsappMsg =
    "Hi! Here's my Mallorca plan:\n\n" +
    venues.map((v, i) => `${i + 1}. ${v.name}`).join("\n") +
    "\n\nPlease help me arrange these experiences!";

  return (
    <div className="pt-[max(16px,env(safe-area-inset-top,16px))]">
      <div className="px-5 pt-4 pb-2 flex items-start justify-between">
        <div>
          <TextEffect
            per="word"
            preset="fade-in-blur"
            speedReveal={1.2}
            className="text-[32px] tracking-[-0.03em] leading-tight mb-1"
            as="h1"
            style={{ fontFamily: "var(--font-display)", fontWeight: 800 }}
          >
            My Trip
          </TextEffect>
          <p
            className="text-sm opacity-50"
            style={{ fontFamily: "var(--font-body)" }}
          >
            {venues.length
              ? `${venues.length} ${venues.length === 1 ? "experience" : "experiences"}`
              : "Start adding experiences"}
          </p>
        </div>
        {venues.length > 0 && (
          <div className="flex gap-2 mt-1">
            <button
              onClick={shareTrip}
              className="p-2 rounded-xl"
              style={{
                background: "var(--color-bg-elevated)",
                border: "1px solid var(--color-border)",
              }}
              aria-label="Share trip"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 12v8a2 2 0 002 2h12a2 2 0 002-2v-8M16 6l-4-4-4 4M12 2v13" />
              </svg>
            </button>
            <button
              onClick={clearAll}
              className="p-2 rounded-xl"
              style={{
                background: "var(--color-bg-elevated)",
                border: "1px solid var(--color-border)",
              }}
              aria-label="Clear trip"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 6h18M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2" />
              </svg>
            </button>
          </div>
        )}
      </div>

      {venues.length === 0 ? (
        <div className="text-center px-8 pt-20 pb-12">
          <div className="mb-6 opacity-15">
            <svg
              width="56"
              height="56"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="mx-auto"
            >
              <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0116 0z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
          </div>
          <h3
            className="text-xl font-bold mb-2"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Your trip awaits
          </h3>
          <p
            className="text-sm opacity-50 mb-6 max-w-[260px] mx-auto leading-relaxed"
            style={{ fontFamily: "var(--font-body)" }}
          >
            Explore venues and add experiences to build your Mallorca itinerary
          </p>
        </div>
      ) : (
        <div className="px-5 py-4">
          <AnimatedGroup
            preset="slide"
            className="rounded-2xl overflow-hidden mb-5"
          >
            <div
              style={{
                background: "var(--color-bg-elevated)",
                border: "1px solid var(--color-border)",
                borderRadius: "var(--radius-md)",
              }}
            >
              {venues.map((v, i) => (
                <div
                  key={v.slug}
                  className="flex items-center gap-3.5 px-4 py-3"
                  style={{
                    borderBottom:
                      i < venues.length - 1
                        ? "1px solid var(--color-border)"
                        : "none",
                  }}
                >
                  <button
                    onClick={() => onVenue(v.slug)}
                    className="w-12 h-12 rounded-xl overflow-hidden flex-shrink-0"
                  >
                    <img
                      src={img(v.image, 120, 120)}
                      alt={v.name}
                      className="w-full h-full object-cover"
                    />
                  </button>
                  <button
                    onClick={() => onVenue(v.slug)}
                    className="flex-1 min-w-0 text-left"
                  >
                    <p
                      className="text-[13px] font-bold truncate"
                      style={{ fontFamily: "var(--font-display)" }}
                    >
                      {v.name}
                    </p>
                    <p className="text-[11px] opacity-50">{v.location}</p>
                  </button>
                  <span
                    className="text-[9px] font-semibold tracking-wider uppercase px-2 py-1 rounded-full flex-shrink-0"
                    style={{
                      fontFamily: "var(--font-display)",
                      background: "var(--color-gold-muted)",
                      color: "var(--color-gold)",
                    }}
                  >
                    On request
                  </span>
                  <button
                    onClick={() => toggle(v.slug)}
                    className="p-1.5 opacity-30 hover:opacity-60 transition-opacity"
                    aria-label={`Remove ${v.name}`}
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <path d="M18 6L6 18M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              ))}
            </div>
          </AnimatedGroup>

          {/* WhatsApp CTA */}
          <Magnetic intensity={0.15} range={120}>
            <a
              href={waLink(whatsappMsg)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2.5 w-full py-4 rounded-2xl text-[14px] font-bold transition-transform active:scale-[0.97]"
              style={{
                fontFamily: "var(--font-display)",
                background: "#25D366",
                color: "#fff",
              }}
            >
              {WHATSAPP_SVG}
              Request via WhatsApp
            </a>
          </Magnetic>
          <p
            className="text-center text-[11px] opacity-30 mt-3"
            style={{ fontFamily: "var(--font-body)" }}
          >
            Availability and pricing confirmed upon response. This is not a
            confirmed booking.
          </p>
        </div>
      )}
    </div>
  );
}

/* ═══════════════════════════════════════════
   GROUPS SCREEN
   ═══════════════════════════════════════════ */

function GroupsScreen({
  onVenue,
  onTab,
  inTrip,
  toggle,
}: {
  onVenue: (s: string) => void;
  onTab: (t: Tab) => void;
  inTrip: (s: string) => boolean;
  toggle: (s: string) => void;
}) {
  const groupVenues = getGroupFriendly();

  return (
    <>
      {/* Groups hero */}
      <div className="relative h-[420px]">
        <img
          src={img("v1774107981/6_iivrjt.png", 960, 840)}
          alt="Group celebrations on the Mediterranean"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, rgba(5,5,5,0.4) 0%, rgba(5,5,5,0.15) 35%, rgba(5,5,5,0.7) 75%, var(--color-bg) 100%)",
          }}
        />
        <div className="absolute bottom-8 left-5 right-5">
          <TextShimmer
            duration={3}
            spread={2}
            className="text-[11px] tracking-[0.14em] uppercase mb-3 [--base-color:var(--color-gold)] [--base-gradient-color:#e8d5a8] font-semibold"
            as="p"
          >
            Stag / Hen / Birthdays / Corporate
          </TextShimmer>
          <TextEffect
            per="word"
            preset="fade-in-blur"
            speedReveal={1.1}
            delay={0.15}
            className="text-[38px] leading-[1.02] tracking-[-0.04em]"
            as="h1"
            style={{ fontFamily: "var(--font-display)", fontWeight: 200 }}
          >
            Your perfect weekend starts here
          </TextEffect>
        </div>
      </div>

      <div className="px-5">
        {/* How it works */}
        <InView
          variants={{
            hidden: { opacity: 0, y: 16 },
            visible: { opacity: 1, y: 0 },
          }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          viewOptions={{ once: true }}
        >
          <div className="flex gap-0 py-10">
            {["Discover", "Select", "Plan", "Request"].map((step, i) => (
              <div key={step} className="flex-1 text-center">
                <div
                  className="w-7 h-7 rounded-full flex items-center justify-center mx-auto mb-2 text-[11px] font-bold"
                  style={{
                    fontFamily: "var(--font-display)",
                    background: "var(--color-gold)",
                    color: "var(--color-bg)",
                  }}
                >
                  {i + 1}
                </div>
                <p
                  className="text-[11px] font-semibold"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {step}
                </p>
              </div>
            ))}
          </div>
        </InView>

        {/* Group activities grid */}
        <SectionHeader label="Activities" />
        <AnimatedGroup
          preset="blur-slide"
          className="grid grid-cols-2 gap-3 pb-6"
        >
          {groupVenues.slice(0, 6).map((v) => (
            <ExperienceCard
              key={v.slug}
              venue={v}
              aspect="3/4"
              onTap={() => onVenue(v.slug)}
              inTrip={inTrip(v.slug)}
              onToggle={() => toggle(v.slug)}
            />
          ))}
        </AnimatedGroup>

        {/* More for your group */}
        {groupVenues.length > 6 && (
          <InView
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0 },
            }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            viewOptions={{ once: true, margin: "-40px" }}
          >
            <div className="pt-6">
              <SectionHeader label="More for your group" />
              <div
                className="flex gap-3 overflow-x-auto pb-6"
                style={{ scrollbarWidth: "none" }}
              >
                {groupVenues.slice(6).map((v) => (
                  <div key={v.slug} className="flex-shrink-0 w-[200px]">
                    <ExperienceCard
                      venue={v}
                      aspect="4/5"
                      compact
                      onTap={() => onVenue(v.slug)}
                      inTrip={inTrip(v.slug)}
                      onToggle={() => toggle(v.slug)}
                    />
                  </div>
                ))}
              </div>
            </div>
          </InView>
        )}

        {/* WhatsApp Group CTA */}
        <div className="pb-8">
          <Magnetic intensity={0.15} range={120}>
            <a
              href={waLink(
                "Hi! I'm planning a group trip to Mallorca. Can you help with activities and availability?"
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2.5 w-full py-4 rounded-2xl text-[14px] font-bold transition-transform active:scale-[0.97]"
              style={{
                fontFamily: "var(--font-display)",
                background: "#25D366",
                color: "#fff",
              }}
            >
              {WHATSAPP_SVG}
              Request Group Package
            </a>
          </Magnetic>
          <p
            className="text-center text-[11px] opacity-30 mt-3"
            style={{ fontFamily: "var(--font-body)" }}
          >
            Availability and pricing confirmed upon response.
            This is not a confirmed booking.
          </p>
        </div>
      </div>
    </>
  );
}

/* ═══════════════════════════════════════════
   COMPOSABLE PRIMITIVES
   ═══════════════════════════════════════════ */

function SectionHeader({
  label,
  action,
  onAction,
}: {
  label: string;
  action?: string;
  onAction?: () => void;
}) {
  return (
    <div className="flex items-baseline justify-between mb-5">
      <h2
        className="text-[11px] font-semibold tracking-[0.14em] uppercase"
        style={{
          fontFamily: "var(--font-display)",
          color: "var(--color-text-muted)",
        }}
      >
        {label}
      </h2>
      {action && onAction && (
        <button
          onClick={onAction}
          className="text-[12px] font-semibold"
          style={{
            fontFamily: "var(--font-display)",
            color: "var(--color-gold)",
          }}
        >
          {action}
        </button>
      )}
    </div>
  );
}

function ExperienceCard({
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
      className="relative rounded-2xl overflow-hidden group cursor-pointer"
      style={{ aspectRatio: aspect }}
    >
      <button onClick={onTap} className="absolute inset-0 w-full h-full">
        <img
          src={img(venue.image, w, h)}
          alt={venue.name}
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-active:scale-[1.03]"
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
        <p
          className={`font-bold text-white tracking-tight leading-tight ${compact ? "text-[14px]" : "text-[16px]"}`}
          style={{ fontFamily: "var(--font-display)" }}
        >
          {venue.name}
        </p>
        {!compact && (
          <p
            className="text-[12px] opacity-60 mt-0.5"
            style={{ fontFamily: "var(--font-body)" }}
          >
            {venue.tagline}
          </p>
        )}
      </div>
    </div>
  );
}

function EditorialFeature({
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
      className="relative w-full h-[280px] rounded-2xl overflow-hidden text-left group"
    >
      <img
        src={img(venue.image, 800, 560)}
        alt={venue.name}
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-active:scale-[1.03]"
        loading="lazy"
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to top, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.4) 45%, rgba(0,0,0,0.15) 100%)",
        }}
      />
      <div className="absolute bottom-5 left-5 right-5">
        <p
          className="text-[11px] tracking-[0.14em] uppercase mb-2"
          style={{
            fontFamily: "var(--font-display)",
            color: "var(--color-gold)",
            fontWeight: 600,
          }}
        >
          On request
        </p>
        <h3
          className="text-[24px] font-bold text-white tracking-tight leading-tight"
          style={{ fontFamily: "var(--font-display)" }}
        >
          {headline}
        </h3>
        <p
          className="text-[13px] opacity-50 mt-1"
          style={{ fontFamily: "var(--font-body)" }}
        >
          {venue.name}
        </p>
      </div>
    </button>
  );
}

/* ═══════════════════════════════════════════
   VENUE DETAIL SHEET
   ═══════════════════════════════════════════ */

function VenueSheet({
  venue,
  inTrip,
  onToggle,
  onClose,
}: {
  venue: PreviewVenue;
  inTrip: boolean;
  onToggle: () => void;
  onClose: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="fixed inset-0 z-[100] flex items-end justify-center"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="absolute inset-0"
        style={{ background: "rgba(0,0,0,0.6)" }}
      />
      <motion.div
        initial={{ y: "100%" }}
        animate={{ y: 0 }}
        exit={{ y: "100%" }}
        transition={{ type: "spring", damping: 28, stiffness: 300 }}
        className="relative w-full max-w-[480px] max-h-[88vh] overflow-y-auto rounded-t-[22px]"
        style={{
          background: "var(--color-bg-elevated)",
        }}
      >
        {/* Handle */}
        <div
          className="sticky top-0 z-10 pt-2.5 pb-1 flex justify-center"
          style={{ background: "var(--color-bg-elevated)" }}
        >
          <div
            className="w-9 h-1 rounded-full"
            style={{ background: "rgba(255,255,255,0.15)" }}
          />
        </div>

        {/* Hero image */}
        <div className="relative h-[280px]">
          <img
            src={img(venue.image, 960, 560)}
            alt={venue.name}
            className="w-full h-full object-cover"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(to top, var(--color-bg-elevated) 0%, rgba(20,20,20,0.3) 50%, transparent 100%)",
            }}
          />
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-8 h-8 rounded-full flex items-center justify-center"
            style={{
              background: "rgba(0,0,0,0.4)",
              backdropFilter: "blur(8px)",
            }}
            aria-label="Close"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.5">
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Content */}
        <div className="px-5 pb-8 -mt-8 relative">
          <span
            className="inline-flex text-[10px] font-bold tracking-wider uppercase px-2.5 py-1 rounded-full mb-4"
            style={{
              fontFamily: "var(--font-display)",
              background: "var(--color-gold-muted)",
              color: "var(--color-gold)",
            }}
          >
            On request
          </span>

          <h2
            className="text-[26px] font-bold tracking-tight leading-tight mb-1"
            style={{ fontFamily: "var(--font-display)" }}
          >
            {venue.name}
          </h2>
          <p
            className="text-sm opacity-50 mb-5"
            style={{ fontFamily: "var(--font-body)" }}
          >
            {venue.location}
          </p>

          <p
            className="text-[15px] leading-relaxed opacity-80 mb-6"
            style={{ fontFamily: "var(--font-body)" }}
          >
            {venue.description}
          </p>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-8">
            {venue.tags.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 rounded-full text-[11px] font-medium capitalize"
                style={{
                  background: "var(--color-bg-card)",
                  border: "1px solid var(--color-border)",
                  color: "var(--color-text-secondary)",
                  fontFamily: "var(--font-body)",
                }}
              >
                {tag.replace("-", " ")}
              </span>
            ))}
          </div>

          {/* Actions */}
          <div className="flex gap-3">
            <button
              onClick={onToggle}
              className="flex-1 flex items-center justify-center gap-2 py-3.5 rounded-2xl text-[14px] font-bold transition-all duration-200 active:scale-[0.97]"
              style={{
                fontFamily: "var(--font-display)",
                background: inTrip ? "transparent" : "var(--color-gold)",
                color: inTrip ? "var(--color-gold)" : "var(--color-bg)",
                border: inTrip
                  ? "1px solid var(--color-border-gold)"
                  : "1px solid var(--color-gold)",
              }}
            >
              {inTrip ? (
                <>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2">
                    <path d="M20 6L9 17l-5-5" />
                  </svg>
                  In My Trip
                </>
              ) : (
                <>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M12 5v14M5 12h14" />
                  </svg>
                  Add to Trip
                </>
              )}
            </button>
            <Magnetic intensity={0.2} range={80}>
              <a
                href={waLink(`Hi! I'd like to know about ${venue.name}`)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center w-14 h-14 rounded-2xl transition-transform active:scale-[0.97]"
                style={{ background: "#25D366" }}
                aria-label="Ask via WhatsApp"
              >
                <svg width="22" height="22" viewBox="0 0 24 24" fill="#fff">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                  <path d="M12 0C5.373 0 0 5.373 0 12c0 2.625.846 5.059 2.284 7.034L.789 23.492a.5.5 0 00.611.611l4.458-1.495A11.952 11.952 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-2.293 0-4.408-.764-6.108-2.052l-.424-.334-2.635.883.883-2.635-.334-.424A9.935 9.935 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z" />
                </svg>
              </a>
            </Magnetic>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

/* ═══════════════════════════════════════════
   BOTTOM NAV
   ═══════════════════════════════════════════ */

function BottomNav({
  tab,
  setTab,
  tripCount,
}: {
  tab: Tab;
  setTab: (t: Tab) => void;
  tripCount: number;
}) {
  const items: {
    id: Tab;
    label: string;
    icon: (a: boolean) => ReactNode;
  }[] = [
    {
      id: "today",
      label: "Today",
      icon: (a) => (
        <svg width="22" height="22" viewBox="0 0 24 24" fill={a ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32l1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41m11.32-11.32l1.41-1.41" />
        </svg>
      ),
    },
    {
      id: "explore",
      label: "Explore",
      icon: (a) => (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={a ? "2" : "1.8"} strokeLinecap="round" strokeLinejoin="round">
          <circle cx="11" cy="11" r="8" />
          <path d="M21 21l-4.35-4.35" />
        </svg>
      ),
    },
    {
      id: "trip",
      label: "My Trip",
      icon: (a) => (
        <svg width="22" height="22" viewBox="0 0 24 24" fill={a ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0116 0z" />
          <circle cx="12" cy="10" r="3" />
        </svg>
      ),
    },
    {
      id: "groups",
      label: "Groups",
      icon: (a) => (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={a ? "2" : "1.8"} strokeLinecap="round" strokeLinejoin="round">
          <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4-4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" />
        </svg>
      ),
    },
  ];

  return (
    <nav
      className="flex items-center justify-around flex-shrink-0"
      style={{
        height: 64,
        background: "rgba(5,5,5,0.92)",
        backdropFilter: "blur(28px)",
        WebkitBackdropFilter: "blur(28px)",
        borderTop: "1px solid var(--color-border)",
        paddingBottom: "env(safe-area-inset-bottom, 0px)",
      }}
    >
      {items.map((item) => {
        const active = tab === item.id;
        return (
          <button
            key={item.id}
            onClick={() => setTab(item.id)}
            className="flex flex-col items-center gap-1 py-1.5 px-3 relative"
            style={{
              color: active ? "var(--color-gold)" : "var(--color-text-muted)",
              fontFamily: "var(--font-display)",
              background: "none",
              border: "none",
              transition: "color 0.2s ease",
            }}
          >
            <span className="relative">
              {item.icon(active)}
              {item.id === "trip" && tripCount > 0 && (
                <span
                  className="absolute -top-1 -right-2 min-w-[16px] h-4 px-1 rounded-full flex items-center justify-center text-[10px] font-bold leading-none"
                  style={{
                    background: "var(--color-gold)",
                    color: "var(--color-bg)",
                  }}
                >
                  {tripCount > 9 ? "9+" : tripCount}
                </span>
              )}
            </span>
            <span className="text-[9px] font-semibold tracking-[0.04em]">
              {item.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
}
