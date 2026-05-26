/**
 * Example Playwright test file
 * Demonstrates basic Playwright test patterns
 */
const { test, expect } = require('@playwright/test');

test.describe('Example Web App Tests', () => {
  
  // Before each test
  test.beforeEach(async ({ page }) => {
    // Navigate to the base URL (configured in playwright.config.js)
    await page.goto('/');
  });

  // Basic navigation test
  test('should load the homepage', async ({ page }) => {
    await expect(page).toHaveTitle(/.*/);
    await expect(page).toHaveURL('/');
  });

  // Test with multiple steps
  test('should have main heading', async ({ page }) => {
    const heading = page.locator('h1');
    await expect(heading).toBeVisible();
  });

  // Test with form interaction
  test('should handle form submission', async ({ page }) => {
    // Example: Fill and submit a form
    // await page.fill('#username', 'testuser');
    // await page.fill('#password', 'password123');
    // await page.click('#submit');
    // await expect(page).toHaveURL('/dashboard');
  });

  // Test with assertions
  test('should display correct content', async ({ page }) => {
    const content = page.locator('.content');
    await expect(content).toContainText('Welcome');
  });

  // Test with multiple pages
  test('should navigate between pages', async ({ page }) => {
    // await page.click('a[href="/about"]');
    // await expect(page).toHaveURL('/about');
    // await expect(page).toHaveTitle(/About/);
  });

  // Test with screenshots
  test('should match screenshot', async ({ page }) => {
    // await expect(page).toHaveScreenshot('homepage.png');
  });

});

// Test with authentication
// test.describe('Authenticated Tests', () => {
//   test.use({ storageState: 'storageState.json' });
//   
//   test('should access protected route', async ({ page }) => {
//     await page.goto('/dashboard');
//     await expect(page).toHaveURL('/dashboard');
//   });
// });

// Test with different viewports
test.describe('Responsive Tests', () => {
  test('should work on mobile viewport', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto('/');
    await expect(page).toHaveTitle(/.*/);
  });

  test('should work on tablet viewport', async ({ page }) => {
    await page.setViewportSize({ width: 768, height: 1024 });
    await page.goto('/');
    await expect(page).toHaveTitle(/.*/);
  });
});

// Test with slow mode for debugging
test.describe('Debug Tests', () => {
  test('slow test for debugging', async ({ page }) => {
    // Use slowMo in config or here
    await page.goto('/');
    // Add debug statements
    console.log('Page loaded');
  });
});
