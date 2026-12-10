"use client";

import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { FadeIn } from "@/components/ui/FadeIn";

interface HowItWorksSectionProps {
  lang: Locale;
  dict: Dictionary;
}

const steps = [
  {
    number: "01",
    key: "discover" as const,
    descKey: "discoverDesc" as const,
    icon: (
      <svg width="28" height="28" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="16" cy="16" r="12" />
        <path d="M19.5 12.5l-5 3-2 6 5-3 2-6z" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    number: "02",
    key: "select" as const,
    descKey: "selectDesc" as const,
    icon: (
      <svg width="28" height="28" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 10H10a2 2 0 00-2 2v12a2 2 0 002 2h12a2 2 0 002-2V12a2 2 0 00-2-2z" />
        <path d="M12.5 16.5l2.5 2.5 5-5" />
        <path d="M20 6h-8" />
      </svg>
    ),
  },
  {
    number: "03",
    key: "request" as const,
    descKey: "requestDesc" as const,
    icon: (
      <svg width="28" height="28" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 26l2-6 14-14a2.83 2.83 0 014 4L10 24l-6 2z" />
        <path d="M18 10l4 4" />
      </svg>
    ),
  },
];

export function HowItWorksSection({ dict }: HowItWorksSectionProps) {
  return (
    <section className="py-[var(--section-gap)] md:py-[var(--section-gap-lg)] px-[var(--gutter)]">
      <div className="max-w-5xl mx-auto">
        {/* Section header */}
        <FadeIn>
          <div className="text-center mb-14 md:mb-20">
            <p className="text-[var(--text-xs)] tracking-[0.2em] uppercase text-[var(--color-gold)] mb-3 font-medium">
              Simple process
            </p>
            <h2 className="text-[var(--text-3xl)] md:text-[var(--text-4xl)] font-bold font-[var(--font-display)]">
              {dict.sections.howItWorks}
            </h2>
          </div>
        </FadeIn>

        {/* Symmetric 3-column steps */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {steps.map((step, i) => (
            <FadeIn key={step.key} delay={i * 120}>
              <div className="text-center rounded-[var(--radius-xl)] bg-[var(--glass-bg)] border border-[var(--glass-border)] p-8 md:p-10 transition-all duration-500 hover:bg-[var(--glass-bg-hover)] hover:border-[var(--color-border-hover)]">
                {/* Icon */}
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-[var(--radius-lg)] bg-[var(--color-gold-muted)] text-[var(--color-gold)] mb-6">
                  {step.icon}
                </div>

                {/* Step label */}
                <p className="text-[var(--text-xs)] tracking-[0.15em] text-[var(--color-gold)] mb-3 font-semibold">
                  STEP {step.number}
                </p>

                {/* Title */}
                <h3 className="text-[var(--text-lg)] font-semibold mb-3 font-[var(--font-display)]">
                  {dict.sections[step.key]}
                </h3>

                {/* Description */}
                <p className="text-[var(--text-sm)] text-[var(--color-text-secondary)] leading-relaxed">
                  {dict.sections[step.descKey]}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
