"use client";

import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { whatsappLink } from "@/lib/constants";
import { InView } from "@/components/motion-primitives/in-view";

interface ConciergeContactProps {
  lang: Locale;
  dict: Dictionary;
}

export function ConciergeContact({ lang, dict }: ConciergeContactProps) {
  const c = dict.concierge;
  const year = new Date().getFullYear();

  return (
    <section id="contact" className="py-[var(--section-gap)] md:py-[var(--section-gap-lg)] px-[var(--gutter)]">
      <div className="max-w-3xl mx-auto text-center">
        <InView
          variants={{
            hidden: { opacity: 0, y: 30 },
            visible: { opacity: 1, y: 0 },
          }}
          transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
          viewOptions={{ once: true, margin: "-80px" }}
        >
          <p className="text-[var(--text-xs)] tracking-[0.3em] uppercase text-[var(--color-gold)] mb-6 font-medium">
            {c.contactTitle}
          </p>
          <h2 className="text-[var(--text-2xl)] md:text-[var(--text-3xl)] font-light leading-[1.1] tracking-[-0.02em] font-[var(--font-display)] text-[var(--color-text-primary)] mb-6">
            {c.contactSubtitle}
          </h2>
          <p className="text-[var(--text-base)] text-[var(--color-text-secondary)] mb-10 max-w-lg mx-auto leading-relaxed">
            {c.privacy}
          </p>

          <a
            href={whatsappLink(c.whatsappMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="concierge-cta-glow inline-flex items-center gap-3 px-12 py-4 bg-[var(--color-gold)] text-[var(--color-text-inverse)] font-semibold rounded-[var(--radius-full)] text-[var(--text-base)] no-underline transition-all duration-500 hover:brightness-110 active:scale-[0.98]"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            {c.whatsappCta}
          </a>

          <p className="text-[var(--text-xs)] text-[var(--color-text-muted)] mt-8">
            {c.footerNote}
          </p>
        </InView>
      </div>

      <div className="max-w-6xl mx-auto mt-20 pt-8 border-t border-[var(--color-border)]">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-[var(--text-xs)] text-[var(--color-text-muted)]">
          <p>{dict.footer.copyright.replace("{year}", String(year))}</p>
          <div className="flex gap-6">
            <a href={`/${lang}/legal/privacy`} className="hover:text-[var(--color-text-secondary)] transition-colors">
              {dict.footer.privacy}
            </a>
            <a href={`/${lang}/legal/terms`} className="hover:text-[var(--color-text-secondary)] transition-colors">
              {dict.footer.terms}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
