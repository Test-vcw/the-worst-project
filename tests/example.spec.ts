import { test, expect } from '@playwright/test';

test('basic test - homepage should load', async ({ page }) => {
  await page.goto('https://example.com');
  await expect(page).toHaveTitle(/Example Domain/);
});

test('navigation test - click on link', async ({ page }) => {
  await page.goto('https://example.com');
  const link = page.getByRole('link', { name: 'More information...' });
  await expect(link).toBeVisible();
});

test('form test - search functionality', async ({ page }) => {
  await page.goto('https://www.google.com');
  await page.getByRole('combobox', { name: 'Search' }).fill('playwright testing');
  await page.getByRole('combobox', { name: 'Search' }).press('Enter');
  await expect(page).toHaveURL(/search/);
});
