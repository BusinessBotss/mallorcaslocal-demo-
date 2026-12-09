import Link from "next/link";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { categories } from "@/data/venues";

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
        <div className="text-center mb-12">
          <h2 className="text-[var(--text-3xl)] md:text-[var(--text-4xl)] font-bold font-[var(--font-display)] mb-3">
            {dict.sections.categories}
          </h2>
          <p className="text-[var(--text-base)] text-[var(--color-text-secondary)]">
            {dict.sections.categoriesSubtitle}
          </p>
        </div>

        {/* Category grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {categories.map((cat) => (
            <Link
              key={cat.key}
              href={`/${lang}${categoryRoutes[cat.key]}`}
              className="group relative overflow-hidden rounded-[var(--radius-xl)] bg-[var(--color-bg-card)] border border-[var(--color-border)] p-6 md:p-8 no-underline hover:border-[var(--color-border-gold)] transition-all duration-300 hover:bg-[var(--color-bg-card-hover)]"
            >
              {/* Icon */}
              <span className="text-3xl md:text-4xl block mb-4" role="img" aria-hidden="true">
                {cat.icon}
              </span>

              {/* Label */}
              <h3 className="text-[var(--text-base)] md:text-[var(--text-lg)] font-semibold text-[var(--color-text-primary)] mb-2 group-hover:text-[var(--color-gold)] transition-colors duration-300">
                {cat.label[lang]}
              </h3>

              {/* Description */}
              <p className="text-[var(--text-xs)] md:text-[var(--text-sm)] text-[var(--color-text-muted)] leading-relaxed">
                {cat.description[lang]}
              </p>

              {/* Hover arrow */}
              <div className="absolute top-6 right-6 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-2 group-hover:translate-x-0">
                <svg
                  width="20"
                  height="20"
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
          ))}
        </div>
      </div>
    </section>
  );
}
