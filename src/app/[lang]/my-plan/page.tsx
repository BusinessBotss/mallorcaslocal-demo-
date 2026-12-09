import Link from "next/link";
import type { Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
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

          {/* Empty state */}
          <div className="text-center py-20 bg-[var(--color-bg-card)] border border-[var(--color-border)] rounded-[var(--radius-xl)]">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-[var(--color-gold-muted)] text-[var(--color-gold)] mb-6">
              <svg width="32" height="32" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M26.68 5.88a7.33 7.33 0 00-10.37 0L16 6.19 15.69 5.88a7.33 7.33 0 00-10.37 10.37l.31.31L16 26.93l10.37-10.37.31-.31a7.33 7.33 0 000-10.37z" />
              </svg>
            </div>
            <h2 className="text-[var(--text-xl)] font-semibold mb-3">
              {dict.plan.empty}
            </h2>
            <p className="text-[var(--text-base)] text-[var(--color-text-secondary)] mb-8 max-w-md mx-auto">
              {dict.plan.emptyDesc}
            </p>
            <Link
              href={`/${locale}/explore`}
              className="inline-flex items-center justify-center px-8 py-4 bg-[var(--color-gold)] text-[var(--color-text-inverse)] font-semibold rounded-[var(--radius-full)] text-[var(--text-base)] no-underline hover:bg-[var(--color-gold-light)] transition-colors"
            >
              {dict.plan.startExploring}
            </Link>
          </div>

          {/* Disclaimer */}
          <p className="mt-6 text-[var(--text-xs)] text-[var(--color-text-muted)] text-center">
            {dict.plan.disclaimer}
          </p>
        </div>
      </div>
      <FooterSection lang={locale} dict={dict} />
    </>
  );
}
