import Link from "next/link";
import type { Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { getVenuesByCategory, CLOUDINARY_BASE } from "@/data/venues";
import { VenueImage } from "@/components/ui/VenueImage";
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
      <div className="pt-[calc(var(--nav-height)+32px)] pb-[var(--section-gap)] px-[var(--gutter)]">
        <div className="max-w-6xl mx-auto">
          <div className="mb-12">
            <p className="text-[var(--text-xs)] tracking-[0.2em] uppercase text-[var(--color-gold)] mb-3 font-medium">
              Curated selection
            </p>
            <h1 className="text-[var(--text-3xl)] md:text-[var(--text-5xl)] font-bold font-[var(--font-display)] mb-3">
              {dict.categories.experiences}
            </h1>
            <p className="text-[var(--text-base)] text-[var(--color-text-secondary)]">
              {dict.sections.localApprovedSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {experienceVenues.map((venue) => (
              <Link
                key={venue.slug}
                href={`/${locale}/venues/${venue.slug}`}
                className="group no-underline"
              >
                <article className="overflow-hidden rounded-[var(--radius-xl)] bg-[var(--glass-bg)] border border-[var(--glass-border)] transition-all duration-500 ease-[var(--ease-spring)] hover:-translate-y-1 hover:shadow-[var(--shadow-hover)] hover:border-[var(--color-border-hover)]">
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <VenueImage
                      src={`${CLOUDINARY_BASE}/w_640,h_400,c_fill,q_auto,f_auto/${venue.image}`}
                      alt={venue.name}
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-700 ease-[var(--ease-spring)] group-hover:scale-[1.03]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                    <span className="absolute top-3 right-3 px-2.5 py-1 bg-[var(--color-gold)]/80 backdrop-blur-xl text-[10px] text-black font-semibold rounded-[var(--radius-full)]">
                      {dict.venue.onRequest}
                    </span>
                  </div>
                  <div className="p-5">
                    <h3 className="text-[var(--text-base)] font-semibold text-[var(--color-text-primary)] mb-1 transition-colors duration-300 group-hover:text-[var(--color-gold)]">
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
