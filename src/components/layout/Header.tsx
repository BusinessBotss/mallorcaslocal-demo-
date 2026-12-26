"use client";

import { ReviewNav, useReview } from "@/components/layout/CedeReview";
import { useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import type { Locale } from "@/lib/i18n/config";
import { localeNames, locales } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";

interface HeaderProps {
  lang: Locale;
  dict: Dictionary;
}

export function Header({ lang, dict }: HeaderProps) {
  const path = usePathname();
  const {active: discovery, trip} = useReview();
  const [langOpen, setLangOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[var(--color-bg)]/70 backdrop-blur-2xl border-b border-[var(--color-border)]">
      <div className="flex items-center justify-between h-[var(--nav-height)] px-[var(--gutter)] max-w-6xl mx-auto">
        {/* Logo */}
        <Link
          href={discovery ? `/${lang}/cede` : `/${lang}`}
          className="flex items-center gap-2 no-underline min-h-[44px]"
        >
          <span className="text-[var(--text-lg)] font-bold text-[var(--color-gold)] font-[var(--font-display)] tracking-tight">
            Mallorca
          </span>
          <span className="text-[var(--text-xs)] text-[var(--color-text-muted)] font-medium tracking-[0.15em] uppercase">
            as Local
          </span>
        </Link>

        {/* Desktop nav — clean, spaced */}
        {discovery ? <ReviewNav lang={lang} dict={dict} /> : <nav className="hidden md:flex items-center gap-8">
          <Link
            href={`/${lang}`}
            className="py-2 min-h-[44px] flex items-center text-[var(--text-sm)] text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-colors duration-300 no-underline"
          >
            {dict.nav.home}
          </Link>
          <Link
            href={`/${lang}/explore`}
            className="py-2 min-h-[44px] flex items-center text-[var(--text-sm)] text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-colors duration-300 no-underline"
          >
            {dict.nav.explore}
          </Link>
          <Link
            href={`/${lang}/this-week`}
            className="py-2 min-h-[44px] flex items-center text-[var(--text-sm)] text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-colors duration-300 no-underline"
          >
            {dict.nav.thisWeek}
          </Link>
          <Link
            href={`/${lang}/my-plan`}
            className="py-2 min-h-[44px] flex items-center text-[var(--text-sm)] text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-colors duration-300 no-underline"
          >
            {dict.nav.myPlan}
          </Link>
        </nav>}

        {/* Language picker */}
        <div className="relative">
          <button
            onClick={() => setLangOpen(!langOpen)}
            className="flex items-center gap-1 px-3 py-1.5 min-h-[44px] rounded-[var(--radius-full)] border border-[var(--color-border)] text-[var(--text-xs)] text-[var(--color-text-muted)] hover:border-[var(--color-border-hover)] hover:text-[var(--color-text-secondary)] transition-all duration-300 bg-transparent cursor-pointer"
            aria-label={`${lang.toUpperCase()} · ${localeNames[lang]}`}
            aria-expanded={langOpen}
          >
            {lang.toUpperCase()}
            <svg
              width="10"
              height="10"
              viewBox="0 0 12 12"
              fill="none"
              className={`transition-transform duration-300 ${langOpen ? "rotate-180" : ""}`}
            >
              <path
                d="M3 4.5L6 7.5L9 4.5"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>

          {langOpen && (
            <>
              <div
                className="fixed inset-0 z-40"
                onClick={() => setLangOpen(false)}
              />
              <div className="absolute right-0 top-full mt-2 z-50 bg-[var(--color-bg-elevated)] border border-[var(--color-border)] rounded-[var(--radius-lg)] overflow-hidden shadow-[var(--shadow-lg)] min-w-[140px] backdrop-blur-2xl">
                {locales.map((l) => (
                  <Link
                    key={l}
                    href={discovery ? `/${l}${path.slice(lang.length+1)}${path.endsWith("/preview") ? trip ? "#trip" : "#groups" : ""}` : `/${l}`}
                    onClick={() => setLangOpen(false)}
                    className={`block px-4 py-2.5 text-[var(--text-sm)] no-underline transition-colors duration-200 ${
                      l === lang
                        ? "text-[var(--color-gold)] bg-[var(--color-gold-muted)]"
                        : "text-[var(--color-text-secondary)] hover:bg-[var(--color-bg-card-hover)] hover:text-[var(--color-text-primary)]"
                    }`}
                  >
                    {localeNames[l]}
                  </Link>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
