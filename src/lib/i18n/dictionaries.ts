import type { Locale } from "./config";

const dictionaries = {
  en: () => import("@/data/dictionaries/en.json").then((m) => m.default),
  es: () => import("@/data/dictionaries/es.json").then((m) => m.default),
  de: () => import("@/data/dictionaries/de.json").then((m) => m.default),
  fr: () => import("@/data/dictionaries/fr.json").then((m) => m.default),
  it: () => import("@/data/dictionaries/it.json").then((m) => m.default),
  ar: () => import("@/data/dictionaries/ar.json").then((m) => m.default),
  ru: () => import("@/data/dictionaries/ru.json").then((m) => m.default),
};

export async function getDictionary(locale: Locale) {
  return dictionaries[locale]();
}

export type Dictionary = Awaited<ReturnType<typeof getDictionary>>;
