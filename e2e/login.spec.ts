import { test, expect } from './fixtures/auth.fixture';

test.describe('Login Page', () => {
  test('should display login page', async ({ page }) => {
    await page.goto('/login');
    await expect(page.locator('mat-card-title')).toContainText('Valorant Database');
  });

  test('should have login button', async ({ page }) => {
    await page.goto('/login');
    await expect(page.locator('.login-btn')).toBeVisible();
  });
});
