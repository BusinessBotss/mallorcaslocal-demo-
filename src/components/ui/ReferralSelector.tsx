"use client";

import { useState, useEffect } from "react";
import type { Locale } from "@/lib/i18n/config";
import { approvedReferrers, referralLabels } from "@/data/referrals";

const STORAGE_KEY = "mal-referral";

export function getStoredReferral(): string {
  try {
    return typeof window !== "undefined"
      ? localStorage.getItem(STORAGE_KEY) || ""
      : "";
  } catch {
    return "";
  }
}

export function appendReferral(message: string): string {
  const ref = getStoredReferral();
  if (!ref) return message;
  const name = approvedReferrers.find((r) => r.id === ref)?.displayName || ref;
  return `${message}\n🤝 Referred by: ${name}`;
}

export function ReferralSelector({ lang }: { lang: Locale }) {
  const [value, setValue] = useState("");

  useEffect(() => {
    setValue(getStoredReferral());
  }, []);

  function handleChange(v: string) {
    setValue(v);
    try {
      if (v) localStorage.setItem(STORAGE_KEY, v);
      else localStorage.removeItem(STORAGE_KEY);
    } catch {}
  }

  const labels = referralLabels[lang] || referralLabels.en;

  return (
    <label className="flex flex-col gap-1.5 text-[var(--text-sm)]">
      <span className="text-[var(--color-text-muted)]">{labels.label}</span>
      <select
        value={value}
        onChange={(e) => handleChange(e.target.value)}
        className="w-full rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--glass-bg)] px-3 py-2.5 text-[var(--color-text-primary)] min-h-[44px]"
      >
        <option value="">{labels.placeholder}</option>
        {approvedReferrers.map((r) => (
          <option key={r.id} value={r.id}>
            {r.displayName}
          </option>
        ))}
      </select>
    </label>
  );
}
