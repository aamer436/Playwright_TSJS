// @ts-check
const {devices} = require('@playwright/test');
const { trace } = require('node:console');

const config=({
  testDir: './tests',
  testMatch:'**/*.spec.js',
  timeout: 80_000, // time for element or page load, default is 30 sec 
  // -- basically time for test method..it method does not complete in this timeframe.. the test will fail
  expect:{
     timeout: 10_000, // default is 5 sec
  },
  reporter:'html',
  use: {
    browserName: 'chromium', //chromium, firefox, webkit
    headless: false,
    actionTimeout:10*1000,
    navigationTimeout:30*1000,
    screenshot:'on',
    trace:'retain-on-failure' //by default off , On will generate trace for each test under the folder test-results.
              //incase we want trace only failed tests, then use the value 'retain-on-failure'
  }
});
module.exports= config

