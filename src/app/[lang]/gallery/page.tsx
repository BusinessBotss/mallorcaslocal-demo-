import type { Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { venues, categories } from "@/data/venues";
import { getPublishedDestinationPhotos } from "@/data/destination-photos";
import { GalleryContent } from "@/components/sections/GalleryContent";
import { FooterSection } from "@/components/sections/FooterSection";

export default async function GalleryPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const locale = lang as Locale;
  const dict = await getDictionary(locale);
  const galleryPhotos = getPublishedDestinationPhotos();

  return (
    <>
      <div className="pt-[calc(var(--nav-height)+32px)] pb-[var(--section-gap)] px-[var(--gutter)]">
        <div className="max-w-6xl mx-auto">
          <div className="mb-12">
            <p className="text-[var(--text-xs)] tracking-[0.2em] uppercase text-[var(--color-gold)] mb-3 font-medium">
              Visual collection
            </p>
            <h1 className="text-[var(--text-3xl)] md:text-[var(--text-5xl)] font-bold font-[var(--font-display)] mb-3">
              Gallery
            </h1>
            <p className="text-[var(--text-base)] text-[var(--color-text-secondary)]">
              {dict.sections.localApprovedSubtitle}
            </p>
          </div>

          <GalleryContent
            lang={locale}
            dict={dict}
            venues={venues}
            categories={categories}
            destinationPhotos={galleryPhotos}
          />
        </div>
      </div>
      <FooterSection lang={locale} dict={dict} />
    </>
  );
}
