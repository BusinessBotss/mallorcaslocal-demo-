import type { Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { FooterSection } from "@/components/sections/FooterSection";

export default async function GalleryPage({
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
              <rect x="4" y="4" width="24" height="24" rx="3" />
              <circle cx="11" cy="11" r="2" />
              <path d="M28 20l-6-6-14 14" />
            </svg>
          </div>
          <h1 className="text-[var(--text-3xl)] md:text-[var(--text-5xl)] font-bold font-[var(--font-display)] mb-4">
            Gallery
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
