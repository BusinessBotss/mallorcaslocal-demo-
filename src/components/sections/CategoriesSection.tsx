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
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <FadeIn>
          <div className="text-center mb-14">
            <p className="text-[var(--text-xs)] tracking-[0.25em] uppercase text-[var(--color-gold)] mb-3 font-medium">
              {dict.sections.categoriesSubtitle}
            </p>
            <h2 className="text-[var(--text-3xl)] md:text-[var(--text-4xl)] font-bold font-[var(--font-display)]">
              {dict.sections.categories}
            </h2>
          </div>
        </FadeIn>

        {/* Category grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-5">
          {categories.map((cat, i) => (
            <FadeIn key={cat.key} delay={i * 80}>
              <Link
                href={`/${lang}${categoryRoutes[cat.key]}`}
                className="group relative overflow-hidden rounded-[var(--radius-xl)] bg-[var(--color-bg-card)] border border-[var(--color-border)] p-5 md:p-7 no-underline hover:border-[var(--color-border-gold)] transition-all duration-300 hover:shadow-[0_8px_30px_rgba(0,0,0,0.12)] hover:-translate-y-0.5"
              >
                {/* Icon */}
                <span className="text-2xl md:text-3xl block mb-3" role="img" aria-hidden="true">
                  {cat.icon}
                </span>

                {/* Label */}
                <h3 className="text-[var(--text-sm)] md:text-[var(--text-base)] font-semibold text-[var(--color-text-primary)] mb-1.5 group-hover:text-[var(--color-gold)] transition-colors duration-300">
                  {cat.label[lang]}
                </h3>

                {/* Description */}
                <p className="text-[var(--text-xs)] text-[var(--color-text-muted)] leading-relaxed line-clamp-2">
                  {cat.description[lang]}
                </p>

                {/* Hover arrow */}
                <div className="absolute top-5 right-5 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-2 group-hover:translate-x-0">
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 20 20"
                    fill="none"
                    className="text-[var(--color-gold)]"
                  >
                    <path
                      d="M4 10h12m0 0l-4-4m4 4l-4 4"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>

                {/* Gold glow on hover */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-[radial-gradient(ellipse_at_bottom_right,_rgba(201,169,110,0.06)_0%,_transparent_70%)] pointer-events-none" />
              </Link>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
