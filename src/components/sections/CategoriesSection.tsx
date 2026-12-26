"use client";

import Link from "next/link";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { categories } from "@/data/venues";
import { FadeIn } from "@/components/ui/FadeIn";

interface CategoriesSectionProps {
  lang: Locale;
  dict: Dictionary;
}

const categoryRoutes: Record<string, string> = {
  "food-drinks": "/explore?cat=food-drinks",
  "beach-clubs": "/explore?cat=beach-clubs",
  nightlife: "/nightlife",
  experiences: "/experiences",
  explore: "/explore",
  events: "/this-week",
};

export function CategoriesSection({ lang, dict }: CategoriesSectionProps) {
  return (
    <section className="py-[var(--section-gap)] px-[var(--gutter)]">
      <div className="max-w-6xl mx-auto">
        {/* Section header — centered, Apple-clean */}
        <FadeIn>
          <div className="text-center mb-12 md:mb-16">
            <p className="text-[var(--text-xs)] tracking-[0.2em] uppercase text-[var(--color-gold)] mb-3 font-medium">
              {dict.sections.categoriesSubtitle}
            </p>
            <h2 className="text-[var(--text-3xl)] md:text-[var(--text-4xl)] font-bold font-[var(--font-display)]">
              {dict.sections.categories}
            </h2>
          </div>
        </FadeIn>

        {/* Symmetric grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
          {categories.map((cat, i) => (
            <FadeIn key={cat.key} delay={i * 60}>
              <Link
                href={`/${lang}${categoryRoutes[cat.key]}`}
                className="group block rounded-[var(--radius-xl)] bg-[var(--glass-bg)] border border-[var(--glass-border)] p-5 md:p-7 no-underline transition-all duration-500 ease-[var(--ease-spring)] hover:bg-[var(--glass-bg-hover)] hover:border-[var(--color-border-hover)] hover:-translate-y-1 hover:shadow-[var(--shadow-lg)]"
              >
                {/* Icon */}
                <span className="text-2xl md:text-3xl block mb-4" role="img" aria-hidden="true">
                  {cat.icon}
                </span>

                {/* Label */}
                <h3 className="text-[var(--text-sm)] md:text-[var(--text-base)] font-semibold text-[var(--color-text-primary)] mb-1.5 transition-colors duration-300 group-hover:text-[var(--color-gold)]">
                  {cat.label[lang]}
                </h3>

                {/* Description */}
                <p className="text-[var(--text-xs)] text-[var(--color-text-muted)] leading-relaxed line-clamp-2">
                  {cat.description[lang]}
                </p>

                {/* Subtle arrow */}
                <div className="mt-4 flex items-center gap-1 text-[var(--color-text-muted)] opacity-0 group-hover:opacity-100 transition-all duration-500 -translate-x-1 group-hover:translate-x-0">
                  <span className="text-[var(--text-xs)] text-[var(--color-gold)]">
                    {dict.common?.viewAll || "View"}
                  </span>
                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 16 16"
                    fill="none"
                    className="text-[var(--color-gold)]"
                  >
                    <path
                      d="M3 8h10m0 0l-3-3m3 3l-3 3"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              </Link>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
