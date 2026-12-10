import type { ReactNode } from "react";
import type { Locale } from "@/lib/i18n/config";

function HideParentNav() {
  return (
    <style>{`
      header.fixed.top-0,
      nav.fixed.bottom-0 {
        display: none !important;
      }
      main.min-h-dvh {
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
