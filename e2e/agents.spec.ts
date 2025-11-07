import { test, expect } from './fixtures/auth.fixture';

test.describe('Agents Page', () => {
  test('should display agents page', async ({ page }) => {
    await page.goto('/agents');
    await expect(page.locator('.container')).toBeVisible();
  });

  test('should display agents grid after loading', async ({ page }) => {
    await page.goto('/agents');
    await page.waitForSelector('.agents-grid', { timeout: 15000 });
    await expect(page.locator('.agents-grid')).toBeVisible();
  });

  test('should display agent cards', async ({ page }) => {
    await page.goto('/agents');
    await page.waitForSelector('.agent-card', { timeout: 15000 });
    const cards = page.locator('.agent-card');
    await expect(cards.first()).toBeVisible();
  });
});
