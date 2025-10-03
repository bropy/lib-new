import { test, expect } from '@playwright/test';

test.describe('Homepage', () => {
  test('should display hero section', async ({ page }) => {
    await page.goto('/en');
    
    // Check if hero section is visible
    await expect(page.locator('h1')).toBeVisible();
    await expect(page.locator('text=Discover amazing books')).toBeVisible();
  });

  test('should display trending books', async ({ page }) => {
    await page.goto('/en');
    
    // Wait for trending books to load
    await expect(page.locator('text=Trending Books')).toBeVisible();
    
    // Check if book cards are displayed
    await expect(page.locator('[data-testid="book-card"]').first()).toBeVisible();
  });

  test('should navigate to book details', async ({ page }) => {
    await page.goto('/en');
    
    // Wait for trending books to load
    await expect(page.locator('[data-testid="book-card"]').first()).toBeVisible();
    
    // Click on first book card
    await page.locator('[data-testid="book-card"]').first().click();
    
    // Should navigate to book details page
    await expect(page).toHaveURL(/\/book\/.+/);
    await expect(page.locator('h1')).toBeVisible();
  });

  test('should change language', async ({ page }) => {
    await page.goto('/en');
    
    // Click language selector
    await page.locator('[data-testid="language-selector"]').click();
    
    // Select German
    await page.locator('text=🇩🇪 Deutsch').click();
    
    // Should navigate to German version
    await expect(page).toHaveURL('/de');
  });
});
