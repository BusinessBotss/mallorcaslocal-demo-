"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

const STORAGE_KEY = "mal-discovery";

export interface DiscoveryState {
  dates: { arrival: string; departure: string } | null;
  guestCount: string;
  groupType: string;
  referrer: string;
  notes: string;
}

interface DiscoveryContextValue extends DiscoveryState {
  setDates: (d: DiscoveryState["dates"]) => void;
  setGuestCount: (g: string) => void;
  setGroupType: (t: string) => void;
  setReferrer: (r: string) => void;
  setNotes: (n: string) => void;
}

const EMPTY: DiscoveryState = {
  dates: null,
  guestCount: "",
  groupType: "",
  referrer: "",
  notes: "",
};

const DiscoveryContext = createContext<DiscoveryContextValue | null>(null);

function load(): DiscoveryState {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    if (!raw || raw.length > 10_000) return { ...EMPTY };
    const parsed = JSON.parse(raw);
    if (typeof parsed !== "object" || parsed === null) return { ...EMPTY };
    return {
      dates:
        parsed.dates &&
        typeof parsed.dates.arrival === "string" &&
        typeof parsed.dates.departure === "string"
          ? { arrival: parsed.dates.arrival, departure: parsed.dates.departure }
          : null,
      guestCount: typeof parsed.guestCount === "string" ? parsed.guestCount.slice(0, 50) : "",
      groupType: typeof parsed.groupType === "string" ? parsed.groupType.slice(0, 50) : "",
      referrer: typeof parsed.referrer === "string" ? parsed.referrer.slice(0, 100) : "",
      notes: typeof parsed.notes === "string" ? parsed.notes.slice(0, 500) : "",
    };
  } catch {
    return { ...EMPTY };
  }
}

function save(state: DiscoveryState) {
  try {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {}
}

export function DiscoveryProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<DiscoveryState>({ ...EMPTY });
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setState(load());
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) save(state);
  }, [state, hydrated]);

  const setDates = useCallback((d: DiscoveryState["dates"]) => {
    setState((prev) => ({ ...prev, dates: d }));
  }, []);

  const setGuestCount = useCallback((g: string) => {
    setState((prev) => ({ ...prev, guestCount: g.slice(0, 50) }));
  }, []);

  const setGroupType = useCallback((t: string) => {
    setState((prev) => ({ ...prev, groupType: t.slice(0, 50) }));
  }, []);

  const setReferrer = useCallback((r: string) => {
    setState((prev) => ({ ...prev, referrer: r.slice(0, 100) }));
  }, []);

  const setNotes = useCallback((n: string) => {
    setState((prev) => ({ ...prev, notes: n.slice(0, 500) }));
  }, []);

  const value = useMemo<DiscoveryContextValue>(
    () => ({
      ...state,
      setDates,
      setGuestCount,
      setGroupType,
      setReferrer,
      setNotes,
    }),
    [state, setDates, setGuestCount, setGroupType, setReferrer, setNotes]
  );

  return (
    <DiscoveryContext.Provider value={value}>
      {children}
    </DiscoveryContext.Provider>
  );
}

export function useDiscovery(): DiscoveryContextValue {
  const ctx = useContext(DiscoveryContext);
  if (!ctx) throw new Error("useDiscovery must be used within DiscoveryProvider");
  return ctx;
}
