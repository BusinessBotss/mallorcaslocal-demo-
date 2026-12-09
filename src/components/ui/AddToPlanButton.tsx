"use client";

import { usePlan } from "@/lib/plan-context";
import type { Dictionary } from "@/lib/i18n/dictionaries";

interface AddToPlanButtonProps {
  slug: string;
  dict: Dictionary;
}

export function AddToPlanButton({ slug, dict }: AddToPlanButtonProps) {
  const { isInPlan, addItem, removeItem } = usePlan();
  const inPlan = isInPlan(slug);

  function handleClick() {
    if (inPlan) {
      removeItem(slug);
    } else {
      addItem(slug);
    }
  }

  return (
    <button
      onClick={handleClick}
      aria-pressed={inPlan}
      className={`inline-flex items-center justify-center gap-2 px-6 py-3 rounded-[var(--radius-full)] text-[var(--text-sm)] font-semibold transition-all duration-200 cursor-pointer active:scale-95 w-full sm:w-auto ${
        inPlan
          ? "bg-[var(--color-gold)] text-[var(--color-text-inverse)]"
          : "bg-transparent border border-[var(--color-border-gold)] text-[var(--color-gold)] hover:bg-[var(--color-gold-muted)]"
      }`}
    >
      {inPlan ? (
        <svg
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <polyline points="3.5 8.5 6.5 11.5 12.5 4.5" />
        </svg>
      ) : (
        <svg
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <line x1="8" y1="3" x2="8" y2="13" />
          <line x1="3" y1="8" x2="13" y2="8" />
        </svg>
      )}
      {inPlan ? dict.venue.inYourPlan : dict.venue.addToPlan}
    </button>
  );
}
