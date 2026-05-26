/**
 * Test helpers and utilities
 */

/**
 * Wait for a specified duration
 * @param {number} ms - Milliseconds to wait
 */
async function wait(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

/**
 * Generate random string
 * @param {number} length - Length of string
 */
function randomString(length = 10) {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  let result = '';
  for (let i = 0; i < length; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}

/**
 * Generate random email
 */
function randomEmail() {
  return `${randomString(8)}@${randomString(5)}.com`;
}

/**
 * Generate random number in range
 * @param {number} min - Minimum value
 * @param {number} max - Maximum value
 */
function randomNumber(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

/**
 * Check if element exists
 * @param {import('@playwright/test').Locator} locator - Playwright locator
 */
async function elementExists(locator) {
  try {
    await locator.waitFor({ timeout: 100 });
    return true;
  } catch {
    return false;
  }
}

/**
 * Scroll to element
 * @param {import('@playwright/test').Locator} locator - Playwright locator
 */
async function scrollTo(locator) {
  await locator.evaluate(el => el.scrollIntoView());
}

/**
 * Hover over element
 * @param {import('@playwright/test').Locator} locator - Playwright locator
 */
async function hover(locator) {
  await locator.hover();
}

/**
 * Press key combination
 * @param {import('@playwright/test').Page} page - Playwright page
 * @param {string} key - Key to press (e.g., 'Enter', 'Tab', 'Escape')
 */
async function pressKey(page, key) {
  await page.keyboard.press(key);
}

/**
 * Type text with delay (simulates human typing)
 * @param {import('@playwright/test').Locator} locator - Playwright locator
 * @param {string} text - Text to type
 * @param {number} delay - Delay between keystrokes in ms
 */
async function typeWithDelay(locator, text, delay = 50) {
  await locator.focus();
  for (const char of text) {
    await locator.press(char);
    await wait(delay);
  }
}

/**
 * Clear and fill input
 * @param {import('@playwright/test').Locator} locator - Playwright locator
 * @param {string} value - Value to fill
 */
async function clearAndFill(locator, value) {
  await locator.clear();
  await locator.fill(value);
}

/**
 * Get current URL
 * @param {import('@playwright/test').Page} page - Playwright page
 */
async function getCurrentUrl(page) {
  return page.url();
}

/**
 * Get page title
 * @param {import('@playwright/test').Page} page - Playwright page
 */
async function getPageTitle(page) {
  return page.title();
}

/**
 * Reload page
 * @param {import('@playwright/test').Page} page - Playwright page
 */
async function reloadPage(page) {
  await page.reload();
}

/**
 * Go back in browser history
 * @param {import('@playwright/test').Page} page - Playwright page
 */
async function goBack(page) {
  await page.goBack();
}

/**
 * Close all dialogs (alerts, confirms, prompts)
 * @param {import('@playwright/test').Page} page - Playwright page
 * @param {boolean} accept - Whether to accept or dismiss
 */
async function closeDialogs(page, accept = true) {
  page.on('dialog', async dialog => {
    if (accept) {
      await dialog.accept();
    } else {
      await dialog.dismiss();
    }
  });
}

module.exports = {
  wait,
  randomString,
  randomEmail,
  randomNumber,
  elementExists,
  scrollTo,
  hover,
  pressKey,
  typeWithDelay,
  clearAndFill,
  getCurrentUrl,
  getPageTitle,
  reloadPage,
  goBack,
  closeDialogs
};
