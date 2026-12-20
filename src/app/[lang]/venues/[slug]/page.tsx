import { notFound } from "next/navigation";
import Link from "next/link";
import type { Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { getVenueBySlug, venues, CLOUDINARY_BASE } from "@/data/venues";
import { VenueImage } from "@/components/ui/VenueImage";
import { AddToPlanButton } from "@/components/ui/AddToPlanButton";
import { VenueInquiry } from "@/components/ui/VenueInquiry";
import { FooterSection } from "@/components/sections/FooterSection";

export async function generateStaticParams() {
  return venues.map((v) => ({ slug: v.slug }));
}

export default async function VenuePage({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}) {
  const { lang, slug } = await params;
  const locale = lang as Locale;
  const dict = await getDictionary(locale);
  const venue = getVenueBySlug(slug);

  if (!venue) notFound();

  const waMessage = venue.whatsappMessage
    ? venue.whatsappMessage
    : `Hi! I'm interested in ${venue.name}. Could you give me more information?`;

  return (
    <>
      <div className="pb-[var(--section-gap)]">
        {/* Hero image */}
        <div className="relative h-[55vh] min-h-[340px] pointer-events-none" aria-hidden="true">
          <VenueImage
            src={`${CLOUDINARY_BASE}/w_1200,h_800,c_fill,q_auto,f_auto/${venue.image}`}
            alt={venue.name}
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[var(--color-bg)]/20 via-transparent to-[var(--color-bg)]" />
        </div>

        <div className="px-[var(--gutter)] max-w-6xl mx-auto -mt-24 relative z-10">
          {/* Back link */}
          <Link
            href={`/${locale}/explore`}
            className="inline-flex items-center gap-1.5 px-4 py-2 bg-[var(--glass-bg)] backdrop-blur-xl border border-[var(--glass-border)] rounded-[var(--radius-full)] text-[var(--text-xs)] text-[var(--color-text-secondary)] no-underline transition-all duration-300 hover:bg-[var(--glass-bg-hover)] hover:border-[var(--color-border-hover)] hover:text-[var(--color-text-primary)] mb-6"
          >
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
              <path d="M10 12l-4-4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            {dict.common.back}
          </Link>

          {/* Venue card — glass surface */}
          <div className="bg-[var(--glass-bg)] backdrop-blur-xl border border-[var(--glass-border)] rounded-[var(--radius-xl)] p-6 md:p-10 shadow-[var(--shadow-lg)]">
            {/* Category & On Request pills */}
            <div className="flex items-center gap-2.5 mb-5">
              <span className="px-3.5 py-1.5 bg-[var(--color-gold-muted)] text-[var(--text-xs)] text-[var(--color-gold)] rounded-[var(--radius-full)] font-medium tracking-wide">
                {dict.categories[venue.category as keyof typeof dict.categories]}
              </span>
              <span className="px-3.5 py-1.5 bg-[var(--color-gold)]/10 text-[var(--text-xs)] text-[var(--color-gold)] rounded-[var(--radius-full)] font-medium tracking-wide">
                {dict.venue.onRequest}
              </span>
            </div>

            {/* Name & tagline */}
            <h1 className="text-[var(--text-3xl)] md:text-[var(--text-4xl)] font-bold font-[var(--font-display)] mb-3 leading-tight">
              {venue.name}
            </h1>
            <p className="text-[var(--text-lg)] text-[var(--color-gold)] mb-7 font-medium">
              {venue.tagline[locale]}
            </p>

            {/* Description */}
            <p className="text-[var(--text-base)] text-[var(--color-text-secondary)] leading-[1.75] mb-8 max-w-3xl">
              {venue.description[locale]}
            </p>

            {/* Location */}
            <div className="flex items-center gap-2 text-[var(--text-sm)] text-[var(--color-text-muted)] mb-8">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M8 8.667a2 2 0 100-4 2 2 0 000 4z" stroke="currentColor" strokeWidth="1.25" />
                <path d="M8 14.667S2.667 10.667 2.667 6.667a5.333 5.333 0 0110.666 0c0 4-5.333 8-5.333 8z" stroke="currentColor" strokeWidth="1.25" />
              </svg>
              {venue.location} &middot; {venue.area}
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-2 mb-10">
              {venue.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3.5 py-1.5 rounded-[var(--radius-full)] bg-[var(--glass-bg)] border border-[var(--glass-border)] text-[var(--text-xs)] text-[var(--color-text-secondary)] transition-colors duration-300 hover:border-[var(--color-border-hover)]"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* CTA buttons */}
            <div className="flex flex-col sm:flex-row items-start gap-4">
              <AddToPlanButton slug={slug} dict={dict} />
              <VenueInquiry lang={locale} dict={dict} message={waMessage} />
            </div>

            {/* Disclaimer */}
            <p className="mt-5 text-[var(--text-xs)] text-[var(--color-text-muted)] leading-relaxed">
              {dict.plan.disclaimer}
            </p>
          </div>
        </div>
      </div>
      <FooterSection lang={locale} dict={dict} />
    </>
  );
}
