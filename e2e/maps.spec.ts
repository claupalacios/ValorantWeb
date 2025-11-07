import { test, expect } from './fixtures/auth.fixture';

test.describe('Maps Page', () => {
  test('should display maps page', async ({ page }) => {
    await page.goto('/maps');
    await expect(page.locator('h2')).toContainText('Maps');
  });

  test('should display maps grid after loading', async ({ page }) => {
    await page.goto('/maps');
    await page.waitForSelector('.grid', { timeout: 15000 });
    await expect(page.locator('.grid')).toBeVisible();
  });

  test('should display map cards with images', async ({ page }) => {
    await page.goto('/maps');
    await page.waitForSelector('.item-card', { timeout: 15000 });
    const cards = page.locator('.item-card');
    await expect(cards.first()).toBeVisible();
    await expect(cards.first().locator('img')).toBeVisible();
  });

  test('should display map names', async ({ page }) => {
    await page.goto('/maps');
    await page.waitForSelector('.item-card h3', { timeout: 15000 });
    const firstCardTitle = page.locator('.item-card h3').first();
    await expect(firstCardTitle).toBeVisible();
  });
});
