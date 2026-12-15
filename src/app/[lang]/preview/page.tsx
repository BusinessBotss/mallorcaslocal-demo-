"use client";

import { useReview } from "@/components/layout/CedeReview";
import { CedePlanner } from "./CedePlanner";
import { useState, useCallback, useEffect, useRef } from "react";
import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { getVenue } from "@/lib/preview-data";
import { TransitionPanel } from "@/components/motion-primitives/transition-panel";
import { VenueSheet } from "@/components/preview/VenueSheet";
import { BottomNav } from "@/components/preview/BottomNav";
import { type Tab, loadTrip, saveTrip } from "@/components/preview/types";
import { TodayScreen } from "./screens/TodayScreen";
import { ExploreScreen } from "./screens/ExploreScreen";
import { TripScreen } from "./screens/TripScreen";
import { GroupsScreen } from "./screens/GroupsScreen";

const TAB_INDEX: Record<Tab, number> = {
  today: 0,
  explore: 1,
  trip: 2,
  groups: 3,
};

const TAB_LABELS: { id: Tab; label: string }[] = [
  { id: "today", label: "Today" },
  { id: "explore", label: "Explore" },
  { id: "trip", label: "My Trip" },
  { id: "groups", label: "Groups" },
];

export default function PreviewPage() {
  const {active, trip} = useReview();
  return active ? <CedePlanner key={String(trip)} itinerary={trip} /> : <LegacyPreview />;
}

function LegacyPreview() {
  const [tab, setTab] = useState<Tab>("today");
  const [trip, setTrip] = useState<string[]>([]);
  const [sheet, setSheet] = useState<string | null>(null);
  const [filter, setFilter] = useState("all");
  const [toast, setToast] = useState("");
  const scrollRef = useRef<HTMLElement>(null);

  useEffect(() => {
    setTrip(loadTrip());
    if (window.location.hash === "#groups") setTab("groups");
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
    <div data-legacy-preview className="relative min-h-dvh bg-[var(--color-bg)]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:z-[100] focus:top-2 focus:left-2 focus:px-4 focus:py-2 focus:rounded-lg focus:text-sm focus:font-semibold"
        style={{ background: "var(--color-gold)", color: "var(--color-bg)", fontFamily: "var(--font-display)" }}
      >
        Skip to content
      </a>
      {/* Desktop top nav */}
      <nav
        role="tablist"
        aria-label="Main navigation"
        className="hidden md:flex sticky top-0 z-50 items-center justify-between px-8 lg:px-12 h-16"
        style={{
          background: "rgba(10,10,10,0.88)",
          backdropFilter: "blur(24px)",
          WebkitBackdropFilter: "blur(24px)",
          borderBottom: "1px solid var(--color-border)",
        }}
      >
        <span
          className="text-xs tracking-[0.2em] uppercase"
          style={{
            fontFamily: "var(--font-display)",
            color: "var(--color-gold)",
            fontWeight: 600,
          }}
        >
          Mallorca as Local
        </span>
        <div className="flex items-center gap-1">
          {TAB_LABELS.map((item) => {
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                role="tab"
                aria-selected={active}
                aria-label={item.label}
                onClick={() => switchTab(item.id)}
                className="relative px-5 py-2 text-[13px] font-semibold tracking-wide transition-colors duration-200"
                style={{
                  fontFamily: "var(--font-display)",
                  color: active
                    ? "var(--color-gold)"
                    : "var(--color-text-muted)",
                }}
              >
                {item.label}
                {active && (
                  <motion.span
                    layoutId="desktop-tab-indicator"
                    className="absolute bottom-0 left-2 right-2 h-[2px] rounded-full"
                    style={{ background: "var(--color-gold)" }}
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}
                {item.id === "trip" && trip.length > 0 && (
                  <span
                    className="ml-1.5 inline-flex items-center justify-center min-w-[18px] h-[18px] px-1 rounded-full text-[10px] font-bold leading-none"
                    style={{
                      background: "var(--color-gold)",
                      color: "var(--color-bg)",
                    }}
                  >
                    {trip.length > 9 ? "9+" : trip.length}
                  </span>
                )}
              </button>
            );
          })}
        </div>
        <Link
          href="/en/partners"
          className="text-[12px] font-semibold tracking-wide transition-colors duration-200 hover:opacity-80"
          style={{
            fontFamily: "var(--font-display)",
            color: "var(--color-text-muted)",
          }}
        >
          For Partners
        </Link>
      </nav>

      {/* Content area */}
      <main
        id="main-content"
        ref={scrollRef}
        className="md:overflow-visible overflow-y-auto overflow-x-hidden"
        style={{ scrollbarWidth: "none" }}
      >
        <div className="max-w-[1200px] mx-auto">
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
      </main>

      {/* Mobile bottom nav */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-50">
        <BottomNav tab={tab} setTab={switchTab} tripCount={trip.length} />
      </div>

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

      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed top-4 md:top-20 left-1/2 -translate-x-1/2 z-[200] px-5 py-2.5 rounded-full text-sm font-semibold pointer-events-none"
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

      {/* Mobile bottom padding for nav */}
      <div className="md:hidden h-16" />
    </div>
  );
}
