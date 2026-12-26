"use client";

import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { InView } from "@/components/motion-primitives/in-view";

interface ConciergeServicesProps {
  lang: Locale;
  dict: Dictionary;
}

const SERVICE_ICONS: Record<string, string> = {
  privateJets: "M3.75 12h16.5m-16.5 3.75h16.5M3.75 19.5h16.5M5.625 4.5h12.75a1.875 1.875 0 010 3.75H5.625a1.875 1.875 0 010-3.75z",
  yachts: "M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-1.605.42-3.113 1.157-4.418",
  jetSki: "M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z",
  villas: "M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25",
  shisha: "M15.362 5.214A8.252 8.252 0 0112 21 8.25 8.25 0 016.038 7.048 8.287 8.287 0 009 9.6a8.983 8.983 0 013.361-6.867 8.21 8.21 0 003 2.48z",
  photography: "M6.827 6.175A2.31 2.31 0 015.186 7.23c-.38.054-.757.112-1.134.175C2.999 7.58 2.25 8.507 2.25 9.574V18a2.25 2.25 0 002.25 2.25h15A2.25 2.25 0 0021.75 18V9.574c0-1.067-.75-1.994-1.802-2.169a47.865 47.865 0 00-1.134-.175 2.31 2.31 0 01-1.64-1.055l-.822-1.316a2.192 2.192 0 00-1.736-1.039 48.774 48.774 0 00-5.232 0 2.192 2.192 0 00-1.736 1.039l-.821 1.316z M15 12.75a3 3 0 11-6 0 3 3 0 016 0z",
  barber: "M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.455 2.456L21.75 6l-1.036.259a3.375 3.375 0 00-2.455 2.456z",
  nightlife: "M9 9l10.5-3m0 6.553v3.75a2.25 2.25 0 01-1.632 2.163l-1.32.377a1.803 1.803 0 11-.99-3.467l2.31-.66a2.25 2.25 0 001.632-2.163zm0 0V2.34A1.125 1.125 0 0010.846 1.3l-8.054 2.302A1.125 1.125 0 002 4.722V18.46a2.25 2.25 0 001.632 2.163l1.32.377a1.803 1.803 0 10.99-3.467l-2.31-.66A2.25 2.25 0 012 14.71V4.722l8.054-2.302",
};

type ServiceKey = "privateJets" | "yachts" | "jetSki" | "villas" | "shisha" | "photography" | "barber" | "nightlife";

const SERVICES: ServiceKey[] = [
  "privateJets",
  "yachts",
  "jetSki",
  "villas",
  "shisha",
  "photography",
  "barber",
  "nightlife",
];

export function ConciergeServices({ dict }: ConciergeServicesProps) {
  const c = dict.concierge;

  return (
    <section id="services" className="py-[var(--section-gap)] md:py-[var(--section-gap-lg)] px-[var(--gutter)]">
      <div className="max-w-6xl mx-auto">
        <InView
          variants={{
            hidden: { opacity: 0, y: 30 },
            visible: { opacity: 1, y: 0 },
          }}
          transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
          viewOptions={{ once: true, margin: "-100px" }}
        >
          <div className="text-center mb-16 md:mb-20">
            <p className="text-[var(--text-xs)] tracking-[0.3em] uppercase text-[var(--color-gold)] mb-4 font-medium">
              {c.services}
            </p>
            <p className="text-[var(--text-base)] text-[var(--color-text-secondary)] max-w-md mx-auto">
              {c.servicesSubtitle}
            </p>
          </div>
        </InView>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {SERVICES.map((key, i) => (
            <InView
              key={key}
              variants={{
                hidden: { opacity: 0, y: 24, scale: 0.96 },
                visible: { opacity: 1, y: 0, scale: 1 },
              }}
              transition={{
                duration: 0.6,
                delay: i * 0.08,
                ease: [0.25, 0.46, 0.45, 0.94],
              }}
              viewOptions={{ once: true, margin: "-60px" }}
            >
              <div className="group relative p-6 md:p-8 rounded-[var(--radius-lg)] bg-[var(--glass-bg)] border border-[var(--glass-border)] backdrop-blur-sm transition-all duration-500 hover:bg-[var(--glass-bg-hover)] hover:border-[var(--color-border-gold)] hover:shadow-[var(--shadow-glow)]">
                <div className="w-10 h-10 mb-5 flex items-center justify-center rounded-full bg-[var(--color-gold-muted)]">
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="var(--color-gold)"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d={SERVICE_ICONS[key]} />
                  </svg>
                </div>
                <h3 className="text-[var(--text-base)] font-semibold text-[var(--color-text-primary)] mb-2 font-[var(--font-display)]">
                  {c[key as keyof typeof c] as string}
                </h3>
                <p className="text-[var(--text-sm)] text-[var(--color-text-secondary)] leading-relaxed">
                  {c[`${key}Desc` as keyof typeof c] as string}
                </p>
              </div>
            </InView>
          ))}
        </div>
      </div>
    </section>
  );
}
