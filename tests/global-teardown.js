/**
 * Global teardown for Playwright tests
 * This runs once after all tests
 */
const fs = require('fs');

module.exports = async () => {
  // Example: Clean up storage state
  // const storageStatePath = 'storageState.json';
  // if (fs.existsSync(storageStatePath)) {
  //   fs.unlinkSync(storageStatePath);
  // }
  
  console.log('Global teardown completed');
};
