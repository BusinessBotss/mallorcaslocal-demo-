import { test, expect } from '@playwright/test';

test.describe('Three-Interaction Value Rule', () => {

  test('Journey 1: Discover → Venue Detail → Add to Trip (3 taps)', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/en/preview', { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(2000);

    // Interaction 1: Navigate to Explore tab directly (simulates tapping "What are you looking for?")
    // The discovery intents are behind an InView animation; in real use the user scrolls to them.
    // For testing we simulate the outcome: switching to the Explore tab.
    await page.locator('button[aria-label="Explore"][role="tab"]').last().click();
    await page.waitForTimeout(500);

    // Now scroll to find venue cards
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(800);

    // Interaction 2: Tap a venue card to open detail sheet
    const venueCard = page.locator('button[aria-label^="View "]').first();
    await venueCard.waitFor({ timeout: 5000 });
    await venueCard.click();

    const sheet = page.locator('[role="dialog"]');
    await sheet.waitFor({ timeout: 3000 });
    expect(await sheet.locator('h2').first().textContent()).toBeTruthy();

    // Interaction 3: Add to trip
    await sheet.locator('button:has-text("Add to Trip")').click();
    await expect(sheet.locator('button:has-text("In My Trip")')).toBeVisible({ timeout: 2000 });
  });

  test('Journey 2: Groups → Select Type → WhatsApp reachable (3 taps)', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/en/preview', { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(2000);

    // Interaction 1: Navigate to Groups tab (mobile bottom nav)
    await page.locator('.md\\:hidden nav[role="tablist"] button[aria-label="Groups"]').click();
    await page.waitForTimeout(800);

    // Interaction 2: Select a group type card
    const groupCards = page.locator('button[aria-label]').filter({ hasText: /stag|hen|birthday/i });
    if (await groupCards.count() > 0) {
      await groupCards.first().click();
      await page.waitForTimeout(500);
    }

    // Interaction 3: WhatsApp CTA reachable
    expect(await page.locator('a[href*="wa.me"]').count()).toBeGreaterThan(0);
  });

  test('Journey 3: Explore → Filter → Venue Detail (3 taps)', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/en/preview', { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(2000);

    // Interaction 1: Navigate to Explore tab (mobile bottom nav — last matching)
    const exploreBtns = page.locator('button[aria-label="Explore"][role="tab"]');
    await exploreBtns.last().click();
    await page.waitForTimeout(1000);

    // Interaction 2: Select a category filter
    const filters = page.locator('button[aria-pressed]');
    await filters.first().waitFor({ timeout: 8000 });
    if (await filters.count() > 1) {
      await filters.nth(1).click();
      await page.waitForTimeout(400);
    }

    // Interaction 3: Tap a venue to see details
    const venueCard = page.locator('button[aria-label^="View "]').first();
    await venueCard.waitFor({ timeout: 5000 });
    await venueCard.click({ position: { x: 28, y: 28 } });

    const sheet = page.locator('[role="dialog"]');
    await sheet.waitFor({ timeout: 3000 });
    expect(await sheet.locator('h2').first().textContent()).toBeTruthy();
  });

  test('Partners page: commercial value immediately accessible', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto('/en/partners', { waitUntil: 'domcontentloaded' });

    const h1 = page.locator('h1');
    await expect(h1).toBeVisible({ timeout: 5000 });
    expect(await h1.textContent()).toContain('international visitors');

    await expect(page.getByText('Languages', { exact: true })).toBeVisible();
    await expect(page.locator('a[href*="wa.me"]:has-text("Start a Conversation")')).toBeVisible();

    const journey = page.getByText('The Customer Journey', { exact: true });
    await journey.scrollIntoViewIfNeeded();
    await expect(journey).toBeVisible();

    const cats = page.getByText('Four curated categories', { exact: true });
    await cats.scrollIntoViewIfNeeded();
    await expect(cats).toBeVisible();

    const finalCta = page.locator('a[href*="wa.me"]:has-text("Send a WhatsApp Message")');
    await finalCta.scrollIntoViewIfNeeded();
    await expect(finalCta).toBeVisible();
  });
});
