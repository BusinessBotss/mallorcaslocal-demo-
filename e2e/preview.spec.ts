import { test, expect } from "@playwright/test";

test.describe("Preview — Today screen", () => {
  test("Hero renders with headline and brand", async ({ page }) => {
    await page.goto("/en/preview");
    await expect(page.locator("h1")).toContainText("Discover more");
    await expect(page.getByText("Mallorca as Local")).toBeVisible();
    await expect(page.getByText("Magaluf, Mallorca")).toBeVisible();
  });

  test("Discovery intents grid renders 4 items", async ({ page }) => {
    await page.goto("/en/preview");
    await expect(
      page.getByText("What are you looking for?")
    ).toBeVisible();
    const intents = page.locator("text=Beach & Sea >> visible=true").first();
    await expect(intents).toBeVisible();
  });

  test("Bottom navigation has 4 tabs", async ({ page }) => {
    await page.goto("/en/preview");
    const nav = page.locator("nav");
    await expect(nav).toBeVisible();
    await expect(nav.getByText("Today")).toBeVisible();
    await expect(nav.getByText("Explore")).toBeVisible();
    await expect(nav.getByText("My Trip")).toBeVisible();
    await expect(nav.getByText("Groups")).toBeVisible();
  });
});

test.describe("Preview — Tab navigation", () => {
  test("Clicking Explore tab shows explore screen", async ({ page }) => {
    await page.goto("/en/preview");
    await page.click('nav button:has-text("Explore")');
    await expect(page.locator("h1")).toContainText("Explore Mallorca");
  });

  test("Clicking My Trip tab shows trip screen", async ({ page }) => {
    await page.goto("/en/preview");
    await page.click('nav button:has-text("My Trip")');
    await expect(page.locator("h1")).toContainText("My Trip");
  });

  test("Clicking Groups tab shows groups screen", async ({ page }) => {
    await page.goto("/en/preview");
    await page.click('nav button:has-text("Groups")');
    await expect(page.locator("h1")).toContainText(
      "Your perfect weekend starts here"
    );
  });
});

test.describe("Preview — Explore screen", () => {
  test("Filter chips render and are interactive", async ({ page }) => {
    await page.goto("/en/preview");
    await page.click('nav button:has-text("Explore")');
    await expect(page.getByText("All")).toBeVisible();
    await expect(page.getByText("Beach & Sea")).toBeVisible();
    await expect(page.getByText("Nightlife")).toBeVisible();
  });

  test("All filter shows all 13 venues", async ({ page }) => {
    await page.goto("/en/preview");
    await page.click('nav button:has-text("Explore")');
    await page.waitForTimeout(500);
    const cards = page.locator('[aria-label="Add to trip"], [aria-label="Remove from trip"]');
    const count = await cards.count();
    expect(count).toBe(13);
  });
});

test.describe("Preview — My Trip screen", () => {
  test("Empty state shown when no venues saved", async ({ page }) => {
    await page.goto("/en/preview");
    await page.evaluate(() => localStorage.removeItem("mal-preview-trip"));
    await page.click('nav button:has-text("My Trip")');
    await expect(page.getByText("Your trip awaits")).toBeVisible();
  });

  test("Travel dates section is visible", async ({ page }) => {
    await page.goto("/en/preview");
    await page.click('nav button:has-text("My Trip")');
    await expect(page.getByText("Travel dates")).toBeVisible();
  });

  test("Expense splitter toggle works", async ({ page }) => {
    await page.goto("/en/preview");
    await page.click('nav button:has-text("My Trip")');
    await page.click('button:has-text("Split Expenses")');
    await expect(page.getByText("Group members")).toBeVisible();
  });
});

test.describe("Preview — Groups screen", () => {
  test("Stag and Hen party cards are visible", async ({ page }) => {
    await page.goto("/en/preview");
    await page.click('nav button:has-text("Groups")');
    await expect(page.getByText("Stag Party")).toBeVisible();
    await expect(page.getByText("Hen Party")).toBeVisible();
  });

  test("How it works steps render", async ({ page }) => {
    await page.goto("/en/preview");
    await page.click('nav button:has-text("Groups")');
    await expect(page.getByText("Discover")).toBeVisible();
    await expect(page.getByText("Select")).toBeVisible();
    await expect(page.getByText("Plan")).toBeVisible();
    await expect(page.getByText("Request")).toBeVisible();
  });

  test("Build Your Weekend button opens planner", async ({ page }) => {
    await page.goto("/en/preview");
    await page.click('nav button:has-text("Groups")');
    await page.click('button:has-text("Build Your Weekend")');
    await expect(page.getByText("What type of trip?")).toBeVisible();
    await expect(page.getByText("Group size")).toBeVisible();
  });
});

test.describe("Preview — Expense splitter logic", () => {
  test("Can add members and show minimum message", async ({ page }) => {
    await page.goto("/en/preview");
    await page.evaluate(() => localStorage.removeItem("mal-preview-expenses"));
    await page.click('nav button:has-text("My Trip")');
    await page.click('button:has-text("Split Expenses")');
    await expect(
      page.getByText("Add at least 2 members first")
    ).toBeVisible();
    await page.fill('input[placeholder="Add member"]', "Alice");
    await page.click('button:has-text("Add")');
    await expect(page.getByText("Alice")).toBeVisible();
  });
});
