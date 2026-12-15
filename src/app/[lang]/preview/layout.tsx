import type { ReactNode } from "react";
import type { Metadata } from "next";
import type { Locale } from "@/lib/i18n/config";

export const metadata: Metadata = {
  title: "Mallorca as Local — Discover more. Plan less.",
  description:
    "Experience Mallorca like a local. Curated beach clubs, nightlife, boat tours, and hidden gems — all on request via WhatsApp.",
  robots: { index: false, follow: false },
  other: { "theme-color": "#0a0a0a" },
};

function HideParentNav() {
  return (
    <style>{`
      body:has([data-legacy-preview]) header.fixed.top-0,
      body:has([data-legacy-preview]) nav.fixed.bottom-0 {
        display: none !important;
      }
      body:has([data-legacy-preview]) main.min-h-dvh {
        padding-bottom: 0 !important;
      }
    `}</style>
  );
}

export default async function PreviewLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const locale = lang as Locale;

  return (
    <>
      <HideParentNav />
      <div
        className="min-h-dvh overflow-x-hidden"
        style={{
          fontFamily: "var(--font-body)",
          background: "var(--color-bg)",
          color: "var(--color-text-primary)",
        }}
      >
        {children}
      </div>
    </>
  );
}
