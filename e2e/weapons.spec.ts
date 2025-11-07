import { test, expect } from './fixtures/auth.fixture';

test.describe('Weapons Page', () => {
  test('should display weapons page', async ({ page }) => {
    await page.goto('/weapons');
    await expect(page.locator('h2')).toContainText('Weapons');
  });

  test('should display weapons grid', async ({ page }) => {
    await page.goto('/weapons');
    await page.waitForSelector('.grid', { timeout: 15000 });
    await expect(page.locator('.grid')).toBeVisible();
  });

  test('should display weapon cards with images', async ({ page }) => {
    await page.goto('/weapons');
    await page.waitForSelector('.item-card', { timeout: 15000 });
    const cards = page.locator('.item-card');
    await expect(cards.first()).toBeVisible();
    await expect(cards.first().locator('img')).toBeVisible();
  });
});
