import type { Locale } from "@/lib/i18n/config";

export interface Referrer {
  id: string;
  displayName: string;
}

export const approvedReferrers: Referrer[] = [
  { id: "oscar", displayName: "Oscar" },
  { id: "jackob", displayName: "Jackob" },
  { id: "victor", displayName: "Victor" },
  { id: "alonso", displayName: "Alonso" },
  { id: "valentin", displayName: "Valentin" },
  { id: "mario", displayName: "Mario" },
  { id: "ismael", displayName: "Ismael" },
  { id: "jose", displayName: "Jose" },
];

export const referralLabels: Record<Locale, { label: string; placeholder: string }> = {
  en: { label: "Referred by", placeholder: "Select who referred you (optional)" },
  es: { label: "Referido por", placeholder: "Selecciona quién te refirió (opcional)" },
  de: { label: "Empfohlen von", placeholder: "Wer hat Sie empfohlen? (optional)" },
  fr: { label: "Recommandé par", placeholder: "Qui vous a recommandé ? (optionnel)" },
  it: { label: "Consigliato da", placeholder: "Chi ti ha consigliato? (opzionale)" },
  ar: { label: "بتوصية من", placeholder: "اختر من أوصاك (اختياري)" },
  ru: { label: "По рекомендации", placeholder: "Кто вас направил? (необязательно)" },
};

export function getReferrerById(id: string): Referrer | undefined {
  return approvedReferrers.find((r) => r.id === id);
}
