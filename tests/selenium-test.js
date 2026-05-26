const { Builder, By, Key, until } = require('selenium-webdriver');
const chrome = require('selenium-webdriver/chrome');
const firefox = require('selenium-webdriver/firefox');

const browserName = process.argv.find(arg => arg.startsWith('--browser='))?.split('=')[1] || 'chrome';

async function runTests() {
  let driver;
  
  try {
    if (browserName === 'chrome') {
      const options = new chrome.Options();
      options.addArguments('--headless=new');
      driver = await new Builder()
        .forBrowser('chrome')
        .setChromeOptions(options)
        .build();
    } else if (browserName === 'firefox') {
      const options = new firefox.Options();
      options.addArguments('--headless');
      driver = await new Builder()
        .forBrowser('firefox')
        .setFirefoxOptions(options)
        .build();
    } else {
      driver = await new Builder()
        .forBrowser('chrome')
        .build();
    }

    console.log(`Running tests on ${browserName}...`);

    // Test 1: Basic navigation
    await driver.get('https://example.com');
    const title = await driver.getTitle();
    console.log(`Test 1 - Title: ${title}`);
    if (title.includes('Example Domain')) {
      console.log('✓ Test 1 passed');
    } else {
      console.log('✗ Test 1 failed');
    }

    // Test 2: Find element
    const link = await driver.findElement(By.linkText('More information...'));
    const linkText = await link.getText();
    console.log(`Test 2 - Link text: ${linkText}`);
    if (linkText === 'More information...') {
      console.log('✓ Test 2 passed');
    } else {
      console.log('✗ Test 2 failed');
    }

    // Test 3: Form interaction (using Google as example)
    await driver.get('https://www.google.com');
    const searchBox = await driver.findElement(By.name('q'));
    await searchBox.sendKeys('selenium testing', Key.RETURN);
    await driver.wait(until.titleContains('selenium'), 5000);
    const searchTitle = await driver.getTitle();
    console.log(`Test 3 - Search title: ${searchTitle}`);
    if (searchTitle.includes('selenium')) {
      console.log('✓ Test 3 passed');
    } else {
      console.log('✗ Test 3 failed');
    }

    console.log('All tests completed!');
  } catch (error) {
    console.error('Error:', error);
  } finally {
    if (driver) {
      await driver.quit();
    }
  }
}

runTests();
