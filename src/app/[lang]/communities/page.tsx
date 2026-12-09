import type { Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { localeNames, locales } from "@/lib/i18n/config";
import { whatsappLink } from "@/lib/constants";
import { FooterSection } from "@/components/sections/FooterSection";

const languageFlags: Record<string, string> = {
  en: "🇬🇧",
  es: "🇪🇸",
  de: "🇩🇪",
  fr: "🇫🇷",
  it: "🇮🇹",
  ar: "🇸🇦",
  ru: "🇷🇺",
};

export default async function CommunitiesPage({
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
          {/* Page header */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-[var(--color-gold-muted)] text-[var(--color-gold)] mb-6">
              <svg width="32" height="32" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 27v-2.67a5.33 5.33 0 00-5.33-5.33H9.33A5.33 5.33 0 004 24.33V27" />
                <circle cx="13" cy="9" r="5.33" />
                <path d="M28 27v-2.67a5.33 5.33 0 00-4-5.17" />
                <path d="M20 3.17a5.33 5.33 0 010 11.17" />
              </svg>
            </div>
            <h1 className="text-[var(--text-3xl)] md:text-[var(--text-5xl)] font-bold font-[var(--font-display)] mb-4">
              {dict.nav.community}
            </h1>
            {/* i18n TODO: add community description to dictionaries */}
            <p className="text-[var(--text-lg)] text-[var(--color-text-secondary)] max-w-lg mx-auto">
              Join our WhatsApp communities and connect with locals and travelers in your language.
            </p>
          </div>

          {/* Language communities grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-16">
            {locales.map((l) => (
              <div
                key={l}
                className="relative overflow-hidden rounded-[var(--radius-xl)] bg-[var(--color-bg-card)] border border-[var(--color-border)] p-6"
              >
                <div className="flex items-center gap-4">
                  <span className="text-3xl" role="img" aria-label={localeNames[l]}>
                    {languageFlags[l]}
                  </span>
                  <div className="flex-1">
                    <h3 className="text-[var(--text-base)] font-semibold text-[var(--color-text-primary)] mb-0.5">
                      Mallorca as Local — {localeNames[l]}
                    </h3>
                    <p className="text-[var(--text-sm)] text-[var(--color-text-muted)]">
                      WhatsApp Community
                    </p>
                  </div>
                  <span className="px-3 py-1 rounded-[var(--radius-full)] bg-[var(--color-gold-muted)] text-[var(--text-xs)] text-[var(--color-gold)] font-medium">
                    {dict.common.comingSoon}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Community rules */}
          <div className="bg-[var(--color-bg-card)] border border-[var(--color-border)] rounded-[var(--radius-xl)] p-6 md:p-8 mb-8">
            {/* i18n TODO: add community rules translations */}
            <h2 className="text-[var(--text-xl)] font-bold font-[var(--font-display)] mb-6">
              Community Guidelines
            </h2>
            <ul className="space-y-4">
              {[
                { icon: "🤝", text: "Respect all members — be kind and constructive." },
                { icon: "🚫", text: "No spam, promotional content, or unsolicited advertising." },
                { icon: "✨", text: "Share genuine experiences and honest recommendations." },
                { icon: "🛡", text: "Report inappropriate content to community administrators." },
                { icon: "🔒", text: "Be mindful of your privacy — don't share personal information publicly." },
              ].map((rule) => (
                <li key={rule.icon} className="flex items-start gap-3">
                  <span className="text-lg flex-shrink-0 mt-0.5" role="img" aria-hidden="true">
                    {rule.icon}
                  </span>
                  <span className="text-[var(--text-sm)] text-[var(--color-text-secondary)] leading-relaxed">
                    {rule.text}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Privacy notice */}
          <div className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-[var(--radius-lg)] p-5 mb-8">
            <p className="text-[var(--text-xs)] text-[var(--color-text-muted)] leading-relaxed">
              Communities are managed via WhatsApp. By joining, you agree to WhatsApp&apos;s Terms of Service and Privacy Policy.
              Community administrators may moderate content and remove members who violate community guidelines.
              Your phone number is visible to other members as per WhatsApp&apos;s community features.
            </p>
          </div>

          {/* Contact */}
          <div className="text-center">
            <p className="text-[var(--text-sm)] text-[var(--color-text-secondary)] mb-4">
              Have questions about our communities?
            </p>
            <a
              href={whatsappLink("Hi! I'd like to know more about Mallorca as Local communities.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#25D366] text-white font-semibold rounded-[var(--radius-full)] text-[var(--text-sm)] no-underline hover:bg-[#20bd5a] transition-colors"
            >
              <svg width="18" height="18" viewBox="0 0 18 18" fill="currentColor">
                <path d="M9 0C4.03 0 0 4.03 0 9c0 1.6.42 3.1 1.15 4.4L0 18l4.73-1.24A8.94 8.94 0 009 18c4.97 0 9-4.03 9-9s-4.03-9-9-9zm4.69 12.72c-.2.56-1.18 1.07-1.64 1.14-.43.07-.97.1-1.56-.1-.36-.12-.83-.27-1.42-.53-2.5-1.08-4.13-3.6-4.25-3.77-.12-.17-.97-1.29-.97-2.46s.61-1.74.83-1.98c.21-.24.47-.3.63-.3h.45c.15 0 .34-.06.53.4.2.47.68 1.65.74 1.77.06.12.1.26.02.42-.09.15-.13.25-.26.38l-.38.45c-.13.13-.27.27-.12.53.15.26.68 1.12 1.46 1.81 1 .9 1.86 1.17 2.12 1.3.26.13.42.12.57-.07.15-.18.68-.79.86-1.06.18-.27.36-.22.6-.13.25.09 1.58.74 1.84.88.27.13.45.2.52.31.07.12.07.65-.13 1.22z" />
              </svg>
              Contact Us on WhatsApp
            </a>
          </div>
        </div>
      </div>
      <FooterSection lang={locale} dict={dict} />
    </>
  );
}
