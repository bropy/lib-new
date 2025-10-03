import { test, expect } from '@playwright/test';

test.describe('Book Details Page', () => {
  test('should display book information', async ({ page }) => {
    await page.goto('/en/book/OL472549W');
    
    // Check if book title is visible
    await expect(page.locator('h1')).toBeVisible();
    
    // Check if book cover is visible
    await expect(page.locator('img[alt*="book"]')).toBeVisible();
    
    // Check if back button is present
    await expect(page.locator('text=Back to Home')).toBeVisible();
  });

  test('should display watch button', async ({ page }) => {
    await page.goto('/en/book/OL472549W');
    
    // Check if watch button is present
    await expect(page.locator('[data-testid="watch-button"]')).toBeVisible();
  });

  test('should display comments section', async ({ page }) => {
    await page.goto('/en/book/OL472549W');
    
    // Check if comments section is visible
    await expect(page.locator('text=Leave a Comment')).toBeVisible();
    
    // Check if comment form is present
    await expect(page.locator('input[placeholder*="name"]')).toBeVisible();
    await expect(page.locator('input[placeholder*="email"]')).toBeVisible();
    await expect(page.locator('textarea[placeholder*="thoughts"]')).toBeVisible();
  });

  test('should submit comment', async ({ page }) => {
    await page.goto('/en/book/OL472549W');
    
    // Fill comment form
    await page.locator('input[placeholder*="name"]').fill('Test User');
    await page.locator('input[placeholder*="email"]').fill('test@example.com');
    await page.locator('textarea[placeholder*="thoughts"]').fill('This is a great book!');
    
    // Submit comment
    await page.locator('button[type="submit"]').click();
    
    // Check if success message appears
    await expect(page.locator('text=Comment submitted successfully')).toBeVisible();
  });
});
