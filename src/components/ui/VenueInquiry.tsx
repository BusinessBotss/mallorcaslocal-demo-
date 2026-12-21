"use client";

import { useCallback } from "react";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { whatsappLink } from "@/lib/constants";
import { approvedReferrers, referralLabels } from "@/data/referrals";
import { useDiscovery } from "@/lib/discovery-context";
import { useInquiryReferrer } from "@/lib/inquiry-referrer";

interface VenueInquiryProps {
  lang: Locale;
  dict: Dictionary;
  message: string;
}

export function VenueInquiry({ lang, dict, message }: VenueInquiryProps) {
  const { dates, guestCount } = useDiscovery();
  const { referrer: referral, setReferrer: setReferral } = useInquiryReferrer();

  const buildHref = useCallback(() => {
    const parts = [message];
    if (dates) parts.push(`\n📅 ${dates.arrival}${dates.departure ? ` – ${dates.departure}` : ""}`);
    if (guestCount) parts.push(`👥 ${guestCount}`);
    if (referral) {
      const name = approvedReferrers.find((r) => r.id === referral)?.displayName || referral;
      parts.push(`\n🤝 Referred by: ${name}`);
    }
    return whatsappLink(parts.join("\n"));
  }, [message, referral, dates, guestCount]);

  const labels = referralLabels[lang] || referralLabels.en;

  return (
    <div className="flex flex-col gap-4">
      <label className="flex flex-col gap-1.5 text-[var(--text-sm)]">
        <span className="text-[var(--color-text-muted)]">{labels.label}</span>
        <select
          value={referral}
          onChange={(e) => setReferral(e.target.value)}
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
      <a
        href={buildHref()}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-[#25D366] text-white font-semibold rounded-[var(--radius-full)] text-[var(--text-sm)] no-underline transition-all duration-500 ease-[var(--ease-spring)] hover:brightness-110 hover:shadow-[0_0_30px_rgba(37,211,102,0.15)] active:scale-[0.98]"
      >
        <svg width="18" height="18" viewBox="0 0 20 20" fill="currentColor">
          <path d="M10 0C4.48 0 0 4.48 0 10c0 1.78.46 3.44 1.28 4.88L0 20l5.25-1.38A9.93 9.93 0 0010 20c5.52 0 10-4.48 10-10S15.52 0 10 0zm5.21 14.1c-.22.63-1.31 1.2-1.83 1.28-.48.07-1.07.1-1.73-.11-.4-.13-.92-.3-1.58-.59-2.78-1.2-4.59-4-4.73-4.19-.13-.19-1.07-1.43-1.07-2.74s.68-1.94.92-2.21c.24-.26.52-.33.7-.33h.5c.16 0 .38-.06.59.45.22.52.75 1.84.82 1.97.07.13.12.29.02.46-.1.17-.15.28-.29.43l-.43.5c-.15.14-.3.3-.13.59.17.29.75 1.25 1.62 2.01 1.12 1 2.06 1.3 2.35 1.45.29.15.46.13.63-.07.17-.2.75-.88.95-1.18.2-.3.4-.25.68-.15.28.1 1.75.82 2.05.97.3.15.5.22.57.35.07.13.07.72-.15 1.37z" />
        </svg>
        {dict.venue.requestViaWhatsapp}
      </a>
    </div>
  );
}
