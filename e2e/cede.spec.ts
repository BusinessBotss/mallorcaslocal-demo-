import { test, expect } from "@playwright/test";

test("refine a suggestion, save it and restart without losing the plan", async ({ page }) => {
  await page.goto("/en", { waitUntil: "domcontentloaded" });
  const guide = page.locator("#cede");
  await guide.getByRole("button", { name: "Food & Drinks" }).click();
  const heading = guide.getByRole("heading", { level: 3 });
  await expect(heading).toBeVisible();
  const first = await heading.innerText();
  await guide.getByText("Another idea").click();
  await expect(heading).not.toHaveText(first);
  await guide.getByRole("textbox").fill("pizza");
  await guide.getByRole("textbox").press("Enter");
  await expect(heading).toHaveText("Massimo Pizza");
  await guide.getByText("Add to My Plan").click();
  await guide.getByText("Start over").click();
  await expect(heading).toHaveCount(0);
  await page.goto("/en/my-plan", { waitUntil: "domcontentloaded" });
  await expect(page.getByText("Massimo Pizza").first()).toBeVisible();
});
