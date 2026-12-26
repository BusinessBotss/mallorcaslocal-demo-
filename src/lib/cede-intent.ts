import type { VenueCategory } from "@/types";

export interface Criteria {
  categories: VenueCategory[];
  activity: string;
  participants: number | null;
  group: string;
  budget: number | null; // minor units
  currency: string;
  scope: string;
  date: string;
  time: string;
  preference: string;
  restrictions: string;
}
export type Field = keyof Criteria;
type Confidence =
  | "explicit"
  | "inferred"
  | "ambiguous"
  | "unknown"
  | "confirmed";
export type Discovery = Criteria & {
  query: string;
  confidence: Record<Field, Confidence>;
};
export const fields: Field[] = [
  "categories",
  "activity",
  "participants",
  "group",
  "budget",
  "currency",
  "scope",
  "date",
  "time",
  "preference",
  "restrictions",
];
export function unresolved(s: Discovery) {
  return fields.filter(
    (k) =>
      (s.confidence[k] === "unknown" || s.confidence[k] === "ambiguous") &&
      (!["scope", "currency"].includes(k) || s.budget !== null),
  );
}
export function edit<K extends Field>(
  s: Discovery,
  key: K,
  value: Criteria[K],
): Discovery {
  const confidence = { ...s.confidence };
  confidence[key] =
    value === null || value === "" || (Array.isArray(value) && !value.length)
      ? "unknown"
      : "confirmed";
  if (key === "budget" && value !== null && confidence.scope === "unknown")
    confidence.scope = "ambiguous";
  if (key === "budget" && value === null) {
    confidence.scope = confidence.currency = "unknown";
    return { ...s, budget: null, scope: "", currency: "", confidence };
  }
  return { ...s, [key]: value, confidence };
}

const numbers = [
  "zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty",
  "cero uno dos tres cuatro cinco seis siete ocho nueve diez once doce trece catorce quince dieciseis diecisiete dieciocho diecinueve veinte",
];
const digits: Record<string, number> = { una: 1, un: 1 };
numbers.forEach((list) =>
  list.split(" ").forEach((word, i) => (digits[word] = i)),
);

export function madridToday(now = new Date()) {
  return new Intl.DateTimeFormat("sv-SE", { timeZone: "Europe/Madrid" }).format(
    now,
  );
}
function calendar(text: string, now: Date) {
  const today = madridToday(now);
  const date = new Date(today + "T12:00Z");
  const months = [
    "january|enero",
    "february|febrero",
    "march|marzo",
    "april|abril",
    "may|mayo",
    "june|junio",
    "july|julio",
    "august|agosto",
    "september|septiembre",
    "october|octubre",
    "november|noviembre",
    "december|diciembre",
  ];
  const named = text.match(
    /\b(\d{1,2})(?:st|nd|rd|th)? (?:de )?([a-z]+) (?:de )?(\d{4})\b/,
  );
  if (named) {
    const month = months.findIndex((pair) =>
      pair.split("|").includes(named[2]),
    );
    if (month >= 0)
      text = [
        named[3],
        String(month + 1).padStart(2, "0"),
        named[1].padStart(2, "0"),
      ].join("-");
  }
  const iso = text.match(/\b(\d{4})-(\d\d)-(\d\d)\b/);
  const local = text.match(/\b(\d{1,2})\/(\d{1,2})\/(\d{4})\b/);
  if (iso || local) {
    const result =
      iso?.[0] ??
      [local![3], local![2].padStart(2, "0"), local![1].padStart(2, "0")].join(
        "-",
      );
    const parsed = new Date(result);
    return Number.isNaN(+parsed) || parsed.toISOString().slice(0, 10) !== result
      ? "?"
      : result;
  }
  const day = [
    "sunday|domingo",
    "monday|lunes",
    "tuesday|martes",
    "wednesday|miercoles",
    "thursday|jueves",
    "friday|viernes",
    "saturday|sabado",
  ].findIndex((pair) => new RegExp("\\b(" + pair + ")\\b").test(text));
  if (day >= 0) {
    const offset = (day - date.getUTCDay() + 7) % 7;
    date.setUTCDate(
      date.getUTCDate() + (offset || (/next |proximo /.test(text) ? 7 : 0)),
    );
  } else if (/\b(day after tomorrow|pasado manana)\b/.test(text))
    date.setUTCDate(date.getUTCDate() + 2);
  else if (/\btomorrow\b|(?<!por la |de |esta )\bmanana\b/.test(text))
    date.setUTCDate(date.getUTCDate() + 1);
  else if (!/\b(today|tonight|hoy|esta noche|esta manana)\b/.test(text))
    return "";
  return date.toISOString().slice(0, 10);
}

export function parseIntent(query = "", now = new Date()): Discovery {
  const s: Discovery = {
    query,
    categories: [],
    activity: "",
    participants: null,
    group: "",
    budget: null,
    currency: "",
    scope: "",
    date: "",
    time: "",
    preference: "",
    restrictions: "",
    confidence: Object.fromEntries(
      fields.map((k) => [k, "unknown"]),
    ) as Discovery["confidence"],
  };
  function set<K extends Field>(
    key: K,
    value: Criteria[K],
    status: Confidence = "explicit",
  ) {
    (s as Criteria)[key] = value;
    s.confidence[key] = status;
  }
  const normalized = query
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .replace(/[- ]ski/g, " ski");
  const restrictions = normalized.match(
    /\b(?:no |without |sin |must |only |solo (?!(?:traveler|traveller))|wheelchair|accessible|accesible|silla de ruedas|vegan|gluten.free|alerg|allerg)[^,.;]*/g,
  );
  if (restrictions) set("restrictions", restrictions.join(", "));
  let text = normalized;
  for (const restriction of restrictions ?? [])
    text = text.replace(restriction, " ");
  const rules: [RegExp, VenueCategory, string][] = [
    [
      /\b(boats?|yachts?|sailing|cruise|barcos?|lanchas?|yates?|velero|crucero|catamaran)\b/,
      "experiences",
      "boat",
    ],
    [/\b(jet ?skis?|motos? de agua)\b/, "experiences", "jet ski"],
    [
      /\b(water sports|deportes acuaticos|aventura|adventure)\b/,
      "experiences",
      "water",
    ],
    [/\b(beach clubs?|beach|playa|club de playa)\b/, "beach-clubs", ""],
    [
      /\b(food|dinner|dining|lunch|restaurants?|restaurantes?|comer|cenar|cena|comida|tapas|pizza)\b/,
      "food-drinks",
      "",
    ],
    [
      /\b(nightlife|clubbing|nightclubs?|discotecas?|fiesta|party|salir de noche)\b/,
      "nightlife",
      "",
    ],
  ];
  for (const [pattern, category, activity] of rules)
    if (pattern.test(text)) {
      if (!s.categories.includes(category))
        set("categories", [...s.categories, category]);
      if (activity && !s.activity) set("activity", activity);
    }
  if (
    /\b(pizza|tapas|cocktails?|cocteles?|premium|chill|relaxed|tranquilo|lujo)\b/.test(
      text,
    ) &&
    !s.activity
  )
    set(
      "activity",
      text
        .match(
          /pizza|tapas|cocktail|coctel|premium|chill|relaxed|tranquilo|lujo/,
        )![0]
        .replace(/coctel/, "cocktail")
        .replace(/lujo/, "premium")
        .replace(/tranquilo|relaxed/, "chill"),
    );
  if (s.activity === "boat" && /party|fiesta/.test(text))
    set("activity", "boat party");
  if (/\b(private|privad[oa]s?|exclusive)\b/.test(text))
    set("preference", "private");
  if (/\b(shared|compartid[oa]s?)\b/.test(text))
    set(
      "preference",
      s.preference ? "" : "shared",
      s.preference ? "ambiguous" : "explicit",
    );
  if (/\b(friends?|amig[oa]s?)\b/.test(text)) set("group", "friends");
  else if (/\b(family|familia|kids|ninos)\b/.test(text)) set("group", "family");
  else if (/\b(couple|pareja)\b/.test(text)) {
    set("group", "couple");
    set("participants", 2, "inferred");
  } else if (/\b(solo traveler|alone|a solas)\b/.test(text)) {
    set("group", "solo");
    set("participants", 1, "inferred");
  }
  const numeric = text.replace(/\b[a-z]+\b/g, (w) =>
    Object.hasOwn(digits, w) ? String(digits[w]) : w,
  );
  const count =
    numeric.match(
      /\b(\d{1,3})\s+(?:people|persons?|pax|guests?|friends?|adults?|personas?|amig[oa]s?|adultos?)\b/,
    ) ??
    numeric.match(
      /\b(?:for|para|somos|grupo de|group of|party of|we are) (\d{1,3})\b(?![.,]\d|\s*(?:[€£$](?!\s*\d)|eur|usd|gbp|days|dias|hours|horas|pm|am))/,
    );
  if (count && +count[1]) set("participants", +count[1]);
  if (
    /\b\d+ (?:adults?|adultos?) (?:and|y|plus|\+) \d+ (?:kids|children|ninos?)\b/.test(
      numeric,
    )
  ) {
    const pair = numeric.match(
      /(\d+) (?:adults?|adultos?) (?:and|y|plus|\+) (\d+)/,
    )!;
    set("participants", +pair[1] + +pair[2]);
  }
  const money = numeric.match(
    /(?:€|£|\$|\b(?:eur|usd|gbp|under|budget(?: of)?|up to|hasta|menos de|presupuesto(?: de)?|maximo)\s*[€£$]?)\s*(\d+(?:[.,]\d{1,2})?)\b|\b(\d+(?:[.,]\d{1,2})?)\s*(?:[€£$](?!\s*\d)|euros?\b|eur\b|usd\b|gbp\b|dollars?\b|pounds?\b)/,
  );
  if (money) {
    const [whole, fraction = ""] = (money[1] || money[2]).split(/[.,]/);
    const cents = Number(whole + fraction.padEnd(2, "0"));
    if (Number.isSafeInteger(cents)) set("budget", cents);
    else s.confidence.budget = "ambiguous";
    if (/€|\beur(?:os?)?\b/.test(text)) set("currency", "EUR");
    else if (/£|gbp|pounds?/.test(text)) set("currency", "GBP");
    else if (/usd|dollars?/.test(text)) set("currency", "USD");
    else if (text.includes("$")) s.confidence.currency = "ambiguous";
    const person =
      /per (person|head)|each|por persona|cada uno|\/persona|\bpp\b/.test(text);
    const total =
      /\b(total|altogether|overall|en conjunto|para todos|whole group)\b/.test(
        text,
      );
    set(
      "scope",
      person === total ? "" : person ? "person" : "total",
      person === total ? "ambiguous" : "explicit",
    );
  }
  const date = calendar(text, now);
  if (date === "?") s.confidence.date = "ambiguous";
  else if (date) set("date", date);
  for (const [pattern, value] of [
    ["morning|por la manana|esta manana", "morning"],
    ["afternoon|tarde", "afternoon"],
    ["sunset|atardecer", "sunset"],
    ["evening|tonight|night|noche", "night"],
  ])
    if (new RegExp("\\b(" + pattern + ")\\b").test(text)) set("time", value);
  if (!s.activity && !s.categories.length) {
    const terms = text
      .replace(
        /\b(?:i|want|would|like|a|an|the|to|please|for|me|quiero|busco|un|una|algo|de|por|favor)\b/g,
        " ",
      )
      .trim();
    if (terms && Object.values(s.confidence).every((x) => x === "unknown"))
      set("activity", terms, "inferred");
  }
  return s;
}
