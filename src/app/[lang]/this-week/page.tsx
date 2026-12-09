import type { Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { FooterSection } from "@/components/sections/FooterSection";

export default async function ThisWeekPage({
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
        <div className="max-w-4xl mx-auto text-center py-20">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-[var(--color-gold-muted)] text-[var(--color-gold)] mb-6">
            <svg width="32" height="32" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.5">
              <rect x="4" y="6" width="24" height="24" rx="3" />
              <line x1="21" y1="2" x2="21" y2="8" />
              <line x1="11" y1="2" x2="11" y2="8" />
              <line x1="4" y1="14" x2="28" y2="14" />
            </svg>
          </div>
          <h1 className="text-[var(--text-3xl)] md:text-[var(--text-5xl)] font-bold font-[var(--font-display)] mb-4">
            {dict.nav.thisWeek}
          </h1>
          <p className="text-[var(--text-lg)] text-[var(--color-text-secondary)] mb-8 max-w-md mx-auto">
            {dict.common.comingSoon}
          </p>
          <div className="inline-block px-6 py-3 rounded-[var(--radius-full)] border border-[var(--color-border-gold)] text-[var(--color-gold)] text-[var(--text-sm)]">
            {dict.common.comingSoon}
          </div>
        </div>
      </div>
      <FooterSection lang={locale} dict={dict} />
    </>
  );
}
