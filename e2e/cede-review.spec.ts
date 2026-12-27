import { expect, test } from "@playwright/test";

for (const width of [390, 1440]) {
  test(`Discover journey at ${width}px`, async ({page}) => {
    await page.setViewportSize({width, height:844});
    await page.goto("/en/cede");
    const nav = page.locator("nav:visible");
    await expect(nav).toHaveCount(1);
    await expect(nav.locator("a")).toHaveText(["Discover","Explore","My Trip","Groups"]);
    await nav.getByText("Explore").click();
    for (const dest of ["this-week","gallery","communities"]) {
      await expect(page.locator(`main a[href="/en/${dest}"]`).first()).toBeVisible();
    }
    await nav.getByText("Discover").click();
    await page.getByRole("textbox").fill("private boat for six");
    await page.getByRole("textbox").press("Enter");
    await page.locator("article").first().getByText("Add to My Plan").click();
    await nav.getByText("My Trip").click();
    await page.getByText("Itinerary & expenses").click();
    await expect(page.getByRole("button",{name:"View Boat Rental",exact:true})).toBeVisible();
    await page.getByText("Split Expenses").click();
    await nav.getByText("Groups").click();
    await expect(page.getByRole("button",{name:"Corporate",exact:true})).toBeVisible();
    await expect(nav).toHaveCount(1);
    await nav.getByText("Discover").click();
    await expect(page.getByRole("textbox")).toBeVisible();
    await page.goto("/en/explore");
    await expect(nav.getByText("Home",{exact:true})).toBeVisible();
  });
}

test("Arabic review navigation and booking detail", async ({page}) => {
  await page.setViewportSize({width:360,height:800});
  await page.goto("/ar/cede");
  await expect(page.locator("html")).toHaveAttribute("dir","rtl");
  const nav = page.locator("nav:visible");
  await expect(nav.locator("a")).toHaveCount(4);
  await nav.locator("a").last().click();
  await expect(page.getByRole("tab",{selected:true})).toHaveText("مجموعات");
  await expect(page.locator("a[href^='https://wa.me/']").first()).toHaveAttribute("href",/^https:\/\/wa.me\//);
});
