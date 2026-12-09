import type { Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { MyPlanContent } from "@/components/sections/MyPlanContent";
import { FooterSection } from "@/components/sections/FooterSection";

export default async function MyPlanPage({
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
        <div className="max-w-4xl mx-auto">
          <h1 className="text-[var(--text-3xl)] md:text-[var(--text-5xl)] font-bold font-[var(--font-display)] mb-8">
            {dict.plan.title}
          </h1>
          <MyPlanContent lang={locale} dict={dict} />
        </div>
      </div>
      <FooterSection lang={locale} dict={dict} />
    </>
  );
}
