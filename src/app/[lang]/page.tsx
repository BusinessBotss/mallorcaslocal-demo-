import { Cede } from "@/components/sections/Cede";
import type { Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { HeroSection } from "@/components/sections/HeroSection";
import { CategoriesSection } from "@/components/sections/CategoriesSection";
import { FeaturedSection } from "@/components/sections/FeaturedSection";
import { HowItWorksSection } from "@/components/sections/HowItWorksSection";
import { FooterSection } from "@/components/sections/FooterSection";
import { SectionDivider } from "@/components/ui/SectionDivider";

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
      <HeroSection lang={locale} dict={dict} />
      <Cede lang={locale} dict={dict} />
      <SectionDivider />
      <CategoriesSection lang={locale} dict={dict} />
      <SectionDivider />
      <FeaturedSection lang={locale} dict={dict} />
      <SectionDivider />
      <HowItWorksSection lang={locale} dict={dict} />
      <FooterSection lang={locale} dict={dict} />
    </>
  );
}
