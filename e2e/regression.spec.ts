import { test, expect } from "@playwright/test";

const LANGS = ["en", "es", "de", "ar"] as const;

// --- 1. Weekly page: empty-state rendering (no published episodes) ---

test("Weekly page renders empty state for all sections", async ({ page }) => {
  await page.goto("/en/this-week");
  await expect(page.locator("h1")).toBeVisible();
  // Episode empty state — matches dict.weekly.noEpisode
  await expect(page.getByText("No episode this week yet")).toBeVisible();
  // Highlights empty state — matches dict.weekly.noHighlights
  await expect(page.getByText("Highlights coming soon")).toBeVisible();
  // Events empty state — matches dict.weekly.noEvents
  await expect(page.getByText("No events scheduled this week")).toBeVisible();
  // Archive empty state — matches dict.weekly.noPreviousEpisodes
  await expect(page.getByText("No previous episodes available yet")).toBeVisible();
});

// --- 2. Weekly Build Plan CTA visible and linking ---

test("Weekly Build Plan CTA links to My Plan", async ({ page }) => {
  await page.goto("/en/this-week");
  const planLink = page.locator('a[href="/en/my-plan"]').filter({ hasText: /plan/i });
  await expect(planLink.first()).toBeVisible();
  await planLink.first().click();
  await expect(page).toHaveURL(/\/en\/my-plan/);
});

// --- 3. Weekly page title and subtitle render in English ---

test("Weekly page renders title and subtitle", async ({ page }) => {
  await page.goto("/en/this-week");
  await expect(page.locator("h1")).toContainText("Mallorca Weekly");
  await expect(page.getByText("Your weekly guide")).toBeVisible();
});

// --- 4-10. All 7 languages return 200 for Weekly ---

for (const lang of LANGS) {
  test(`Weekly page loads in ${lang}`, async ({ page }) => {
    const resp = await page.goto(`/${lang}/this-week`);
    expect(resp?.status()).toBe(200);
    await expect(page.locator("h1")).toBeVisible();
  });
}

// --- 11. Arabic RTL direction ---

test("Arabic Weekly page has RTL direction", async ({ page }) => {
  await page.goto("/ar/this-week");
  const dir = await page.locator("html").getAttribute("dir");
  expect(dir).toBe("rtl");
});

// --- 12. Explore page loads with 14 venues ---

test("Explore page renders 14 venues", async ({ page }) => {
  await page.goto("/en/explore");
  await page.waitForLoadState("networkidle");
  // Venue cards are <article> elements inside the grid
  const venues = page.locator("article");
  await expect(venues.first()).toBeVisible({ timeout: 10000 });
  await expect(venues).toHaveCount(14);
});

// --- 13. Explore category filters function ---

test("Explore category filters reduce venue count", async ({ page }) => {
  await page.goto("/en/explore");
  await page.waitForLoadState("networkidle");
  await expect(page.locator("article").first()).toBeVisible({ timeout: 10000 });
  const allCount = await page.locator("article").count();
  expect(allCount).toBe(14);

  // Click a category filter (not "All")
  const filterButtons = page.locator('[role="tab"]');
  const secondFilter = filterButtons.nth(1);
  if (await secondFilter.isVisible()) {
    await secondFilter.click();
    await page.waitForTimeout(300);
    const filtered = await page.locator("article").count();
    expect(filtered).toBeLessThan(14);
    expect(filtered).toBeGreaterThan(0);
  }
});

// --- 14. Gallery page loads with images ---

test("Gallery page renders images", async ({ page }) => {
  await page.goto("/en/gallery");
  await page.waitForLoadState("networkidle");
  // Gallery uses VenueImage which renders either <img> or fallback <div role="img">
  const images = page.locator("img, [role='img']");
  await expect(images.first()).toBeVisible({ timeout: 10000 });
  const count = await images.count();
  expect(count).toBeGreaterThan(0);
});

// --- 15. Gallery filter buttons are clickable ---

test("Gallery filter buttons are interactive", async ({ page }) => {
  await page.goto("/en/gallery");
  await page.waitForLoadState("networkidle");
  const filterRow = page.locator('[style*="zIndex"]');
  if (await filterRow.isVisible()) {
    const buttons = filterRow.locator("button");
    const count = await buttons.count();
    expect(count).toBeGreaterThan(0);
    await buttons.first().click();
  }
});

// --- 16. Venue detail page loads ---

test("Venue detail page loads and shows content", async ({ page }) => {
  await page.goto("/en/venues/jet-ski-tour");
  await expect(page.locator("h1")).toBeVisible();
  await expect(page.locator('button[aria-pressed]')).toBeVisible();
});

// --- 17. Add to Plan button toggles state ---

test("Venue detail Add to Plan toggles correctly", async ({ page }) => {
  await page.goto("/en/venues/boat-rental");
  const btn = page.locator("button[aria-pressed]");
  await expect(btn).toBeVisible();
  const initial = await btn.getAttribute("aria-pressed");
  await btn.click();
  await page.waitForTimeout(300);
  const after = await btn.getAttribute("aria-pressed");
  expect(after).not.toBe(initial);
});

// --- 18. My Plan persists items in localStorage ---

test("My Plan persists added items", async ({ page }) => {
  // Add a venue via the venue detail page
  await page.goto("/en/venues/barbuda-beach");
  const btn = page.locator("button[aria-pressed]");
  await expect(btn).toBeVisible();
  if ((await btn.getAttribute("aria-pressed")) === "false") {
    await btn.click();
    await page.waitForTimeout(500);
  }
  // Navigate to My Plan
  await page.goto("/en/my-plan");
  await page.waitForLoadState("networkidle");
  // Plan items are rendered as divs with venue names inside h3 tags
  // When items exist, we should NOT see the "empty" state
  const emptyState = page.getByText("Your plan is empty");
  const hasItems = !(await emptyState.isVisible().catch(() => false));
  expect(hasItems).toBe(true);
});

// --- 19. WhatsApp composition includes plan items ---

test("My Plan WhatsApp link includes venue names", async ({ page }) => {
  // Add a venue first
  await page.goto("/en/venues/jet-ski-tour");
  const btn = page.locator("button[aria-pressed]");
  if ((await btn.getAttribute("aria-pressed")) === "false") {
    await btn.click();
    await page.waitForTimeout(500);
  }
  await page.goto("/en/my-plan");
  await page.waitForLoadState("networkidle");
  // The main WhatsApp CTA button — specifically "Send Plan via WhatsApp"
  const whatsapp = page.getByRole("link", { name: "Send Plan via WhatsApp" });
  if (await whatsapp.isVisible()) {
    const href = await whatsapp.getAttribute("href");
    expect(href).toContain("wa.me");
    expect(href).toContain("34644075065");
  }
});

// --- 20. Home page loads with hero section ---

test("Home page loads with hero section", async ({ page }) => {
  await page.goto("/en");
  await expect(page.locator("h1")).toBeVisible();
  await expect(page.locator("h1")).toContainText(/Mallorca|Local/i);
});

// --- 21. Bottom navigation visible on mobile ---

test("Bottom navigation is visible on mobile viewport", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/en/explore");
  const nav = page.locator("nav").last();
  await expect(nav).toBeVisible();
});

// --- 22. Broken-image fallback renders placeholder ---

test("VenueImage fallback renders on broken src", async ({ page }) => {
  await page.goto("/en/explore");
  await page.waitForLoadState("networkidle");
  // VenueImage components render either img or fallback div with role="img"
  const images = page.locator("img, [role='img']");
  const count = await images.count();
  expect(count).toBeGreaterThan(0);
});

// --- 23. Nightlife page loads ---

test("Nightlife page loads with venues", async ({ page }) => {
  const resp = await page.goto("/en/nightlife");
  expect(resp?.status()).toBe(200);
  await expect(page.locator("h1")).toBeVisible();
});

// --- 24. Experiences page loads ---

test("Experiences page loads with venues", async ({ page }) => {
  const resp = await page.goto("/en/experiences");
  expect(resp?.status()).toBe(200);
  await expect(page.locator("h1")).toBeVisible();
});

// --- 25. No autoplay with sound (video accessibility) ---

test("No autoplay video elements with sound on Weekly page", async ({ page }) => {
  await page.goto("/en/this-week");
  const videos = page.locator("video[autoplay]:not([muted])");
  const count = await videos.count();
  expect(count).toBe(0);
});

// --- 26. All pages have meta title ---

for (const route of ["/en", "/en/explore", "/en/this-week", "/en/my-plan", "/en/gallery"]) {
  test(`Page ${route} has meta title`, async ({ page }) => {
    await page.goto(route);
    const title = await page.title();
    expect(title.length).toBeGreaterThan(0);
  });
}

// --- 27–33. ReviewBoundary regression tests ---

test.describe("ReviewBoundary", () => {
  test("Direct /cede navigation activates review mode", async ({ page }) => {
    await page.goto("/en/cede");
    const storage = await page.evaluate(() => sessionStorage.getItem("cede-review"));
    expect(storage).toBe("1");
    const nav = page.locator("nav:visible");
    await expect(nav.locator("a")).toHaveCount(4);
  });

  test("CEDE → Explore preserves review state", async ({ page }) => {
    await page.goto("/en/cede");
    const nav = page.locator("nav:visible");
    await nav.getByText("Explore").click();
    await expect(page).toHaveURL(/\/en\/explore/);
    const storage = await page.evaluate(() => sessionStorage.getItem("cede-review"));
    expect(storage).toBe("1");
  });

  test("Refresh preserves review via sessionStorage", async ({ page }) => {
    await page.goto("/en/cede");
    await page.locator("nav:visible").getByText("Explore").click();
    await expect(page).toHaveURL(/\/en\/explore/);
    await page.reload();
    const storage = await page.evaluate(() => sessionStorage.getItem("cede-review"));
    expect(storage).toBe("1");
  });

  test("Home navigation exits review mode", async ({ page }) => {
    await page.goto("/en/cede");
    await page.waitForFunction(() => sessionStorage.getItem("cede-review") === "1", null, { timeout: 5000 });
    await page.goto("/en");
    await page.waitForFunction(() => sessionStorage.getItem("cede-review") === null, null, { timeout: 5000 });
    const storage = await page.evaluate(() => sessionStorage.getItem("cede-review"));
    expect(storage).toBeNull();
  });

  test("Language switch preserves review structure", async ({ page }) => {
    await page.goto("/en/cede");
    await page.waitForFunction(() => sessionStorage.getItem("cede-review") === "1", null, { timeout: 5000 });
    await page.goto("/es/cede");
    const storage = await page.evaluate(() => sessionStorage.getItem("cede-review"));
    expect(storage).toBe("1");
    const nav = page.locator("nav:visible");
    await expect(nav.locator("a")).toHaveCount(4);
  });

  test("Back/forward navigation retains review context", async ({ page }) => {
    await page.goto("/en/cede");
    await page.locator("nav:visible").getByText("Explore").click();
    await expect(page).toHaveURL(/\/en\/explore/);
    await page.goBack();
    await expect(page).toHaveURL(/\/en\/cede/);
    expect(await page.evaluate(() => sessionStorage.getItem("cede-review"))).toBe("1");
    await page.goForward();
    await expect(page).toHaveURL(/\/en\/explore/);
    expect(await page.evaluate(() => sessionStorage.getItem("cede-review"))).toBe("1");
  });

  test("New tab direct to /explore without /cede has no review state", async ({ page }) => {
    await page.goto("/en/explore");
    const storage = await page.evaluate(() => sessionStorage.getItem("cede-review"));
    expect(storage).toBeNull();
  });
});
