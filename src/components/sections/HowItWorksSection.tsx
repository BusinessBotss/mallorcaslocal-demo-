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
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <circle cx="16" cy="16" r="12" stroke="currentColor" strokeWidth="1.5" />
        <path d="M19.5 12.5l-5 3-2 6 5-3 2-6z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    number: "02",
    key: "select" as const,
    descKey: "selectDesc" as const,
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <path d="M22 10H10a2 2 0 00-2 2v12a2 2 0 002 2h12a2 2 0 002-2V12a2 2 0 00-2-2z" stroke="currentColor" strokeWidth="1.5" />
        <path d="M12.5 16.5l2.5 2.5 5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M20 6h-8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    number: "03",
    key: "request" as const,
    descKey: "requestDesc" as const,
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <path d="M4 26l2-6 14-14a2.83 2.83 0 014 4L10 24l-6 2z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M18 10l4 4" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    ),
  },
];

export function HowItWorksSection({ dict }: HowItWorksSectionProps) {
  return (
    <section className="py-[var(--section-gap)] px-[var(--gutter)] bg-[var(--color-surface)]">
      <div className="max-w-5xl mx-auto">
        {/* Section header */}
        <FadeIn>
          <div className="text-center mb-16">
            <h2 className="text-[var(--text-3xl)] md:text-[var(--text-4xl)] font-bold font-[var(--font-display)] mb-3">
              {dict.sections.howItWorks}
            </h2>
          </div>
        </FadeIn>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {steps.map((step, i) => (
            <FadeIn key={step.key} delay={i * 150}>
            <div className="text-center relative">
              {/* Connecting line (desktop only) */}
              {i < steps.length - 1 && (
                <div className="hidden md:block absolute top-10 left-[60%] w-[80%] h-px bg-gradient-to-r from-[var(--color-gold)] to-transparent opacity-20" />
              )}

              {/* Icon circle */}
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-full border border-[var(--color-border-gold)] text-[var(--color-gold)] mb-6 bg-[var(--color-gold-muted)]">
                {step.icon}
              </div>

              {/* Step number */}
              <p className="text-[var(--text-xs)] tracking-[0.2em] text-[var(--color-gold)] mb-2 font-medium">
                {step.number}
              </p>

              {/* Title */}
              <h3 className="text-[var(--text-xl)] font-semibold mb-3 font-[var(--font-display)]">
                {dict.sections[step.key]}
              </h3>

              {/* Description */}
              <p className="text-[var(--text-sm)] text-[var(--color-text-secondary)] leading-relaxed max-w-xs mx-auto">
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
