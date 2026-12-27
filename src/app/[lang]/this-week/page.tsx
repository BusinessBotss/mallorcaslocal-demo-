import type { Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import {
  getLatestEpisode,
  getPublishedHighlights,
  getUpcomingEvents,
  getActiveCommunities,
  getEpisodeArchive,
} from "@/data/weekly";
import { WeeklyContent } from "@/components/sections/WeeklyContent";
import { FooterSection } from "@/components/sections/FooterSection";

export default async function ThisWeekPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const locale = lang as Locale;
  const dict = await getDictionary(locale);

  const episode = getLatestEpisode();
  const highlights = getPublishedHighlights();
  const events = getUpcomingEvents();
  const communities = getActiveCommunities();
  const archiveEpisodes = getEpisodeArchive();

  return (
    <>
      <div className="pt-[calc(var(--nav-height)+32px)] pb-[var(--section-gap)] px-[var(--gutter)]">
        <div className="max-w-6xl mx-auto">
          <div className="mb-14">
            <p className="text-[var(--text-xs)] tracking-[0.2em] uppercase text-[var(--color-gold)] mb-3 font-medium">
              Editorial
            </p>
            <h1 className="text-[var(--text-3xl)] md:text-[var(--text-5xl)] font-bold font-[var(--font-display)] mb-3">
              {dict.weekly.title}
            </h1>
            <p className="text-[var(--text-base)] text-[var(--color-text-secondary)] max-w-lg leading-relaxed">
              {dict.weekly.subtitle}
            </p>
          </div>

          <WeeklyContent
            lang={locale}
            dict={dict}
            episode={episode}
            highlights={highlights}
            events={events}
            communities={communities}
            archiveEpisodes={archiveEpisodes}
          />
        </div>
      </div>
      <FooterSection lang={locale} dict={dict} />
    </>
  );
}
