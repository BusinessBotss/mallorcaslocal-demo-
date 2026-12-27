import type { Locale } from "@/lib/i18n/config";

export interface Venue {
  slug: string;
  category: VenueCategory;
  name: string;
  tagline: Record<Locale, string>;
  description: Record<Locale, string>;
  location: string;
  area: string;
  image: string;
  gallery?: string[];
  whatsappMessage?: string;
  tags: string[];
  featured?: boolean;
}

export type VenueCategory =
  | "food-drinks"
  | "beach-clubs"
  | "nightlife"
  | "experiences"
  | "explore"
  | "events";

export interface CategoryInfo {
  key: VenueCategory;
  icon: string;
  label: Record<Locale, string>;
  description: Record<Locale, string>;
}

export interface PlanItem {
  venueSlug: string;
  addedAt: number;
  note?: string;
}

export interface WeeklyEvent {
  id: string;
  title: Record<Locale, string>;
  description: Record<Locale, string>;
  venue?: string;
  date: string;
  time?: string;
  category: VenueCategory;
  image?: string;
}
