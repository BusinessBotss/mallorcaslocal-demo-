import test from "node:test";
import assert from "node:assert/strict";
import { recommend } from "../src/lib/cede.ts";
import { venues } from "../src/data/venues.ts";

test("a category immediately yields distinct alternatives", () => {
  const matches = recommend(venues, "en", "nightlife", "");
  assert.equal(matches.length, 5);
  assert.equal(new Set(matches.map(v => v.slug)).size, matches.length);
  assert.ok(matches.every(v => v.category === "nightlife"));
});

test("intent ranks a named experience first and respects category", () => {
  assert.equal(recommend(venues, "en", null, "I'd like pizza")[0].name, "Massimo Pizza");
  assert.deepEqual(recommend(venues, "en", "nightlife", "pizza"), []);
});

test("localized descriptions support unaccented input", () => {
  const results = recommend(venues, "es", null, "cocteles");
  assert.ok(results.length);
  assert.deepEqual(results, recommend(venues, "es", null, "CÓCTELES"));
});

test("unknown terms do not produce a misleading suggestion", () => {
  assert.deepEqual(recommend(venues, "en", null, "snowboarding"), []);
});
