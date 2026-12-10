import type { Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { venues, categories } from "@/data/venues";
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

  return (
    <>
      <div className="pt-[calc(var(--nav-height)+24px)] pb-[var(--section-gap)] px-[var(--gutter)]">
        <div className="max-w-7xl mx-auto">
          <div className="mb-10">
            <h1 className="text-[var(--text-3xl)] md:text-[var(--text-5xl)] font-bold font-[var(--font-display)] mb-3">
              {dict.nav.explore}
            </h1>
            <p className="text-[var(--text-base)] text-[var(--color-text-secondary)]">
              {dict.sections.localApprovedSubtitle}
            </p>
          </div>

          <ExploreContent
            lang={locale}
            dict={dict}
            venues={venues}
            categories={categories}
          />
        </div>
      </div>
      <FooterSection lang={locale} dict={dict} />
    </>
  );
}
