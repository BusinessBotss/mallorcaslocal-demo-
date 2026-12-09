"use client";

import { useState } from "react";
import Link from "next/link";
import type { Locale } from "@/lib/i18n/config";
import { localeNames, locales } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";

interface HeaderProps {
  lang: Locale;
  dict: Dictionary;
}

export function Header({ lang, dict }: HeaderProps) {
  const [langOpen, setLangOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[var(--color-bg)]/80 backdrop-blur-xl border-b border-[var(--color-border)]">
      <div className="flex items-center justify-between h-[var(--nav-height)] px-[var(--gutter)] max-w-7xl mx-auto">
        <Link
          href={`/${lang}`}
          className="flex items-center gap-2 no-underline"
        >
          <span className="text-[var(--text-xl)] font-bold text-[var(--color-gold)] font-[var(--font-display)]">
            Mallorca
          </span>
          <span className="text-[var(--text-sm)] text-[var(--color-text-secondary)] font-light tracking-wider uppercase">
            as Local
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-6">
          <Link
            href={`/${lang}`}
            className="text-[var(--text-sm)] text-[var(--color-text-secondary)] hover:text-[var(--color-gold)] transition-colors duration-200 no-underline"
          >
            {dict.nav.home}
          </Link>
          <Link
            href={`/${lang}/explore`}
            className="text-[var(--text-sm)] text-[var(--color-text-secondary)] hover:text-[var(--color-gold)] transition-colors duration-200 no-underline"
          >
            {dict.nav.explore}
          </Link>
          <Link
            href={`/${lang}/this-week`}
            className="text-[var(--text-sm)] text-[var(--color-text-secondary)] hover:text-[var(--color-gold)] transition-colors duration-200 no-underline"
          >
            {dict.nav.thisWeek}
          </Link>
          <Link
            href={`/${lang}/my-plan`}
            className="text-[var(--text-sm)] text-[var(--color-text-secondary)] hover:text-[var(--color-gold)] transition-colors duration-200 no-underline"
          >
            {dict.nav.myPlan}
          </Link>
        </nav>

        <div className="relative">
          <button
            onClick={() => setLangOpen(!langOpen)}
            className="flex items-center gap-1 px-3 py-1.5 rounded-[var(--radius-full)] border border-[var(--color-border)] text-[var(--text-xs)] text-[var(--color-text-secondary)] hover:border-[var(--color-gold)] hover:text-[var(--color-gold)] transition-all duration-200 bg-transparent cursor-pointer"
            aria-label="Change language"
          >
            {lang.toUpperCase()}
            <svg
              width="12"
              height="12"
              viewBox="0 0 12 12"
              fill="none"
              className={`transition-transform duration-200 ${langOpen ? "rotate-180" : ""}`}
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
              <div className="absolute right-0 top-full mt-2 z-50 bg-[var(--color-bg-elevated)] border border-[var(--color-border)] rounded-[var(--radius-lg)] overflow-hidden shadow-xl min-w-[140px]">
                {locales.map((l) => (
                  <Link
                    key={l}
                    href={`/${l}`}
                    onClick={() => setLangOpen(false)}
                    className={`block px-4 py-2.5 text-[var(--text-sm)] no-underline transition-colors duration-150 ${
                      l === lang
                        ? "text-[var(--color-gold)] bg-[var(--color-gold-muted)]"
                        : "text-[var(--color-text-secondary)] hover:bg-[var(--color-bg-card)] hover:text-[var(--color-text-primary)]"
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
