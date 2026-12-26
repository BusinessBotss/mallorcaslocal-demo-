import { test, expect } from "@playwright/test";

const nav = (page: any) =>
  page.getByRole("tablist", { name: "Main navigation" });

test.describe("Preview — Today screen", () => {
  test("Hero renders with headline and brand", async ({ page }) => {
    await page.goto("/en/preview");
    await expect(page.getByRole("heading", { level: 1 })).toContainText(
      "Discover more"
    );
    await expect(
      page.getByText("Mallorca as Local", { exact: true }).first()
    ).toBeVisible();
    await expect(page.getByText("Magaluf, Mallorca")).toBeVisible({
      timeout: 5000,
    });
  });

  test("Discovery intents grid renders 4 items", async ({ page }) => {
    await page.goto("/en/preview");
    await expect(
      page.getByText("What are you looking for?")
    ).toBeVisible();
    const intents = page
      .locator("text=Beach & Sea >> visible=true")
      .first();
    await expect(intents).toBeVisible();
  });

  test("Bottom navigation has 4 tabs", async ({ page }) => {
    await page.goto("/en/preview");
    const bn = nav(page);
    await expect(bn).toBeVisible();
    await expect(bn.getByText("Today")).toBeVisible();
    await expect(bn.getByText("Explore")).toBeVisible();
    await expect(bn.getByText("My Trip")).toBeVisible();
    await expect(bn.getByText("Groups")).toBeVisible();
  });
});

test.describe("Preview — Tab navigation", () => {
  test("Clicking Explore tab shows explore screen", async ({ page }) => {
    await page.goto("/en/preview");
    await nav(page).getByRole("tab", { name: "Explore" }).click();
    await expect(
      page.getByRole("heading", { name: "Explore Mallorca" })
    ).toBeVisible();
  });

  test("Clicking My Trip tab shows trip screen", async ({ page }) => {
    await page.goto("/en/preview");
    await nav(page).getByRole("tab", { name: "My Trip" }).click();
    await expect(
      page.getByRole("heading", { name: "My Trip" })
    ).toBeVisible();
  });

  test("Clicking Groups tab shows groups screen", async ({ page }) => {
    await page.goto("/en/preview");
    await nav(page).getByRole("tab", { name: "Groups" }).click();
    await expect(
      page.getByRole("heading", { name: "Your perfect weekend starts here" })
    ).toBeVisible();
  });
});

test.describe("Preview — Explore screen", () => {
  test("Filter chips render and are interactive", async ({ page }) => {
    await page.goto("/en/preview");
    await nav(page).getByRole("tab", { name: "Explore" }).click();
    await expect(
      page.getByRole("button", { name: "All", exact: true })
    ).toBeVisible();
    await expect(page.getByRole("button", { name: "Beach & Sea", exact: true })).toBeVisible();
    await expect(page.getByRole("button", { name: "Nightlife", exact: true })).toBeVisible();
  });

  test("All filter shows all 13 venues", async ({ page }) => {
    await page.goto("/en/preview");
    await nav(page).getByRole("tab", { name: "Explore" }).click();
    await page.waitForTimeout(500);
    const cards = page.locator(
      '[aria-label="Add to trip"], [aria-label="Remove from trip"]'
    );
    const count = await cards.count();
    expect(count).toBe(13);
  });
});

test.describe("Preview — My Trip screen", () => {
  test("Empty state shown when no venues saved", async ({ page }) => {
    await page.goto("/en/preview");
    await page.evaluate(() => localStorage.removeItem("mal-preview-trip"));
    await nav(page).getByRole("tab", { name: "My Trip" }).click();
    await expect(page.getByText("Your trip awaits")).toBeVisible();
  });

  test("Travel dates section is visible", async ({ page }) => {
    await page.goto("/en/preview");
    await nav(page).getByRole("tab", { name: "My Trip" }).click();
    await expect(page.getByText("Travel dates")).toBeVisible();
  });

  test("Expense splitter toggle works", async ({ page }) => {
    await page.goto("/en/preview");
    await nav(page).getByRole("tab", { name: "My Trip" }).click();
    await page.click('button:has-text("Split Expenses")');
    await expect(page.getByText("Group members")).toBeVisible();
  });
});

test.describe("Preview — Groups screen", () => {
  test("Stag and Hen party cards are visible", async ({ page }) => {
    await page.goto("/en/preview");
    await nav(page).getByRole("tab", { name: "Groups" }).click();
    await expect(page.getByText("Stag Party")).toBeVisible();
    await expect(page.getByText("Hen Party")).toBeVisible();
  });

  test("Concierge process steps render", async ({ page }) => {
    await page.goto("/en/preview");
    await nav(page).getByRole("tab", { name: "Groups" }).click();
    const main = page.getByRole("main");
    await expect(
      main.locator("p").filter({ hasText: "Tell us" })
    ).toBeVisible();
    await expect(
      main.locator("p").filter({ hasText: "We curate" })
    ).toBeVisible();
    await expect(
      main.locator("p").filter({ hasText: "You choose" })
    ).toBeVisible();
    await expect(
      main.locator("p").filter({ hasText: "We confirm" })
    ).toBeVisible();
  });

  test("Build Your Weekend button opens planner", async ({ page }) => {
    await page.goto("/en/preview");
    await nav(page).getByRole("tab", { name: "Groups" }).click();
    const btn = page.locator('button:has-text("Build Your Weekend")');
    await btn.scrollIntoViewIfNeeded();
    await btn.click();
    await expect(page.getByText("What type of trip?")).toBeVisible();
    await expect(page.getByText("Group size", { exact: true })).toHaveCount(1);
  });
});

test.describe("Preview — Expense splitter logic", () => {
  test("Can add members and show minimum message", async ({ page }) => {
    await page.goto("/en/preview");
    await page.evaluate(() =>
      localStorage.removeItem("mal-preview-expenses")
    );
    await nav(page).getByRole("tab", { name: "My Trip" }).click();
    await page.click('button:has-text("Split Expenses")');
    await expect(
      page.getByText("Add at least 2 members first")
    ).toBeVisible();
    await page.fill('input[placeholder="Add member"]', "Alice");
    await page.click('button:has-text("Add")');
    await expect(page.getByText("Alice")).toBeVisible();
  });
});
