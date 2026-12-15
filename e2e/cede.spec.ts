import { test, expect } from "@playwright/test";

test("free text to guided edits and persistent plan", async ({ page }) => {
  await page.goto("/en/cede");
  await page
    .getByRole("textbox")
    .fill("A private boat for six friends this Saturday under €400");
  await page.getByRole("button", { name: "Guide me" }).click();
  await expect(page.getByRole("button", { name: "Guests · 6" })).toBeVisible();
  await page
    .getByRole("combobox", { name: /Budget basis/ })
    .selectOption("total");
  await page
    .locator("main form")
    .last()
    .getByRole("button", { name: "Discover" })
    .click();
  await page.getByRole("button", { name: "Guests · 6" }).click();
  await page.getByLabel("Guests", { exact: true }).fill("4");
  await page
    .locator("main form")
    .last()
    .getByRole("button", { name: "Discover" })
    .click();
  await expect(page.getByText("Budget basis · Total")).toBeVisible();
  await expect(page.getByText("Guests · 4")).toBeVisible();
  await expect(page.locator("[data-section=verified]")).toHaveCount(0);
  const boat = page.locator("[data-section=confirmation] article").first();
  await expect(boat.getByRole("heading")).toHaveText("Boat Rental");
  await expect(
    boat.getByText("View Details", { exact: false }),
  ).toHaveAttribute("href", "/en/venues/boat-rental");
  await boat.getByText("Add to My Plan").click();
  await expect(boat.getByRole("button")).toHaveAttribute(
    "aria-pressed",
    "true",
  );
  await page.getByText("Start over").click();
  await page.locator("main").getByText("My Plan", { exact: true }).click();
  await page.waitForURL("**/en/my-plan");
  await page.reload();
  await expect(page.getByText("Boat Rental").first()).toBeVisible();
});

test("Spanish, no false positives, explicit alternatives and a quote link", async ({
  page,
}) => {
  await page.goto("/es/cede");
  await page.getByRole("textbox").fill("pizza");
  await page.getByRole("textbox").press("Enter");
  await expect(page.locator("article")).not.toHaveCount(0);
  await expect(page.locator("main")).not.toContainText("Massimo");
  await expect(page.locator("[data-section=verified]")).toHaveCount(0);
  await expect(
    page.getByText("Solicitar presupuesto", { exact: false }),
  ).toHaveAttribute("href", /^https:\/\/wa.me\//);
  await page.getByRole("textbox").fill("barco para seis amigos mañana");
  await page.getByRole("textbox").press("Enter");
  await expect(page.getByText("Personas · 6")).toBeVisible();
});

for (const lang of ["de", "fr", "it", "ar", "ru"]) {
  test(lang + " guided route supports narrow screens", async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 800 });
    await page.goto("/" + lang + "/cede");
    await expect(page.locator("html")).toHaveAttribute(
      "dir",
      lang === "ar" ? "rtl" : "ltr",
    );
    const guide = page.locator("main form");
    await guide.getByRole("combobox").first().selectOption("nightlife");
    await guide.getByRole("button").last().click();
    await expect(page.locator("[data-section=verified] article")).toHaveCount(
      5,
    );
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBeLessThanOrEqual(360);
  });
}
test("visible suggestion and group planner", async ({ page }) => {
  await page.goto("/en/cede");
  await page.getByRole("button", { name: "Beach Clubs", exact: true }).click();
  await expect(page.locator("[data-section=verified] article")).toHaveCount(2);
  await page.locator("main").getByText("Groups", { exact: true }).click();
  await expect(
    page.getByRole("tab", { name: "Groups" }).last(),
  ).toHaveAttribute("aria-selected", "true");
});
