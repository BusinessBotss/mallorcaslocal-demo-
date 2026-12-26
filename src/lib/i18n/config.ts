export const defaultLocale = "en" as const;

export const locales = ["en", "es", "de", "ar"] as const;

export type Locale = (typeof locales)[number];

export const rtlLocales: Locale[] = ["ar"];

export const localeNames: Record<Locale, string> = {
  en: "English",
  es: "Español",
  de: "Deutsch",
  ar: "العربية",
};

export function isValidLocale(value: string): value is Locale {
  return locales.includes(value as Locale);
}

export function isRtl(locale: Locale): boolean {
  return rtlLocales.includes(locale);
}
