import type { Venue } from "@/types";
import type { Locale } from "./i18n/config";
import type { Discovery } from "./cede-intent";

export type Price = {
  unit: "person" | "group" | "boat" | "session" | "request" | "unknown";
  currency: string;
  amount?: number;
  fee?: number;
  deposit?: number;
  starting?: boolean;
  units?: number;
};
export type Offer = {
  venue: Readonly<Venue>;
  published: boolean;
  groupFriendly?: boolean;
  groups?: string[];
  times?: string[];
  preferences?: string[];
  price?: Price;
  capacity?: number;
  minimum?: number;
  restrictions?: Record<string, boolean>;
  dates?: Record<string, "scheduled" | "available" | "closed">;
};
export function catalogue(
  records: readonly Venue[],
  listing: readonly {
    slug: string;
    status?: string;
    groupFriendly?: boolean;
    groupTypes?: string[];
  }[],
): Offer[] {
  return records.flatMap((venue) => {
    const item = listing.find((x) => x.slug === venue.slug);
    if (
      !item ||
      (item.status && item.status !== "published") ||
      venue.slug === "massimo-pizza"
    )
      return [];
    return [
      {
        venue,
        published: true,
        groupFriendly: item.groupFriendly,
        groups: item.groupTypes,
      },
    ];
  });
}

export function quote(price: Price | undefined, participants: number | null) {
  if (
    !price ||
    price.unit === "request" ||
    price.unit === "unknown" ||
    price.amount === undefined
  )
    return null;
  const count = price.unit === "person" ? participants : (price.units ?? 1);
  const fee = price.fee ?? 0;
  if (
    !count ||
    count < 1 ||
    ![price.amount, count, fee, price.deposit ?? 0].every(
      (x) => Number.isSafeInteger(x) && x >= 0,
    )
  )
    return null;
  const total = price.amount * count + fee;
  if (!Number.isSafeInteger(total) || (price.deposit ?? 0) > total) return null;
  return {
    total,
    currency: price.currency,
    starting: !!price.starting,
    deposit: price.deposit,
    outstanding: price.starting ? undefined : total - (price.deposit ?? 0),
  };
}

type Check = "compatible" | "incompatible" | "confirm";
export function evaluate(o: Offer, s: Discovery) {
  const checks: Record<string, Check> = {};
  if (!o.published || o.venue.slug === "massimo-pizza")
    checks.publication = "incompatible";
  if (s.participants !== null) {
    checks.capacity =
      (o.capacity !== undefined && o.capacity < s.participants) ||
      (o.minimum !== undefined && o.minimum > s.participants)
        ? "incompatible"
        : o.capacity === undefined
          ? "confirm"
          : "compatible";
  }
  if (s.date) {
    const inventory = o.dates?.[s.date];
    checks.date =
      inventory === "available"
        ? "compatible"
        : inventory === "closed"
          ? "incompatible"
          : "confirm";
  } else if (s.confidence.date === "ambiguous") checks.date = "confirm";
  if (s.restrictions) {
    const ok = o.restrictions?.[s.restrictions];
    checks.restrictions =
      ok === true ? "compatible" : ok === false ? "incompatible" : "confirm";
  }
  if (s.budget !== null) {
    const cost = quote(o.price, s.participants);
    const limit =
      s.scope === "total"
        ? s.budget
        : s.scope === "person" && s.participants
          ? s.budget * s.participants
          : null;
    checks.budget =
      !cost ||
      !s.currency ||
      s.currency !== cost.currency ||
      limit === null ||
      !Number.isSafeInteger(limit)
        ? "confirm"
        : cost.total > limit
          ? "incompatible"
          : cost.starting
            ? "confirm"
            : "compatible";
  } else if (s.confidence.budget === "ambiguous") checks.budget = "confirm";
  return checks;
}

function words(text: string) {
  return (
    text
      .toLowerCase()
      .normalize("NFD")
      .replace(/\p{M}/gu, "")
      .match(/[\p{L}\p{N}]+/gu)
      ?.filter((w) => w.length > 2) ?? []
  );
}
export function recommend(
  offers: readonly Offer[],
  s: Discovery,
  lang: Locale,
) {
  const ranked = offers.flatMap((o) => {
    const checks = evaluate(o, s);
    if (Object.values(checks).includes("incompatible")) return [];
    const v = o.venue;
    const primary = words([v.name, ...v.tags].join(" "));
    const description = words(v.tagline[lang] + " " + v.description[lang]);
    const signals: string[] = [];
    const missing: string[] = [];
    let score = 0;
    function preference(
      key: string,
      requested: boolean,
      matched: boolean,
      weight: number,
    ) {
      if (!requested) return;
      (matched ? signals : missing).push(key);
      if (matched) score += weight;
    }
    preference(
      "categories",
      !!s.categories.length,
      s.categories.includes(v.category),
      30,
    );
    const tags = words(s.activity);
    const matches =
      (s.activity === "jet ski" && v.slug === "jet-ski-tour") ||
      (!!tags.length &&
        tags.every(
          (t) =>
            primary.includes(t) ||
            primary.includes(t + "s") ||
            description.includes(t) ||
            (t === "chill" && primary.includes("lounge")),
        ));
    preference("activity", !!s.activity, matches, 45);
    const privacy =
      o.preferences?.includes(s.preference) ||
      words(v.tagline.en).includes(s.preference);
    if (s.preference && !privacy && !o.preferences)
      checks.preference = "confirm";
    else preference("preference", !!s.preference, !!privacy, 12);
    if (s.confidence.preference === "ambiguous") checks.preference = "confirm";
    if (s.group) {
      if (o.groups?.length)
        preference("group", true, o.groups.includes(s.group), 6);
      else checks.group = "confirm";
    }
    if (s.participants && s.participants > 2 && o.groupFriendly) score += 3;
    if (s.time) {
      const time =
        o.times?.includes(s.time) ||
        primary.includes(s.time) ||
        words(v.tagline.en).includes(s.time);
      if (!time && !o.times) checks.time = "confirm";
      else preference("time", true, !!time, 7);
    }
    const query = words(s.query);
    const name = words(v.name);
    const nameMatch = name.length > 0 && name.every((w) => query.includes(w));
    if (nameMatch && s.confidence.activity !== "confirmed") score += 50;
    if (
      !s.categories.length &&
      !s.activity &&
      s.query &&
      Object.values(s.confidence).every((x) => x === "unknown")
    ) {
      preference(
        "activity",
        true,
        nameMatch || query.some((w) => primary.includes(w)),
        20,
      );
    }
    if (v.tagline[lang] && v.image) score++;
    const pending = Object.keys(checks).filter((k) => checks[k] === "confirm");
    const section =
      missing.length ||
      (!pending.length && !signals.length && !Object.keys(checks).length)
        ? "alternatives"
        : pending.length
          ? "confirmation"
          : "verified";
    return [{ venue: v, score, signals, missing, pending, checks, section }];
  });
  return ranked.sort(
    (a, b) =>
      b.score - a.score ||
      (a.venue.slug < b.venue.slug ? -1 : a.venue.slug > b.venue.slug ? 1 : 0),
  );
}
