import type {
  WeeklyEdition,
  VideoEpisode,
  EditorialHighlight,
  WeeklyEvent,
  CommunityReference,
} from "@/types/editorial";

const currentEdition: WeeklyEdition | null = null;
const episodeArchive: VideoEpisode[] = [];

export function getCurrentEdition(): WeeklyEdition | null {
  return currentEdition;
}

export function getLatestEpisode(): VideoEpisode | null {
  if (currentEdition?.episode?.status === "published") {
    return currentEdition.episode;
  }
  return null;
}

export function getPublishedHighlights(): EditorialHighlight[] {
  if (!currentEdition) return [];
  return currentEdition.highlights
    .filter((h) => h.status === "published")
    .sort((a, b) => a.sortOrder - b.sortOrder);
}

export function getUpcomingEvents(): WeeklyEvent[] {
  if (!currentEdition) return [];
  const now = new Date().toISOString();
  return currentEdition.events
    .filter((e) => e.status === "published" && e.date >= now.slice(0, 10))
    .sort((a, b) => a.date.localeCompare(b.date) || a.time.localeCompare(b.time));
}

export function getActiveCommunities(): CommunityReference[] {
  if (!currentEdition) return [];
  return currentEdition.communities.filter(
    (c) => c.status === "published" && c.verified
  );
}

export function getEpisodeArchive(): VideoEpisode[] {
  return episodeArchive.filter((e) => e.status === "published");
}

export function isEventExpired(event: WeeklyEvent): boolean {
  const eventDateTime = new Date(`${event.date}T${event.time}:00+01:00`);
  return eventDateTime < new Date();
}
