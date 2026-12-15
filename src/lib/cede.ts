import type { Venue, VenueCategory } from "@/types";
import type { Locale } from "./i18n/config";

function words(text: string) {
  return text.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "")
    .match(/[\p{L}\p{N}]+/gu)?.filter(word => word.length > 2) ?? [];
}

export function recommend(catalog: Venue[], lang: Locale, category: VenueCategory | null, request: string) {
  const terms = new Set(words(request));
  if (request.trim() && !terms.size) return [];
  return catalog.filter(v => !category || v.category === category)
    .map(venue => {
      const primary = new Set(words([venue.name, venue.category, ...venue.tags].join(" ")));
      const secondary = new Set(words(venue.tagline[lang] + " " + venue.description[lang]));
      let score = 0;
      for (const term of terms) {
        if (primary.has(term)) score += 4;
        else if (secondary.has(term)) score++;
      }
      return { venue, score };
    })
    .filter(match => !terms.size || match.score > 0)
    .sort((a, b) => b.score - a.score)
    .map(match => match.venue);
}
