import type { Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { ConciergeHero } from "@/components/concierge/ConciergeHero";
import { ConciergeServices } from "@/components/concierge/ConciergeServices";
import { ConciergeGallery } from "@/components/concierge/ConciergeGallery";
import { ConciergeHowItWorks } from "@/components/concierge/ConciergeHowItWorks";
import { ConciergeContact } from "@/components/concierge/ConciergeContact";

export default async function HomePage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const locale = lang as Locale;
  const dict = await getDictionary(locale);

  return (
    <>
      <ConciergeHero lang={locale} dict={dict} />
      <ConciergeServices lang={locale} dict={dict} />
      <ConciergeGallery lang={locale} dict={dict} />
      <ConciergeHowItWorks lang={locale} dict={dict} />
      <ConciergeContact lang={locale} dict={dict} />
    </>
  );
}
