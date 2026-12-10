"use client";

import Link from "next/link";
import { usePlan } from "@/lib/plan-context";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import type {
  VideoEpisode,
  EditorialHighlight,
  WeeklyEvent,
  CommunityReference,
} from "@/types/editorial";
import { VenueImage } from "@/components/ui/VenueImage";
import { CLOUDINARY_BASE } from "@/data/venues";
import { venues } from "@/data/venues";

interface WeeklyContentProps {
  lang: Locale;
  dict: Dictionary;
  episode: VideoEpisode | null;
  highlights: EditorialHighlight[];
  events: WeeklyEvent[];
  communities: CommunityReference[];
  archiveEpisodes: VideoEpisode[];
}

function EpisodeSection({
  lang,
  dict,
  episode,
}: {
  lang: Locale;
  dict: Dictionary;
  episode: VideoEpisode | null;
}) {
  if (!episode) {
    return (
      <section className="mb-12">
        <h2 className="text-[var(--text-2xl)] font-bold font-[var(--font-display)] mb-6">
          {dict.weekly.featuredEpisode}
        </h2>
        <div className="bg-[var(--color-bg-card)] border border-[var(--color-border)] rounded-[var(--radius-xl)] p-8 text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[var(--color-gold-muted)] text-[var(--color-gold)] mb-4">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <polygon points="5 3 19 12 5 21 5 3" />
            </svg>
          </div>
          <h3 className="text-[var(--text-lg)] font-semibold mb-2">
            {dict.weekly.noEpisode}
          </h3>
          <p className="text-[var(--text-sm)] text-[var(--color-text-secondary)] max-w-md mx-auto">
            {dict.weekly.noEpisodeDesc}
          </p>
        </div>
      </section>
    );
  }

  const durationMin = Math.ceil(episode.duration / 60);

  return (
    <section className="mb-12">
      <h2 className="text-[var(--text-2xl)] font-bold font-[var(--font-display)] mb-6">
        {dict.weekly.featuredEpisode}
      </h2>
      <div className="bg-[var(--color-bg-card)] border border-[var(--color-border)] rounded-[var(--radius-xl)] overflow-hidden">
        <div className="relative aspect-video bg-black">
          {episode.posterImage ? (
            <VenueImage
              src={episode.posterImage}
              alt={episode.title[lang]}
              sizes="(max-width: 768px) 100vw, 800px"
              priority
            />
          ) : (
            <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-bg-card)] to-[var(--color-bg-elevated)] flex items-center justify-center">
              <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" className="text-[var(--color-gold)] opacity-30">
                <polygon points="5 3 19 12 5 21 5 3" />
              </svg>
            </div>
          )}
          {episode.videoUrl && (
            <a
              href={episode.videoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="absolute inset-0 flex items-center justify-center bg-black/30 hover:bg-black/40 transition-colors"
              aria-label={dict.weekly.watchNow}
            >
              <div className="w-16 h-16 rounded-full bg-[var(--color-gold)] flex items-center justify-center">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="var(--color-text-inverse)">
                  <polygon points="8 5 19 12 8 19" />
                </svg>
              </div>
            </a>
          )}
        </div>
        <div className="p-5">
          <div className="flex items-center gap-3 mb-3 text-[var(--text-xs)] text-[var(--color-text-muted)]">
            <span>{new Date(episode.publishedAt).toLocaleDateString(lang, { year: "numeric", month: "long", day: "numeric" })}</span>
            <span>&middot;</span>
            <span>{durationMin} {dict.weekly.min}</span>
            <span>&middot;</span>
            <span>{dict.weekly.filmingLocation} {episode.filmingLocation}</span>
          </div>
          <h3 className="text-[var(--text-xl)] font-bold mb-2">{episode.title[lang]}</h3>
          <p className="text-[var(--text-base)] text-[var(--color-text-secondary)] leading-relaxed mb-4">
            {episode.description[lang]}
          </p>
          {episode.presenterName && (
            <div className="flex items-center gap-3 pt-3 border-t border-[var(--color-border)]">
              {episode.presenterAvatar && (
                <div className="w-8 h-8 rounded-full overflow-hidden relative">
                  <VenueImage src={episode.presenterAvatar} alt={episode.presenterName} sizes="32px" />
                </div>
              )}
              <div>
                <p className="text-[var(--text-sm)] font-medium">{episode.presenterName}</p>
                <p className="text-[var(--text-xs)] text-[var(--color-text-muted)]">{episode.presenterRole[lang]}</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

function HighlightsSection({
  lang,
  dict,
  highlights,
}: {
  lang: Locale;
  dict: Dictionary;
  highlights: EditorialHighlight[];
}) {
  const { isInPlan, addItem } = usePlan();

  if (highlights.length === 0) {
    return (
      <section className="mb-12">
        <h2 className="text-[var(--text-2xl)] font-bold font-[var(--font-display)] mb-6">
          {dict.weekly.highlights}
        </h2>
        <div className="bg-[var(--color-bg-card)] border border-[var(--color-border)] rounded-[var(--radius-xl)] p-8 text-center">
          <p className="text-[var(--text-base)] text-[var(--color-text-secondary)]">
            {dict.weekly.noHighlights}
          </p>
        </div>
      </section>
    );
  }

  return (
    <section className="mb-12">
      <h2 className="text-[var(--text-2xl)] font-bold font-[var(--font-display)] mb-6">
        {dict.weekly.highlights}
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {highlights.map((h) => {
          const venue = h.venueSlug ? venues.find((v) => v.slug === h.venueSlug) : null;
          const inPlan = h.venueSlug ? isInPlan(h.venueSlug) : false;

          return (
            <div
              key={h.id}
              className="bg-[var(--color-bg-card)] border border-[var(--color-border)] rounded-[var(--radius-xl)] overflow-hidden"
            >
              {h.image && (
                <div className="relative aspect-[16/9] overflow-hidden">
                  <VenueImage
                    src={h.image.startsWith("http") ? h.image : `${CLOUDINARY_BASE}/w_640,h_360,c_fill,q_auto,f_auto/${h.image}`}
                    alt={h.title[lang]}
                    sizes="(max-width: 640px) 100vw, 50vw"
                    className="object-cover"
                  />
                  <span className="absolute top-3 left-3 px-2.5 py-1 bg-black/50 backdrop-blur-sm text-[10px] text-white rounded-[var(--radius-full)] border border-white/20">
                    {dict.categories[h.category as keyof typeof dict.categories] || h.category}
                  </span>
                </div>
              )}
              <div className="p-4">
                <h3 className="text-[var(--text-base)] font-semibold mb-1">{h.title[lang]}</h3>
                <p className="text-[var(--text-sm)] text-[var(--color-text-secondary)] mb-3 line-clamp-2">
                  {h.description[lang]}
                </p>
                <div className="flex items-center gap-2">
                  {h.venueSlug && (
                    <>
                      <Link
                        href={`/${lang}/venues/${h.venueSlug}`}
                        className="text-[var(--text-xs)] text-[var(--color-gold)] no-underline hover:underline"
                      >
                        {dict.venue.viewDetails} &rarr;
                      </Link>
                      {!inPlan && (
                        <button
                          onClick={() => addItem(h.venueSlug!)}
                          className="text-[var(--text-xs)] text-[var(--color-text-muted)] bg-transparent border border-[var(--color-border)] rounded-[var(--radius-full)] px-3 py-1 cursor-pointer hover:border-[var(--color-border-gold)] hover:text-[var(--color-gold)] transition-colors"
                        >
                          + {dict.weekly.addToPlan}
                        </button>
                      )}
                    </>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

function EventsSection({
  lang,
  dict,
  events,
}: {
  lang: Locale;
  dict: Dictionary;
  events: WeeklyEvent[];
}) {
  if (events.length === 0) {
    return (
      <section className="mb-12">
        <h2 className="text-[var(--text-2xl)] font-bold font-[var(--font-display)] mb-6">
          {dict.weekly.whatsOn}
        </h2>
        <div className="bg-[var(--color-bg-card)] border border-[var(--color-border)] rounded-[var(--radius-xl)] p-8 text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[var(--color-gold-muted)] text-[var(--color-gold)] mb-4">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="4" width="18" height="18" rx="2" />
              <line x1="16" y1="2" x2="16" y2="6" />
              <line x1="8" y1="2" x2="8" y2="6" />
              <line x1="3" y1="10" x2="21" y2="10" />
            </svg>
          </div>
          <h3 className="text-[var(--text-lg)] font-semibold mb-2">
            {dict.weekly.noEvents}
          </h3>
          <p className="text-[var(--text-sm)] text-[var(--color-text-secondary)] max-w-md mx-auto">
            {dict.weekly.noEventsDesc}
          </p>
        </div>
      </section>
    );
  }

  return (
    <section className="mb-12">
      <h2 className="text-[var(--text-2xl)] font-bold font-[var(--font-display)] mb-6">
        {dict.weekly.whatsOn}
      </h2>
      <div className="flex flex-col gap-3">
        {events.map((e) => (
          <div
            key={e.id}
            className="flex gap-4 p-4 bg-[var(--color-bg-card)] border border-[var(--color-border)] rounded-[var(--radius-lg)]"
          >
            <div className="flex-shrink-0 w-14 text-center">
              <p className="text-[var(--text-2xl)] font-bold text-[var(--color-gold)] leading-none">
                {new Date(e.date + "T12:00:00").getDate()}
              </p>
              <p className="text-[var(--text-xs)] text-[var(--color-text-muted)] uppercase">
                {new Date(e.date + "T12:00:00").toLocaleDateString(lang, { month: "short" })}
              </p>
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="text-[var(--text-base)] font-semibold mb-0.5">{e.title[lang]}</h3>
              <p className="text-[var(--text-sm)] text-[var(--color-text-secondary)] line-clamp-1 mb-1">
                {e.description[lang]}
              </p>
              <div className="flex items-center gap-2 text-[var(--text-xs)] text-[var(--color-text-muted)]">
                <span>{e.time}</span>
                <span>&middot;</span>
                <span>{e.venue}</span>
                <span>&middot;</span>
                <span>{e.location}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function PlanCTA({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const { itemCount } = usePlan();

  return (
    <section className="mb-12">
      <div className="bg-gradient-to-r from-[var(--color-gold-muted)] to-[var(--color-bg-card)] border border-[var(--color-border-gold)] rounded-[var(--radius-xl)] p-6 flex flex-col sm:flex-row items-center gap-4">
        <div className="flex-1">
          <h3 className="text-[var(--text-lg)] font-bold mb-1">{dict.weekly.buildPlan}</h3>
          <p className="text-[var(--text-sm)] text-[var(--color-text-secondary)]">
            {dict.weekly.buildPlanDesc}
          </p>
        </div>
        <Link
          href={`/${lang}/my-plan`}
          className="inline-flex items-center gap-2 px-6 py-3 bg-[var(--color-gold)] text-[var(--color-text-inverse)] font-semibold rounded-[var(--radius-full)] text-[var(--text-sm)] no-underline hover:bg-[var(--color-gold-light)] transition-colors whitespace-nowrap"
        >
          {dict.weekly.viewPlan}
          {itemCount > 0 && (
            <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-white/20 text-[10px]">
              {itemCount}
            </span>
          )}
        </Link>
      </div>
    </section>
  );
}

function ArchiveSection({
  lang,
  dict,
  episodes,
}: {
  lang: Locale;
  dict: Dictionary;
  episodes: VideoEpisode[];
}) {
  if (episodes.length === 0) {
    return (
      <section className="mb-12">
        <h2 className="text-[var(--text-2xl)] font-bold font-[var(--font-display)] mb-6">
          {dict.weekly.previousEpisodes}
        </h2>
        <div className="bg-[var(--color-bg-card)] border border-[var(--color-border)] rounded-[var(--radius-xl)] p-8 text-center">
          <p className="text-[var(--text-base)] text-[var(--color-text-secondary)]">
            {dict.weekly.noPreviousEpisodes}
          </p>
        </div>
      </section>
    );
  }

  return (
    <section className="mb-12">
      <h2 className="text-[var(--text-2xl)] font-bold font-[var(--font-display)] mb-6">
        {dict.weekly.previousEpisodes}
      </h2>
      <div className="flex gap-4 overflow-x-auto pb-4 -mx-[var(--gutter)] px-[var(--gutter)] snap-x">
        {episodes.map((ep) => (
          <div key={ep.id} className="flex-shrink-0 w-[280px] snap-start">
            <div className="bg-[var(--color-bg-card)] border border-[var(--color-border)] rounded-[var(--radius-xl)] overflow-hidden">
              <div className="relative aspect-video">
                {ep.posterImage ? (
                  <VenueImage src={ep.posterImage} alt={ep.title[lang]} sizes="280px" />
                ) : (
                  <div className="absolute inset-0 bg-[var(--color-bg-elevated)] flex items-center justify-center">
                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-[var(--color-gold)] opacity-30">
                      <polygon points="5 3 19 12 5 21 5 3" />
                    </svg>
                  </div>
                )}
              </div>
              <div className="p-3">
                <p className="text-[var(--text-xs)] text-[var(--color-text-muted)] mb-1">
                  {new Date(ep.publishedAt).toLocaleDateString(lang, { month: "short", day: "numeric", year: "numeric" })}
                </p>
                <h4 className="text-[var(--text-sm)] font-semibold line-clamp-2">{ep.title[lang]}</h4>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function WeeklyContent({
  lang,
  dict,
  episode,
  highlights,
  events,
  communities,
  archiveEpisodes,
}: WeeklyContentProps) {
  return (
    <>
      <EpisodeSection lang={lang} dict={dict} episode={episode} />
      <HighlightsSection lang={lang} dict={dict} highlights={highlights} />
      <PlanCTA lang={lang} dict={dict} />
      <EventsSection lang={lang} dict={dict} events={events} />
      {communities.length > 0 && (
        <section className="mb-12">
          <h2 className="text-[var(--text-2xl)] font-bold font-[var(--font-display)] mb-4">
            {dict.weekly.communities}
          </h2>
          <p className="text-[var(--text-sm)] text-[var(--color-text-secondary)] mb-6">
            {dict.weekly.communitiesDesc}
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {communities.map((c) => (
              <a
                key={c.id}
                href={c.whatsappUrl || "#"}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 p-3 bg-[var(--color-bg-card)] border border-[var(--color-border)] rounded-[var(--radius-lg)] no-underline hover:border-[var(--color-border-gold)] transition-colors"
              >
                <span className="text-[var(--text-sm)] font-medium text-[var(--color-text-primary)]">
                  {c.name[lang]}
                </span>
              </a>
            ))}
          </div>
        </section>
      )}
      <ArchiveSection lang={lang} dict={dict} episodes={archiveEpisodes} />
    </>
  );
}
