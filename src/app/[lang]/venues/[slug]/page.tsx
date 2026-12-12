import { notFound } from "next/navigation";
import Link from "next/link";
import type { Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { getVenueBySlug, venues, CLOUDINARY_BASE } from "@/data/venues";
import { whatsappLink } from "@/lib/constants";
import { VenueImage } from "@/components/ui/VenueImage";
import { AddToPlanButton } from "@/components/ui/AddToPlanButton";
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
            <div className="flex flex-col sm:flex-row gap-3">
              <AddToPlanButton slug={slug} dict={dict} />
              <a
                href={whatsappLink(waMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-[#25D366] text-white font-semibold rounded-[var(--radius-full)] text-[var(--text-sm)] no-underline transition-all duration-500 ease-[var(--ease-spring)] hover:brightness-110 hover:shadow-[0_0_30px_rgba(37,211,102,0.15)] active:scale-[0.98]"
              >
                <svg width="18" height="18" viewBox="0 0 20 20" fill="currentColor">
                  <path d="M10 0C4.48 0 0 4.48 0 10c0 1.78.46 3.44 1.28 4.88L0 20l5.25-1.38A9.93 9.93 0 0010 20c5.52 0 10-4.48 10-10S15.52 0 10 0zm5.21 14.1c-.22.63-1.31 1.2-1.83 1.28-.48.07-1.07.1-1.73-.11-.4-.13-.92-.3-1.58-.59-2.78-1.2-4.59-4-4.73-4.19-.13-.19-1.07-1.43-1.07-2.74s.68-1.94.92-2.21c.24-.26.52-.33.7-.33h.5c.16 0 .38-.06.59.45.22.52.75 1.84.82 1.97.07.13.12.29.02.46-.1.17-.15.28-.29.43l-.43.5c-.15.14-.3.3-.13.59.17.29.75 1.25 1.62 2.01 1.12 1 2.06 1.3 2.35 1.45.29.15.46.13.63-.07.17-.2.75-.88.95-1.18.2-.3.4-.25.68-.15.28.1 1.75.82 2.05.97.3.15.5.22.57.35.07.13.07.72-.15 1.37z" />
                </svg>
                {dict.venue.requestViaWhatsapp}
              </a>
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
