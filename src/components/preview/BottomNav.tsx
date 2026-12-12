"use client";

import type { ReactNode } from "react";
import type { Tab } from "./types";

const NAV_ITEMS: {
  id: Tab;
  label: string;
  icon: (a: boolean) => ReactNode;
}[] = [
  {
    id: "today",
    label: "Today",
    icon: (a) => (
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill={a ? "currentColor" : "none"}
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32l1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41m11.32-11.32l1.41-1.41" />
      </svg>
    ),
  },
  {
    id: "explore",
    label: "Explore",
    icon: (a) => (
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={a ? "2" : "1.8"}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="11" cy="11" r="8" />
        <path d="M21 21l-4.35-4.35" />
      </svg>
    ),
  },
  {
    id: "trip",
    label: "My Trip",
    icon: (a) => (
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill={a ? "currentColor" : "none"}
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0116 0z" />
        <circle cx="12" cy="10" r="3" />
      </svg>
    ),
  },
  {
    id: "groups",
    label: "Groups",
    icon: (a) => (
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={a ? "2" : "1.8"}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4-4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" />
      </svg>
    ),
  },
];

export function BottomNav({
  tab,
  setTab,
  tripCount,
}: {
  tab: Tab;
  setTab: (t: Tab) => void;
  tripCount: number;
}) {
  return (
    <nav
      role="tablist"
      aria-label="Main navigation"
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
      {NAV_ITEMS.map((item) => {
        const active = tab === item.id;
        return (
          <button
            key={item.id}
            role="tab"
            aria-selected={active}
            aria-label={item.label}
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
            {active && (
              <span
                className="absolute top-0 left-1/2 -translate-x-1/2 w-5 h-[2px] rounded-full"
                style={{ background: "var(--color-gold)" }}
              />
            )}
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
