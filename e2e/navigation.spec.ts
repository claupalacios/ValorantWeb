import { test, expect } from './fixtures/auth.fixture';

test.describe('Navigation', () => {
  test('should display login page by default', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('mat-card-title')).toContainText('Valorant Database');
  });

  test('should have sidenav menu', async ({ page }) => {
    await page.goto('/login');
    await expect(page.locator('.login-btn')).toBeVisible();
  });
});
