"use client";

import { useState } from "react";
import Link from "next/link";
import { usePlan } from "@/lib/plan-context";
import { venues, CLOUDINARY_BASE } from "@/data/venues";
import { approvedReferrers, referralLabels } from "@/data/referrals";
import { VenueImage } from "@/components/ui/VenueImage";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";

interface MyPlanContentProps {
  lang: Locale;
  dict: Dictionary;
}

export function MyPlanContent({ lang, dict }: MyPlanContentProps) {
  const { items, removeItem, clearPlan, itemCount, getWhatsAppUrl } = usePlan();
  const [dates, setDates] = useState("");
  const [guests, setGuests] = useState("");
  const [notes, setNotes] = useState("");
  const [referrer, setReferrer] = useState("");

  if (itemCount === 0) {
    return (
      <>
        <div className="text-center py-20 bg-[var(--glass-bg)] border border-[var(--glass-border)] rounded-[var(--radius-xl)]">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-[var(--color-gold-muted)] text-[var(--color-gold)] mb-6">
            <svg
              width="32"
              height="32"
              viewBox="0 0 32 32"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M26.68 5.88a7.33 7.33 0 00-10.37 0L16 6.19 15.69 5.88a7.33 7.33 0 00-10.37 10.37l.31.31L16 26.93l10.37-10.37.31-.31a7.33 7.33 0 000-10.37z" />
            </svg>
          </div>
          <h2 className="text-[var(--text-xl)] font-semibold mb-3">
            {dict.plan.empty}
          </h2>
          <p className="text-[var(--text-base)] text-[var(--color-text-secondary)] mb-8 max-w-md mx-auto">
            {dict.plan.emptyDesc}
          </p>
          <Link
            href={`/${lang}/explore`}
            className="inline-flex items-center justify-center px-8 py-4 bg-[var(--color-gold)] text-[var(--color-text-inverse)] font-semibold rounded-[var(--radius-full)] text-[var(--text-base)] no-underline hover:bg-[var(--color-gold-light)] transition-colors"
          >
            {dict.plan.startExploring}
          </Link>
        </div>
        <p className="mt-6 text-[var(--text-xs)] text-[var(--color-text-muted)] text-center">
          {dict.plan.disclaimer}
        </p>
      </>
    );
  }

  function handleClear() {
    if (window.confirm(dict.plan.clear + "?")) {
      clearPlan();
    }
  }

  const refLabel = referralLabels[lang] || referralLabels.en;

  const prefsLabels: Record<string, Record<string, string>> = {
    preferences: { en: "Preferences", es: "Preferencias", de: "Präferenzen", fr: "Préférences", it: "Preferenze", ar: "التفضيلات", ru: "Предпочтения" },
    dates: { en: "Preferred dates", es: "Fechas preferidas", de: "Bevorzugte Termine", fr: "Dates souhaitées", it: "Date preferite", ar: "التواريخ المفضلة", ru: "Предпочтительные даты" },
    guests: { en: "Number of guests", es: "Número de invitados", de: "Anzahl der Gäste", fr: "Nombre d'invités", it: "Numero di ospiti", ar: "عدد الضيوف", ru: "Количество гостей" },
    datesPlaceholder: { en: "e.g. Dec 15-20", es: "ej. 15-20 Dic", de: "z.B. 15.-20. Dez", fr: "ex. 15-20 déc.", it: "es. 15-20 Dic", ar: "مثال: 15-20 ديسمبر", ru: "напр. 15-20 дек" },
    guestsPlaceholder: { en: "e.g. 2 adults", es: "ej. 2 adultos", de: "z.B. 2 Erwachsene", fr: "ex. 2 adultes", it: "es. 2 adulti", ar: "مثال: بالغين 2", ru: "напр. 2 взрослых" },
  };

  const waUrl = getWhatsAppUrl(lang, venues, {
    dates: dates || undefined,
    guests: guests || undefined,
    notes: notes || undefined,
    referrer: referrer || undefined,
  });

  return (
    <>
      {/* Item count & clear */}
      <div className="flex items-center justify-between mb-6">
        <p className="text-[var(--text-sm)] text-[var(--color-text-secondary)]">
          {itemCount} {dict.plan.items}
        </p>
        <button
          onClick={handleClear}
          className="text-[var(--text-sm)] text-[var(--color-text-muted)] hover:text-[var(--color-error)] transition-colors bg-transparent border-none cursor-pointer"
        >
          {dict.plan.clear}
        </button>
      </div>

      {/* Itinerary list */}
      <div className="flex flex-col gap-3 mb-8">
        {items.map((item, idx) => {
          const venue = venues.find((v) => v.slug === item.venueSlug);
          if (!venue) return null;

          return (
            <div
              key={item.venueSlug}
              className="flex items-start gap-4 p-4 bg-[var(--glass-bg)] border border-[var(--glass-border)] rounded-[var(--radius-lg)] group"
            >
              {/* Thumbnail */}
              <div className="flex-shrink-0 relative w-14 h-14 rounded-[var(--radius-md)] overflow-hidden">
                <VenueImage
                  src={`${CLOUDINARY_BASE}/w_112,h_112,c_fill,q_auto,f_auto/${venue.image}`}
                  alt={venue.name}
                  sizes="56px"
                  className="object-cover"
                />
                <span className="absolute bottom-0.5 right-0.5 flex items-center justify-center w-5 h-5 rounded-full bg-black/70 text-white text-[10px] font-bold">
                  {idx + 1}
                </span>
              </div>

              {/* Info */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="text-[var(--text-base)] font-semibold truncate">
                    {venue.name}
                  </h3>
                  <span className="flex-shrink-0 px-2 py-0.5 bg-[var(--color-gold-muted)] text-[var(--text-xs)] text-[var(--color-gold)] rounded-[var(--radius-full)]">
                    {dict.categories[venue.category as keyof typeof dict.categories]}
                  </span>
                </div>
                <p className="text-[var(--text-sm)] text-[var(--color-text-secondary)] truncate">
                  {venue.tagline[lang]}
                </p>
                <p className="text-[var(--text-xs)] text-[var(--color-text-muted)] mt-1 flex items-center gap-1">
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                    <path
                      d="M6 6.5a1.5 1.5 0 100-3 1.5 1.5 0 000 3z"
                      stroke="currentColor"
                      strokeWidth="0.75"
                    />
                    <path
                      d="M6 11S2 7.5 2 5a4 4 0 018 0c0 2.5-4 6-4 6z"
                      stroke="currentColor"
                      strokeWidth="0.75"
                    />
                  </svg>
                  {venue.location}
                </p>
              </div>

              {/* Remove */}
              <button
                onClick={() => removeItem(item.venueSlug)}
                className="flex-shrink-0 p-1.5 rounded-full text-[var(--color-text-muted)] hover:text-[var(--color-error)] hover:bg-[var(--color-error)]/10 transition-colors bg-transparent border-none cursor-pointer opacity-60 group-hover:opacity-100"
                aria-label={dict.venue.removeFromPlan}
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 18 18"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <line x1="5" y1="5" x2="13" y2="13" />
                  <line x1="13" y1="5" x2="5" y2="13" />
                </svg>
              </button>
            </div>
          );
        })}
      </div>

      {/* Preferences */}
      <div className="bg-[var(--glass-bg)] border border-[var(--glass-border)] rounded-[var(--radius-xl)] p-5 mb-8">
        <h3 className="text-[var(--text-base)] font-semibold mb-4">
          {prefsLabels.preferences[lang] || "Preferences"}
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
          <div>
            <label
              htmlFor="plan-dates"
              className="block text-[var(--text-xs)] text-[var(--color-text-muted)] mb-1.5"
            >
              {prefsLabels.dates[lang] || "Preferred dates"}
            </label>
            <input
              id="plan-dates"
              type="text"
              value={dates}
              onChange={(e) => setDates(e.target.value)}
              placeholder={prefsLabels.datesPlaceholder[lang] || "e.g. Dec 15-20"}
              className="w-full px-3 py-2.5 bg-[var(--color-bg-elevated)] border border-[var(--color-border)] rounded-[var(--radius-md)] text-[var(--text-sm)] text-[var(--color-text-primary)] placeholder:text-[var(--color-text-muted)] focus:border-[var(--color-gold)] focus:outline-none transition-colors"
            />
          </div>
          <div>
            <label
              htmlFor="plan-guests"
              className="block text-[var(--text-xs)] text-[var(--color-text-muted)] mb-1.5"
            >
              {prefsLabels.guests[lang] || "Number of guests"}
            </label>
            <input
              id="plan-guests"
              type="text"
              value={guests}
              onChange={(e) => setGuests(e.target.value)}
              placeholder={prefsLabels.guestsPlaceholder[lang] || "e.g. 2 adults"}
              className="w-full px-3 py-2.5 bg-[var(--color-bg-elevated)] border border-[var(--color-border)] rounded-[var(--radius-md)] text-[var(--text-sm)] text-[var(--color-text-primary)] placeholder:text-[var(--color-text-muted)] focus:border-[var(--color-gold)] focus:outline-none transition-colors"
            />
          </div>
        </div>
        <div className="mb-4">
          <label
            htmlFor="plan-referrer"
            className="block text-[var(--text-xs)] text-[var(--color-text-muted)] mb-1.5"
          >
            {refLabel.label}
          </label>
          <select
            id="plan-referrer"
            value={referrer}
            onChange={(e) => setReferrer(e.target.value)}
            className="w-full px-3 py-2.5 bg-[var(--color-bg-elevated)] border border-[var(--color-border)] rounded-[var(--radius-md)] text-[var(--text-sm)] text-[var(--color-text-primary)] focus:border-[var(--color-gold)] focus:outline-none transition-colors appearance-none"
          >
            <option value="">{refLabel.placeholder}</option>
            {approvedReferrers.map((r) => (
              <option key={r.id} value={r.id}>
                {r.displayName}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label
            htmlFor="plan-notes"
            className="block text-[var(--text-xs)] text-[var(--color-text-muted)] mb-1.5"
          >
            {dict.plan.note}
          </label>
          <textarea
            id="plan-notes"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            rows={3}
            className="w-full px-3 py-2.5 bg-[var(--color-bg-elevated)] border border-[var(--color-border)] rounded-[var(--radius-md)] text-[var(--text-sm)] text-[var(--color-text-primary)] placeholder:text-[var(--color-text-muted)] focus:border-[var(--color-gold)] focus:outline-none transition-colors resize-none"
          />
        </div>
      </div>

      {/* WhatsApp CTA */}
      <a
        href={waUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center gap-2 w-full px-8 py-4 bg-[#25D366] text-white font-semibold rounded-[var(--radius-full)] text-[var(--text-base)] no-underline hover:bg-[#20bd5a] transition-colors"
      >
        <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
          <path d="M10 0C4.48 0 0 4.48 0 10c0 1.78.46 3.44 1.28 4.88L0 20l5.25-1.38A9.93 9.93 0 0010 20c5.52 0 10-4.48 10-10S15.52 0 10 0zm5.21 14.1c-.22.63-1.31 1.2-1.83 1.28-.48.07-1.07.1-1.73-.11-.4-.13-.92-.3-1.58-.59-2.78-1.2-4.59-4-4.73-4.19-.13-.19-1.07-1.43-1.07-2.74s.68-1.94.92-2.21c.24-.26.52-.33.7-.33h.5c.16 0 .38-.06.59.45.22.52.75 1.84.82 1.97.07.13.12.29.02.46-.1.17-.15.28-.29.43l-.43.5c-.15.14-.3.3-.13.59.17.29.75 1.25 1.62 2.01 1.12 1 2.06 1.3 2.35 1.45.29.15.46.13.63-.07.17-.2.75-.88.95-1.18.2-.3.4-.25.68-.15.28.1 1.75.82 2.05.97.3.15.5.22.57.35.07.13.07.72-.15 1.37z" />
        </svg>
        {dict.plan.sendViaWhatsapp}
      </a>

      {/* Disclaimer */}
      <p className="mt-4 text-[var(--text-xs)] text-[var(--color-text-muted)] text-center">
        {dict.plan.disclaimer}
      </p>
    </>
  );
}
