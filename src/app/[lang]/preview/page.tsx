"use client";

import { useState, useCallback, useEffect, useRef } from "react";
import { AnimatePresence, motion } from "motion/react";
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
      {/* Scrollable content */}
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

      <BottomNav tab={tab} setTab={switchTab} tripCount={trip.length} />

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
