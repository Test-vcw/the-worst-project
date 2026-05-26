/**
 * Home Page - Page Object Model
 * Encapsulates selectors and actions for the home page
 */
class HomePage {
  constructor(page) {
    this.page = page;
    
    // Selectors
    this.title = page.locator('h1');
    this.subtitle = page.locator('.subtitle');
    this.ctaButton = page.locator('button.cta');
    this.navigation = page.locator('nav');
    this.features = page.locator('.features');
    this.footer = page.locator('footer');
  }

  async navigate() {
    await this.page.goto('/');
  }

  async getTitle() {
    return await this.title.textContent();
  }

  async getSubtitle() {
    return await this.subtitle.textContent();
  }

  async clickCTA() {
    await this.ctaButton.click();
  }

  async isLoaded() {
    await this.page.waitForLoadState('networkidle');
    await expect(this.title).toBeVisible();
  }

  async takeScreenshot(name) {
    await this.page.screenshot({ path: `screenshots/${name}.png` });
  }
}

module.exports = HomePage;
