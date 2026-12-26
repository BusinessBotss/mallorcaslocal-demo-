import type { Locale } from "@/lib/i18n/config";

export type ContentStatus =
  | "draft"
  | "pending_review"
  | "approved"
  | "published"
  | "expired"
  | "archived";

export interface MediaAsset {
  id: string;
  src: string;
  alt: Record<Locale, string>;
  type: "image" | "video" | "poster";
  aspectRatio?: string;
  width?: number;
  height?: number;
}

export interface VideoEpisode {
  id: string;
  title: Record<Locale, string>;
  description: Record<Locale, string>;
  publishedAt: string;
  weekStart: string;
  weekEnd: string;
  videoUrl: string;
  posterImage: string;
  duration: number;
  presenterName: string;
  presenterRole: Record<Locale, string>;
  presenterAvatar?: string;
  filmingLocation: string;
  subtitleTracks?: Array<{ lang: Locale; src: string; label: string }>;
  status: ContentStatus;
}

export interface EditorialHighlight {
  id: string;
  title: Record<Locale, string>;
  description: Record<Locale, string>;
  category: string;
  image?: string;
  venueSlug?: string;
  status: ContentStatus;
  sortOrder: number;
}

export interface WeeklyEvent {
  id: string;
  title: Record<Locale, string>;
  description: Record<Locale, string>;
  date: string;
  time: string;
  timezone: "Europe/Madrid";
  venue: string;
  location: string;
  category: string;
  image?: string;
  sourceUrl?: string;
  verifiedAt?: string;
  status: ContentStatus;
  relatedActivitySlug?: string;
}

export interface ContentSource {
  id: string;
  name: string;
  type: "official" | "venue" | "authorized_provider";
  url?: string;
  trustLevel: "verified" | "pending" | "unverified";
}

export interface VerificationRecord {
  contentId: string;
  contentType: "event" | "highlight" | "episode";
  verifiedAt: string;
  verifiedBy: string;
  sourceId: string;
  notes?: string;
}

export interface CommunityReference {
  id: string;
  lang: Locale;
  name: Record<Locale, string>;
  whatsappUrl?: string;
  memberEstimate?: string;
  verified: boolean;
  status: ContentStatus;
}

export interface RelatedActivity {
  highlightId: string;
  venueSlug: string;
}

export interface WeeklyEdition {
  id: string;
  weekNumber: number;
  year: number;
  title: Record<Locale, string>;
  publishedAt?: string;
  episode?: VideoEpisode;
  highlights: EditorialHighlight[];
  events: WeeklyEvent[];
  communities: CommunityReference[];
  status: ContentStatus;
}
