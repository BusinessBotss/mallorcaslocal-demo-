"use client";

import type { Locale } from "@/lib/i18n/config";
import { approvedReferrers, referralLabels } from "@/data/referrals";
import { useDiscovery } from "@/lib/discovery-context";

export function getStoredReferral(): string {
  try {
    const raw = typeof window !== "undefined"
      ? sessionStorage.getItem("mal-discovery")
      : null;
    if (!raw) return "";
    const parsed = JSON.parse(raw);
    return typeof parsed?.referrer === "string" ? parsed.referrer : "";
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
  const { referrer, setReferrer } = useDiscovery();

  const labels = referralLabels[lang] || referralLabels.en;

  return (
    <label className="flex flex-col gap-1.5 text-[var(--text-sm)]">
      <span className="text-[var(--color-text-muted)]">{labels.label}</span>
      <select
        value={referrer}
        onChange={(e) => setReferrer(e.target.value)}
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
