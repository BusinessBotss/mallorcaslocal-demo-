"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { PlanItem, Venue } from "@/types";
import type { Locale } from "@/lib/i18n/config";
import { whatsappLink } from "@/lib/constants";

const STORAGE_KEY = "mal-plan";

interface PlanContextValue {
  items: PlanItem[];
  addItem: (slug: string) => void;
  removeItem: (slug: string) => void;
  clearPlan: () => void;
  isInPlan: (slug: string) => boolean;
  itemCount: number;
  getWhatsAppUrl: (
    lang: Locale,
    venues: Venue[],
    preferences?: { dates?: string; guests?: string; notes?: string; referrer?: string }
  ) => string;
}

const PlanContext = createContext<PlanContextValue | null>(null);

function isValidPlanItem(item: unknown): item is PlanItem {
  if (typeof item !== "object" || item === null) return false;
  const obj = item as Record<string, unknown>;
  return (
    typeof obj.venueSlug === "string" &&
    obj.venueSlug.length > 0 &&
    obj.venueSlug.length <= 200 &&
    typeof obj.addedAt === "number" &&
    Number.isFinite(obj.addedAt)
  );
}

function loadItems(): PlanItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw || raw.length > 50_000) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    const valid = parsed.filter(isValidPlanItem);
    return valid.slice(0, 50);
  } catch {
    // localStorage unavailable or corrupt — start fresh
  }
  return [];
}

function saveItems(items: PlanItem[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {
    // quota exceeded or private browsing — silent
  }
}

const messageHeaders: Record<Locale, { greeting: string; closing: string }> = {
  en: {
    greeting: "Hi! Here's my Mallorca plan:",
    closing: "Please help me arrange these experiences!",
  },
  es: {
    greeting: "Hola! Aquí está mi plan para Mallorca:",
    closing: "Por favor, ayúdame a organizar estas experiencias!",
  },
  de: {
    greeting: "Hallo! Hier ist mein Mallorca-Plan:",
    closing: "Bitte helfen Sie mir, diese Erlebnisse zu organisieren!",
  },
  fr: {
    greeting: "Bonjour! Voici mon plan pour Majorque:",
    closing: "Aidez-moi à organiser ces expériences s'il vous plaît!",
  },
  it: {
    greeting: "Ciao! Ecco il mio piano per Maiorca:",
    closing: "Per favore aiutatemi a organizzare queste esperienze!",
  },
  ar: {
    greeting: "مرحبا! إليكم خطتي لمايوركا:",
    closing: "ساعدوني في ترتيب هذه التجارب من فضلكم!",
  },
  ru: {
    greeting: "Привет! Вот мой план по Майорке:",
    closing: "Пожалуйста, помогите мне организовать эти впечатления!",
  },
};

const categoryLabels: Record<Locale, Record<string, string>> = {
  en: {
    "food-drinks": "Food & Drinks",
    "beach-clubs": "Beach Clubs",
    nightlife: "Nightlife",
    experiences: "Experiences",
    explore: "Explore",
    events: "Events",
  },
  es: {
    "food-drinks": "Gastronomía",
    "beach-clubs": "Beach Clubs",
    nightlife: "Vida Nocturna",
    experiences: "Experiencias",
    explore: "Explorar",
    events: "Eventos",
  },
  de: {
    "food-drinks": "Essen & Trinken",
    "beach-clubs": "Beach Clubs",
    nightlife: "Nachtleben",
    experiences: "Erlebnisse",
    explore: "Entdecken",
    events: "Events",
  },
  fr: {
    "food-drinks": "Gastronomie",
    "beach-clubs": "Beach Clubs",
    nightlife: "Vie Nocturne",
    experiences: "Expériences",
    explore: "Explorer",
    events: "Événements",
  },
  it: {
    "food-drinks": "Cibo e Bevande",
    "beach-clubs": "Beach Club",
    nightlife: "Vita Notturna",
    experiences: "Esperienze",
    explore: "Esplorare",
    events: "Eventi",
  },
  ar: {
    "food-drinks": "مأكولات",
    "beach-clubs": "نوادي الشاطئ",
    nightlife: "الحياة الليلية",
    experiences: "تجارب",
    explore: "استكشاف",
    events: "فعاليات",
  },
  ru: {
    "food-drinks": "Еда и напитки",
    "beach-clubs": "Пляжные клубы",
    nightlife: "Ночная жизнь",
    experiences: "Впечатления",
    explore: "Исследовать",
    events: "Мероприятия",
  },
};

export function PlanProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<PlanItem[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setItems(loadItems());
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) saveItems(items);
  }, [items, hydrated]);

  const addItem = useCallback((slug: string) => {
    setItems((prev) => {
      if (prev.some((i) => i.venueSlug === slug)) return prev;
      return [...prev, { venueSlug: slug, addedAt: Date.now() }];
    });
  }, []);

  const removeItem = useCallback((slug: string) => {
    setItems((prev) => prev.filter((i) => i.venueSlug !== slug));
  }, []);

  const clearPlan = useCallback(() => {
    setItems([]);
  }, []);

  const isInPlan = useCallback(
    (slug: string) => items.some((i) => i.venueSlug === slug),
    [items]
  );

  const getWhatsAppUrl = useCallback(
    (
      lang: Locale,
      venues: Venue[],
      preferences?: { dates?: string; guests?: string; notes?: string; referrer?: string }
    ) => {
      const h = messageHeaders[lang] || messageHeaders.en;
      const cats = categoryLabels[lang] || categoryLabels.en;

      const lines: string[] = [
        "✦ Mallorca as Local — My Plan ✦",
        "",
        h.greeting,
        "",
      ];

      items.forEach((item, idx) => {
        const venue = venues.find((v) => v.slug === item.venueSlug);
        if (!venue) return;
        const cat = cats[venue.category] || venue.category;
        lines.push(`${idx + 1}. ${venue.name} (${cat})`);
      });

      if (preferences?.dates) {
        lines.push("", `📅 ${preferences.dates}`);
      }
      if (preferences?.guests) {
        lines.push(`👥 ${preferences.guests}`);
      }
      if (preferences?.notes) {
        lines.push("", `📝 ${preferences.notes}`);
      }
      if (preferences?.referrer) {
        lines.push("", `🤝 Referred by: ${preferences.referrer}`);
      }

      lines.push("", h.closing);

      return whatsappLink(lines.join("\n"));
    },
    [items]
  );

  const value = useMemo<PlanContextValue>(
    () => ({
      items,
      addItem,
      removeItem,
      clearPlan,
      isInPlan,
      itemCount: items.length,
      getWhatsAppUrl,
    }),
    [items, addItem, removeItem, clearPlan, isInPlan, getWhatsAppUrl]
  );

  return <PlanContext.Provider value={value}>{children}</PlanContext.Provider>;
}

export function usePlan(): PlanContextValue {
  const ctx = useContext(PlanContext);
  if (!ctx) throw new Error("usePlan must be used within PlanProvider");
  return ctx;
}
