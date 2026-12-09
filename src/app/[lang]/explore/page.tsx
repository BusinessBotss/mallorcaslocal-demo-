import Link from "next/link";
import Image from "next/image";
import type { Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { venues, categories, CLOUDINARY_BASE } from "@/data/venues";
import { FooterSection } from "@/components/sections/FooterSection";

export default async function ExplorePage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const locale = lang as Locale;
  const dict = await getDictionary(locale);

  return (
    <>
      <div className="pt-[calc(var(--nav-height)+24px)] pb-[var(--section-gap)] px-[var(--gutter)]">
        <div className="max-w-7xl mx-auto">
          {/* Page header */}
          <div className="mb-10">
            <h1 className="text-[var(--text-3xl)] md:text-[var(--text-5xl)] font-bold font-[var(--font-display)] mb-3">
              {dict.nav.explore}
            </h1>
            <p className="text-[var(--text-base)] text-[var(--color-text-secondary)]">
              {dict.sections.localApprovedSubtitle}
            </p>
          </div>

          {/* Category filter chips */}
          <div className="flex gap-2 overflow-x-auto pb-4 mb-8 -mx-[var(--gutter)] px-[var(--gutter)] snap-x">
            <span className="flex-shrink-0 px-4 py-2 rounded-[var(--radius-full)] bg-[var(--color-gold)] text-[var(--color-text-inverse)] text-[var(--text-sm)] font-medium snap-start cursor-pointer">
              All
            </span>
            {categories.map((cat) => (
              <span
                key={cat.key}
                className="flex-shrink-0 px-4 py-2 rounded-[var(--radius-full)] border border-[var(--color-border)] text-[var(--color-text-secondary)] text-[var(--text-sm)] font-medium snap-start cursor-pointer hover:border-[var(--color-border-gold)] hover:text-[var(--color-gold)] transition-colors"
              >
                {cat.icon} {cat.label[locale]}
              </span>
            ))}
          </div>

          {/* Venue grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {venues.map((venue) => (
              <Link
                key={venue.slug}
                href={`/${locale}/venues/${venue.slug}`}
                className="group no-underline"
              >
                <article className="overflow-hidden rounded-[var(--radius-xl)] border border-[var(--color-border)] hover:border-[var(--color-border-gold)] transition-all duration-300">
                  {/* Venue image */}
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image
                      src={`${CLOUDINARY_BASE}/w_640,h_480,c_fill,q_auto,f_auto/${venue.image}`}
                      alt={venue.name}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                    <span className="absolute top-3 left-3 px-2.5 py-1 bg-black/50 backdrop-blur-sm text-[10px] text-white rounded-[var(--radius-full)] border border-white/20">
                      {dict.categories[venue.category as keyof typeof dict.categories]}
                    </span>
                    <span className="absolute top-3 right-3 px-2.5 py-1 bg-[var(--color-gold)]/90 backdrop-blur-sm text-[10px] text-black rounded-[var(--radius-full)] font-medium">
                      {dict.venue.onRequest}
                    </span>
                  </div>

                  <div className="p-4 bg-[var(--color-bg-card)]">
                    <h3 className="text-[var(--text-base)] font-semibold text-[var(--color-text-primary)] mb-1 group-hover:text-[var(--color-gold)] transition-colors">
                      {venue.name}
                    </h3>
                    <p className="text-[var(--text-sm)] text-[var(--color-text-secondary)] mb-2 line-clamp-1">
                      {venue.tagline[locale]}
                    </p>
                    <div className="flex items-center gap-1 text-[var(--text-xs)] text-[var(--color-text-muted)]">
                      <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                        <path d="M6 6.5a1.5 1.5 0 100-3 1.5 1.5 0 000 3z" stroke="currentColor" strokeWidth="0.75" />
                        <path d="M6 11S2 7.5 2 5a4 4 0 018 0c0 2.5-4 6-4 6z" stroke="currentColor" strokeWidth="0.75" />
                      </svg>
                      {venue.location}
                    </div>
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
