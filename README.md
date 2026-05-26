# The Worst Project - Playwright Testing

A Playwright-based end-to-end testing project for web applications.

## Project Structure

```
the-worst-project/
├── tests/
│   ├── example.spec.js          # Example test file with basic patterns
│   ├── api/
│   │   └── apiTests.spec.js    # API testing examples
│   ├── pages/
│   │   └── HomePage.js          # Page Object Model example
│   ├── fixtures/
│   │   └── testFixtures.js     # Custom test fixtures
│   ├── utils/
│   │   └── helpers.js           # Test helper functions
│   ├── global-setup.js          # Global setup (runs once before all tests)
│   └── global-teardown.js       # Global teardown (runs once after all tests)
├── playwright.config.js         # Playwright configuration
├── package.json                # Project dependencies and scripts
├── .github/
│   └── workflows/
│       └── playwright.yml       # GitHub Actions CI workflow
└── .gitignore                  # Git ignore patterns
```

## Getting Started

### Prerequisites
- Node.js 18+ (recommended: 20+)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Install Playwright browsers:
```bash
npx playwright install
```

### Running Tests

- **Run all tests:**
  ```bash
  npm test
  ```

- **Run tests with UI mode:**
  ```bash
  npm run test:ui
  ```

- **Run tests headed (visible browser):**
  ```bash
  npm run test:headed
  ```

- **Run tests for specific browser:**
  ```bash
  npm run test:chrome
  npm run test:firefox
  npm run test:webkit
  ```

- **Run tests with debug mode:**
  ```bash
  npm run test:debug
  ```

### Test Configuration

The `playwright.config.js` file contains:
- Test directory: `./tests`
- Timeout: 30 seconds per test
- Retries: 2 on CI, 0 locally
- Multiple browser projects (Chromium, Firefox, WebKit)
- Mobile and tablet device emulation
- Screenshot and video recording on failure
- HTML, JSON, and list reporters

### Writing Tests

#### Basic Test Example
```javascript
const { test, expect } = require('@playwright/test');

test('should load homepage', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveTitle(/My App/);
});
```

#### Using Page Objects
```javascript
const { test } = require('@playwright/test');
const HomePage = require('./pages/HomePage');

test('should use page object', async ({ page }) => {
  const homePage = new HomePage(page);
  await homePage.navigate();
  const title = await homePage.getTitle();
  expect(title).toContain('Welcome');
});
```

#### Using Custom Fixtures
```javascript
const test = require('./fixtures/testFixtures');

test('should use custom fixture', async ({ homePage }) => {
  await homePage.navigate();
  await homePage.isLoaded();
});
```

### API Testing

Playwright also supports API testing:
```javascript
test('GET request', async ({ request }) => {
  const response = await request.get('https://api.example.com/users');
  expect(response.status()).toBe(200);
  const data = await response.json();
  expect(data.length).toBeGreaterThan(0);
});
```

### Test Helpers

The `tests/utils/helpers.js` file contains useful utilities:
- `wait(ms)` - Wait for specified duration
- `randomString(length)` - Generate random string
- `randomEmail()` - Generate random email
- `elementExists(locator)` - Check if element exists
- `scrollTo(locator)` - Scroll to element
- `typeWithDelay(locator, text, delay)` - Type with delay
- And more...

### CI/CD

The GitHub Actions workflow (`.github/workflows/playwright.yml`) runs:
- Tests on push to main/develop branches
- Tests on pull requests
- Tests for each browser (Chromium, Firefox, WebKit)
- Uploads test artifacts

### Best Practices

1. **Use Page Object Model** - Keep selectors and actions in page classes
2. **Use fixtures** - For reusable test setup
3. **Keep tests independent** - Each test should work in isolation
4. **Use descriptive test names** - Make test names clear and specific
5. **Use assertions** - Verify expected behavior
6. **Handle failures gracefully** - Use try/catch for expected failures
7. **Clean up** - Close pages, contexts, and browsers

### Resources

- [Playwright Documentation](https://playwright.dev/docs/intro)
- [Playwright API Reference](https://playwright.dev/docs/api/intro)
- [Playwright GitHub](https://github.com/microsoft/playwright)

### Commands Reference

| Command | Description |
|---------|-------------|
| `npm test` | Run all tests headless |
| `npm run test:headed` | Run tests with visible browser |
| `npm run test:ui` | Run tests with UI mode |
| `npm run test:debug` | Run tests with debug mode |
| `npm run test:chrome` | Run tests on Chromium |
| `npm run test:firefox` | Run tests on Firefox |
| `npm run test:webkit` | Run tests on WebKit |
| `npx playwright codegen` | Generate test code interactively |
| `npx playwright show-report` | Show HTML test report |
