import { ReviewTools } from "@/components/layout/CedeReview";
import type { Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { venues, categories } from "@/data/venues";
import { getPhotosByPlacement } from "@/data/destination-photos";
import { ExploreContent } from "@/components/sections/ExploreContent";
import { FooterSection } from "@/components/sections/FooterSection";

export default async function ExplorePage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const locale = lang as Locale;
  const dict = await getDictionary(locale);
  const explorePhotos = getPhotosByPlacement("explore");

  return (
    <>
      <div className="pt-[calc(var(--nav-height)+24px)] pb-[var(--section-gap)] px-[var(--gutter)]">
        <div className="max-w-6xl mx-auto">
          <div className="mb-10 md:mb-14">
            <p className="text-[var(--text-xs)] tracking-[0.2em] uppercase text-[var(--color-gold)] mb-3 font-medium">
              {dict.sections.localApprovedSubtitle}
            </p>
            <h1 className="text-[var(--text-3xl)] md:text-[var(--text-5xl)] font-bold font-[var(--font-display)]">
              {dict.nav.explore}
            </h1>
            <ReviewTools lang={locale} dict={dict} />
          </div>

          <ExploreContent
            lang={locale}
            dict={dict}
            venues={venues}
            categories={categories}
            destinationPhotos={explorePhotos}
          />
        </div>
      </div>
      <FooterSection lang={locale} dict={dict} />
    </>
  );
}
