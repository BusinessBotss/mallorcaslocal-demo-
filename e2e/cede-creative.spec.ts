import { test, expect } from "@playwright/test";

for (const width of [
  320, 360, 375, 390, 414, 430, 768, 1024, 1280, 1440, 1920,
]) {
  test("entry and results fit " + width, async ({ page }) => {
    await page.setViewportSize({ width, height: width < 600 ? 740 : 960 });
    await page.goto("/en/cede");
    const main = page.locator("main");
    const check = async () =>
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth),
      ).toBeLessThanOrEqual(width);
    await check();
    await expect(main.getByRole("textbox")).toBeInViewport();
    await expect(
      main.getByRole("button", { name: "Boat Rental", exact: true }),
    ).toBeInViewport();
    await main.getByText("A boat for six", { exact: true }).last().click();
    await expect(
      main.getByRole("button", { name: "Guests · 6" }),
    ).toBeVisible();
    await expect(
      main.locator("[data-section=confirmation] article").first(),
    ).toContainText("Boat Rental");
    await check();
  });
}

test("reduced motion, keyboard carousel, focus return and inquiry", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/en/cede");
  const reel = page.getByRole("region", { name: "Island picks" });
  const boat = reel.getByRole("button", { name: "Boat Rental", exact: true });
  await boat.focus();
  await page.keyboard.press("ArrowRight");
  const club = reel.getByRole("button", { name: "Beach Club Folies" });
  await expect(club).toBeFocused();
  await page.keyboard.press("Enter");
  const sheet = page.getByRole("dialog");
  await expect(sheet).toHaveAccessibleName("Beach Club Folies");
  await expect(sheet.locator("a[href^='https://wa.me/']")).toHaveAttribute(
    "href",
    /Beach%20Club%20Folies/,
  );
  await sheet.getByText("Add to My Plan").click();
  await expect(sheet.locator("[aria-pressed=true]")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(club).toBeFocused();
  expect(
    await reel.evaluate((e) => e.getAnimations({ subtree: true }).length),
  ).toBe(0);
});

test("field remains editable across changes and results", async ({ page }) => {
  await page.goto("/en/cede");
  await page.getByRole("textbox").fill("private boat");
  await page.getByRole("button", { name: "Guide me" }).click();
  const n = page.getByRole("spinbutton", { name: "Guests" });
  await n.pressSequentially("12");
  await expect(n).toHaveValue("12");
  await page
    .locator("main form")
    .last()
    .getByRole("button", { name: "Discover" })
    .click();
  await expect(page.getByText("Guests · 12")).toBeVisible();
});

test("touch swipe and short visual viewport", async ({ browser }) => {
  const page = await browser.newPage({
    hasTouch: true,
    viewport: { width: 390, height: 844 },
  });
  await page.goto("/en/cede");
  const reel = page.getByRole("region", { name: "Island picks" });
  const box = await reel.boundingBox();
  if (!box) throw new Error("Missing reel");
  const session = await page.context().newCDPSession(page);
  const y = Math.round(box.y + box.height / 2);
  for (let x = 320; x >= 60; x -= 10) {
    await session.send("Input.dispatchTouchEvent", {
      type: x === 320 ? "touchStart" : "touchMove",
      touchPoints: [{ x, y }],
    });
    await page.waitForTimeout(16);
  }
  await session.send("Input.dispatchTouchEvent", {
    type: "touchEnd",
    touchPoints: [],
  });
  await expect(reel.getByText("02 / 04")).toBeVisible();
  await page.setViewportSize({ width: 390, height: 380 });
  await page.getByRole("textbox").tap();
  await expect(page.getByRole("textbox")).toBeInViewport({ ratio: 1 });
  await expect(page.getByRole("button", { name: "Discover" })).toBeInViewport();
  await page.close();
});

test("language switch stays in discovery", async ({ page }) => {
  await page.goto("/en/cede");
  await page.getByRole("button", { name: "EN · English" }).click();
  await page.getByRole("link", { name: "Español" }).click();
  await page.waitForURL("**/es/cede");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "¿Qué te gustaría vivir?",
  );
});

test("group options remain usable when photography fails", async ({ page }) => {
  await page.route("**/23_fhkqnz.png", (route) => route.abort());
  await page.goto("/en/preview#groups");
  const card = page.getByRole("button", { name: "Corporate", exact: true });
  await expect(card.locator("svg")).toBeVisible();
  await expect(card.locator("img")).toHaveCount(0);
  await card.click();
  await expect(page.getByText("Group Size", { exact: false }).first()).toBeVisible();
});
