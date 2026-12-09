import Link from "next/link";
import type { Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { getVenuesByCategory } from "@/data/venues";
import { FooterSection } from "@/components/sections/FooterSection";

export default async function ExperiencesPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const locale = lang as Locale;
  const dict = await getDictionary(locale);
  const experienceVenues = getVenuesByCategory("experiences");

  return (
    <>
      <div className="pt-[calc(var(--nav-height)+24px)] pb-[var(--section-gap)] px-[var(--gutter)]">
        <div className="max-w-7xl mx-auto">
          <div className="mb-10">
            <h1 className="text-[var(--text-3xl)] md:text-[var(--text-5xl)] font-bold font-[var(--font-display)] mb-3">
              {dict.categories.experiences}
            </h1>
            <p className="text-[var(--text-base)] text-[var(--color-text-secondary)]">
              {dict.sections.localApprovedSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {experienceVenues.map((venue) => (
              <Link
                key={venue.slug}
                href={`/${locale}/venues/${venue.slug}`}
                className="group no-underline"
              >
                <article className="overflow-hidden rounded-[var(--radius-xl)] bg-[var(--color-bg-card)] border border-[var(--color-border)] hover:border-[var(--color-border-gold)] transition-all duration-300">
                  <div className="relative aspect-[16/10] bg-gradient-to-br from-[var(--color-bg-card)] to-[var(--color-bg-elevated)]">
                    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(201,169,110,0.08)_0%,_transparent_70%)]" />
                    <span className="absolute top-3 right-3 px-2.5 py-1 bg-[var(--color-gold)]/10 backdrop-blur-sm text-[10px] text-[var(--color-gold)] rounded-[var(--radius-full)] font-medium">
                      {dict.venue.onRequest}
                    </span>
                  </div>
                  <div className="p-4">
                    <h3 className="text-[var(--text-base)] font-semibold text-[var(--color-text-primary)] mb-1 group-hover:text-[var(--color-gold)] transition-colors">
                      {venue.name}
                    </h3>
                    <p className="text-[var(--text-sm)] text-[var(--color-text-secondary)] line-clamp-1">
                      {venue.tagline[locale]}
                    </p>
                  </div>
                </article>
              </Link>
            ))}
          </div>
        </div>
      </div>
      <FooterSection lang={locale} dict={dict} />
    </>
  );
}
