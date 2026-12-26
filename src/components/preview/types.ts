export type Tab = "today" | "explore" | "trip" | "groups";

export const STORAGE_KEY = "mal-preview-trip";
export const EXPENSE_STORAGE_KEY = "mal-preview-expenses";
export const TRIP_DATES_KEY = "mal-preview-trip-dates";

export interface TripDates {
  arrival: string;
  departure: string;
}

export function loadTrip(): string[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch {}
  return [];
}

export function saveTrip(slugs: string[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(slugs));
  } catch {}
}

export function waLink(msg: string) {
  return `https://wa.me/34644075065?text=${encodeURIComponent(msg)}`;
}
