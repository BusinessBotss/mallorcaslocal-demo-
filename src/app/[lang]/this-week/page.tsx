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
        <div className="max-w-5xl mx-auto">
          {/* Page header */}
          <div className="mb-12">
            <h1 className="text-[var(--text-3xl)] md:text-[var(--text-5xl)] font-bold font-[var(--font-display)] mb-3">
              {dict.nav.thisWeek}
            </h1>
            <p className="text-[var(--text-base)] text-[var(--color-text-secondary)] max-w-lg">
              {/* TODO: i18n */}
              Content is curated weekly by our local team. Stay tuned for the latest recommendations, events, and insider tips.
            </p>
          </div>

          {/* Mallorca Weekly — Latest Episode */}
          <section className="mb-12">
            <div className="flex items-center gap-3 mb-6">
              <h2 className="text-[var(--text-2xl)] font-bold font-[var(--font-display)]">
                Mallorca Weekly
              </h2>
              <span className="px-3 py-1 rounded-[var(--radius-full)] bg-[var(--color-gold-muted)] text-[var(--text-xs)] text-[var(--color-gold)] font-medium">
                {dict.common.comingSoon}
              </span>
            </div>
            <div className="rounded-[var(--radius-xl)] bg-[var(--color-bg-card)] border border-[var(--color-border)] overflow-hidden">
              <div className="aspect-video bg-gradient-to-br from-[var(--color-bg-card)] to-[var(--color-bg-elevated)] flex items-center justify-center">
                <div className="text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[var(--color-gold-muted)] text-[var(--color-gold)] mb-4">
                    <svg width="28" height="28" viewBox="0 0 28 28" fill="currentColor">
                      <path d="M10.5 7v14l11-7z" />
                    </svg>
                  </div>
                  <p className="text-[var(--text-sm)] text-[var(--color-text-muted)]">
                    {/* TODO: i18n */}
                    Video episodes coming soon
                  </p>
                </div>
              </div>
              <div className="p-6">
                <p className="text-[var(--text-sm)] text-[var(--color-text-secondary)]">
                  {/* TODO: i18n */}
                  Your weekly video guide to what&apos;s happening in Mallorca — presented by our local team with insider recommendations, event highlights, and hidden gems.
                </p>
              </div>
            </div>
          </section>

          {/* Weekly Highlights */}
          <section className="mb-12">
            <h2 className="text-[var(--text-2xl)] font-bold font-[var(--font-display)] mb-6">
              {/* TODO: i18n */}
              Weekly Highlights
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="rounded-[var(--radius-xl)] bg-[var(--color-bg-card)] border border-[var(--color-border)] p-6 flex flex-col items-center justify-center min-h-[200px] text-center"
                >
                  <div className="w-12 h-12 rounded-full bg-[var(--color-gold-muted)] flex items-center justify-center mb-4">
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="var(--color-gold)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M10 2v16M2 10h16" />
                    </svg>
                  </div>
                  <p className="text-[var(--text-sm)] text-[var(--color-text-muted)]">
                    {dict.common.comingSoon}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Upcoming Events */}
          <section className="mb-12">
            <div className="flex items-center gap-3 mb-6">
              <h2 className="text-[var(--text-2xl)] font-bold font-[var(--font-display)]">
                {/* TODO: i18n */}
                Upcoming Events
              </h2>
              <span className="px-3 py-1 rounded-[var(--radius-full)] bg-[var(--color-gold-muted)] text-[var(--text-xs)] text-[var(--color-gold)] font-medium">
                {dict.common.comingSoon}
              </span>
            </div>
            <div className="rounded-[var(--radius-xl)] bg-[var(--color-bg-card)] border border-[var(--color-border)] p-8 text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[var(--color-gold-muted)] text-[var(--color-gold)] mb-4">
                <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <rect x="3" y="5" width="22" height="20" rx="3" />
                  <line x1="19" y1="2" x2="19" y2="7" />
                  <line x1="9" y1="2" x2="9" y2="7" />
                  <line x1="3" y1="11" x2="25" y2="11" />
                </svg>
              </div>
              <p className="text-[var(--text-base)] text-[var(--color-text-secondary)] mb-2">
                {/* TODO: i18n */}
                No upcoming events listed yet.
              </p>
              <p className="text-[var(--text-sm)] text-[var(--color-text-muted)]">
                {/* TODO: i18n */}
                Events are verified by our local team before being published. Check back soon.
              </p>
            </div>
          </section>

          {/* Editorial note */}
          <div className="text-center py-6">
            <p className="text-[var(--text-xs)] text-[var(--color-text-muted)] italic">
              {/* TODO: i18n */}
              Content is curated weekly by our local team. We only publish events and recommendations that have been verified.
            </p>
          </div>
        </div>
      </div>
      <FooterSection lang={locale} dict={dict} />
    </>
  );
}
