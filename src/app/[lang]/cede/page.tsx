import { Cede } from "@/components/sections/Cede";
import type { Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";

export const metadata = { robots: { index: false, follow: false } };

export default async function Discovery({ params }: { params: Promise<{lang: Locale}> }) {
  const { lang } = await params;
  return <Cede lang={lang} dict={await getDictionary(lang)} />;
}
