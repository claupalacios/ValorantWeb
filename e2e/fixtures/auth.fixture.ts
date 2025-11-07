import { test as base } from '@playwright/test';

export const test = base.extend({
  page: async ({ page }, use) => {
    // Set testing flag before navigation
    await page.addInitScript(() => {
      (window as any).TESTING = true;
    });
    // Block all Auth0 requests
    await page.route('**/*auth0.com/**', route => {
      route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({ success: true })
      });
    });

    // Mock Auth0 SDK before page loads
    await page.addInitScript(() => {
      // Create mock Auth0 client
      const mockAuth0Client = {
        isAuthenticated$: {
          subscribe: (callback: any) => {
            callback(true);
            return { unsubscribe: () => {} };
          },
          pipe: () => mockAuth0Client.isAuthenticated$
        },
        isLoading$: {
          subscribe: (callback: any) => {
            callback(false);
            return { unsubscribe: () => {} };
          },
          pipe: () => mockAuth0Client.isLoading$
        },
        user$: {
          subscribe: (callback: any) => {
            callback({ email: 'test@example.com', sub: 'auth0|123' });
            return { unsubscribe: () => {} };
          }
        },
        error$: {
          subscribe: (callback: any) => {
            callback(null);
            return { unsubscribe: () => {} };
          }
        },
        getAccessTokenSilently: () => Promise.resolve('mock-jwt-token'),
        loginWithRedirect: () => Promise.resolve(),
        logout: () => Promise.resolve()
      };

      // Override Auth0 module
      (window as any).AuthService = mockAuth0Client;
    });

    await use(page);
  }
});

export { expect } from '@playwright/test';
