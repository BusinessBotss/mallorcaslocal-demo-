import type { ReactNode } from "react";
import type { Locale } from "@/lib/i18n/config";
import { PlanProvider } from "@/lib/plan-context";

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
    <PlanProvider>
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
    </PlanProvider>
  );
}
