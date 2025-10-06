import { test, expect } from '@playwright/test';

test.describe('Book Details Page', () => {
  test('should display book information', async ({ page }) => {
    await page.goto('/en/book/OL472542W');
    await expect(page.locator('h1')).toBeVisible();
    await expect(page.locator('img[alt*="book"]')).toBeVisible();
    await expect(page.locator('text=Back to Home')).toBeVisible();
  });

  test('should display watch button', async ({ page }) => {
    await page.goto('/en/book/OL472542W');
    await expect(page.locator('[data-testid="watch-button"]')).toBeVisible();
  });

  test('should display comments section', async ({ page }) => {
    await page.goto('/en/book/OL472542W');
    await expect(page.locator('text=Leave a Comment')).toBeVisible();
    await expect(page.locator('input[placeholder*="name"]')).toBeVisible();
    await expect(page.locator('input[placeholder*="email"]')).toBeVisible();
    await expect(
      page.locator('textarea[placeholder*="thoughts"]')
    ).toBeVisible();
  });

  test('should submit comment', async ({ page }) => {
    await page.goto('/en/book/OL472542W');
    await page.locator('input[placeholder*="name"]').fill('Test User');
    await page.locator('input[placeholder*="email"]').fill('test@example.com');
    await page
      .locator('textarea[placeholder*="thoughts"]')
      .fill('This is a great book!');
    await page.locator('button[type="submit"]').click();
    await expect(
      page.locator('text=Comment submitted successfully')
    ).toBeVisible();
  });

  test('should trigger sentry error', async ({ page }) => {
    await page.goto('/en/book/OL472542W');

    await page.evaluate(() => {
      const win = window as Window & {
        Sentry?: { captureException: (error: Error) => void };
      };
      if (win.Sentry) {
        win.Sentry.captureException(
          new Error('Test Sentry Error from Book Details')
        );
      }
    });

    const sentryLoaded = await page.evaluate(() => {
      const win = window as Window & { Sentry?: unknown };
      return typeof window !== 'undefined' && win.Sentry !== undefined;
    });

    expect(sentryLoaded).toBe(true);
  });
});
