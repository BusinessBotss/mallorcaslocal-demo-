import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { venues } from "../src/data/venues.ts";
import { parseIntent, edit, unresolved } from "../src/lib/cede-intent.ts";
import { catalogue, quote, evaluate, recommend } from "../src/lib/cede.ts";

const now = new Date("2026-07-03T22:30:00Z");
const parse = (q) => parseIntent(q, now);
const offers = catalogue(venues, venues);
const boat = offers.find((o) => o.venue.slug === "boat-rental");
const price = { unit: "person", amount: 5000, currency: "EUR" };
const find = (q, list = offers) => recommend(list, parse(q), "en");

for (const [q, key, value] of [
  ["boat for six friends", "participants", 6],
  ["para doce personas", "participants", 12],
  ["somos 9", "participants", 9],
  ["moto de agua", "activity", "jet ski"],
  ["yacht", "activity", "boat"],
  ["barco compartido", "preference", "shared"],
  ["private cruise", "preference", "private"],
  ["£180 total", "scope", "total"],
  ["50,50 € por persona", "budget", 5050],
  ["50 EUR per person", "scope", "person"],
  ["hasta 200 euros en total", "currency", "EUR"],
  ["under 100 GBP", "currency", "GBP"],
  ["USD 200", "currency", "USD"],
  ["for 400 euros", "participants", null],
  ["today", "date", "2026-07-04"],
  ["mañana", "date", "2026-07-05"],
  ["por la mañana", "date", ""],
  ["este sábado", "date", "2026-07-04"],
  ["this Sunday", "date", "2026-07-05"],
  ["23/08/2027", "date", "2027-08-23"],
  ["2027-08-21", "date", "2027-08-21"],
  ["al atardecer", "time", "sunset"],
  ["sin alcohol", "restrictions", "sin alcohol"],
])
  test(q, () => assert.equal(parse(q)[key], value));

test("example retains uncertainty and editable provenance", () => {
  const s = parse("A private boat for six friends this Saturday under €400.");
  assert.deepEqual(s.categories, ["experiences"]);
  assert.equal(s.budget, 40000);
  assert.equal(s.confidence.scope, "ambiguous");
  assert.equal(s.confidence.group, "explicit");
  assert.equal(s.confidence.time, "unknown");
  assert.equal(parse("couple").confidence.participants, "inferred");
  const next = edit(s, "scope", "total");
  assert.equal(next.confidence.scope, "confirmed");
  assert.equal(next.query, s.query);
  assert.equal(next.participants, 6);
  assert.ok(!unresolved(next).includes("scope"));
  assert.equal(s.scope, "");
});
test("invalid calendar date requires clarification", () =>
  assert.equal(parse("2027-02-29").confidence.date, "ambiguous"));
test("four individual tickets", () =>
  assert.equal(quote(price, 4).total, 20000));
for (const unit of ["group", "boat", "session"])
  test(unit, () =>
    assert.equal(quote({ ...price, unit, amount: 18000 }, 4).total, 18000),
  );
test("mandatory fee, deposit and outstanding", () => {
  assert.deepEqual(quote({ ...price, deposit: 1000, fee: 300 }, 4), {
    total: 20300,
    deposit: 1000,
    outstanding: 19300,
    currency: "EUR",
    starting: false,
  });
});
test("deposit alone cannot establish total", () =>
  assert.equal(quote({ deposit: 1000, unit: "person" }, 4), null));
for (const unit of ["request", "unknown"])
  test(unit, () => assert.equal(quote({ ...price, unit }, 4), null));
test("unknowns require confirmation", () =>
  assert.deepEqual(evaluate(boat, parse("for four today under €400 total")), {
    capacity: "confirm",
    date: "confirm",
    budget: "confirm",
  }));
test("scheduled is not inventory", () =>
  assert.equal(
    evaluate({ ...boat, dates: { "2026-07-04": "scheduled" } }, parse("today"))
      .date,
    "confirm",
  ));
test("verified match respects inclusive capacity and per person limit", () => {
  const o = {
    ...boat,
    capacity: 4,
    price,
    dates: { "2026-07-04": "available" },
  };
  assert.equal(
    find("boat for four today €50 per person", [o])[0].section,
    "verified",
  );
  assert.equal(find("boat for five", [o]).length, 0);
  assert.equal(find("boat for four €199 total", [o]).length, 0);
});
test("starting prices, mismatched currencies and uncertain scope", () => {
  for (const q of ["€80 total", "£70 total", "€60"])
    assert.equal(
      evaluate(
        { ...boat, price: { ...price, starting: true } },
        parse(q + " for 1"),
      ).budget,
      "confirm",
    );
});
test("no silent fallback across hard exclusions", () => {
  assert.deepEqual(
    find("today", [{ ...boat, dates: { "2026-07-04": "closed" } }]),
    [],
  );
  assert.deepEqual(
    find("no alcohol", [{ ...boat, restrictions: { "no alcohol": false } }]),
    [],
  );
});
test("eligibility and historical preservation", () => {
  assert.ok(venues.some((v) => v.slug === "massimo-pizza"));
  assert.equal(offers.length, 13);
  assert.deepEqual(
    catalogue(venues, [{ slug: "boat-rental", status: "draft" }]),
    [],
  );
  assert.deepEqual(find("boat", [{ ...boat, published: false }]), []);
  assert.ok(!find("pizza").some((x) => x.venue.slug === "massimo-pizza"));
});
test("stable alternatives preserve constraints", () => {
  assert.deepEqual(find("boat"), find("boat", [...offers].reverse()));
  assert.equal(find("private boat")[0].venue.slug, "boat-rental");
  assert.ok(find("boat").some((x) => x.section === "alternatives"));
  assert.ok(find("snowboarding").every((x) => x.section === "alternatives"));
});
test("venues data integrity", () => {
  const src = readFileSync("src/data/venues.ts", "utf8");
  assert.ok(src.includes("export const venues"), "exports venues array");
  assert.equal(venues.length, 14, "14 venues");
  assert.ok(venues.every((v) => v.slug && v.name && v.category && v.image), "required fields");
  const excluded = ["IMG_0912_f7be0i", "IMG_5436_ycjd9o", "IMG_1867_clg4zq"];
  for (const id of excluded)
    assert.ok(!src.includes(id), `excluded image ${id} absent`);
  assert.ok(!src.includes("sumup"), "no payment links");
});
test("constants integrity", () => {
  const src = readFileSync("src/lib/constants.ts", "utf8");
  assert.ok(src.includes("34644075065"), "WhatsApp number present");
  assert.ok(src.includes("CLOUDINARY_BASE"), "Cloudinary base present");
  assert.ok(!src.includes("sumup"), "no payment links");
  assert.ok(!src.includes("stripe"), "no payment integration");
});
test("preview-data integrity", () => {
  const src = readFileSync("src/lib/preview-data.ts", "utf8");
  assert.ok(src.includes("VENUES"), "VENUES array present");
  assert.ok(src.includes("img("), "img helper present");
  assert.ok(!src.includes("sumup"), "no payment links");
  const venueImages = new Set();
  for (const m of src.matchAll(/image:\s*"([^"]+)"/g)) venueImages.add(m[1]);
  assert.ok(venueImages.size > 0, "has venue images");
});
test("venue page integrity", () => {
  const src = readFileSync("src/app/[lang]/venues/[slug]/page.tsx", "utf8");
  assert.ok(src.includes("generateStaticParams"), "static params present");
  assert.ok(src.includes("getVenueBySlug"), "venue lookup present");
  assert.ok(!src.includes("sumup"), "no payment links");
  assert.ok(!src.includes("checkout"), "no checkout");
  assert.ok(!src.includes("stripe"), "no payment integration");
});
test("plan context integrity", () => {
  const src = readFileSync("src/lib/plan-context.tsx", "utf8");
  assert.ok(src.includes('"mal-plan"'), "correct storage key");
  assert.ok(src.includes("whatsappLink"), "uses whatsapp link helper");
  assert.ok(!src.includes("sumup"), "no payment links");
  assert.ok(!src.includes("checkout"), "no checkout");
});
test("named calendar dates", () => {
  assert.equal(parse("21 de agosto de 2027").date, "2027-08-21");
  assert.equal(parse("21st August 2027").date, "2027-08-21");
});
test("family count includes children", () =>
  assert.equal(parse("2 adults and 3 children").participants, 5));
test("uncertain group fit is not guaranteed", () =>
  assert.equal(find("boat for family")[0].section, "confirmation"));
test("price and count are separate when adjacent", () => {
  const s = parse("boat for four €199 total");
  assert.equal(s.budget, 19900);
  assert.equal(s.participants, 4);
});
test("a lower bound above budget cannot fit", () => {
  assert.equal(
    find("€20 total for 1", [{ ...boat, price: { ...price, starting: true } }])
      .length,
    0,
  );
});
