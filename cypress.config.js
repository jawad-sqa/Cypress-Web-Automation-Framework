// Cypress configuration (CommonJS — Cypress loads this file in Node).
//
// The framework is environment-aware: set the `EnvName` environment variable
// (e.g. `qa`, `prod`) and the matching base URL is selected below. Credentials
// are the PUBLIC demo credentials for https://www.saucedemo.com, exposed via
// Cypress.env so the repo is runnable by anyone who clones it — no secrets.
const { defineConfig } = require('cypress');
const registerGrepPlugin = require('@cypress/grep/src/plugin');

const ENV = (process.env.EnvName || 'qa').toLowerCase();

/** Base URL of the application under test, per environment. */
const baseUrlByEnv = {
  qa: 'https://www.saucedemo.com/',
  prod: 'https://www.saucedemo.com/',
};

module.exports = defineConfig({
  // Mochawesome emits one JSON per spec; `npm run report` merges them into a
  // single HTML report (mirrors the Playwright HTML report).
  reporter: 'mochawesome',
  reporterOptions: {
    reportDir: 'cypress/reports',
    overwrite: false,
    html: false,
    json: true,
  },

  e2e: {
    baseUrl: baseUrlByEnv[ENV] || baseUrlByEnv.qa,
    specPattern: 'cypress/e2e/**/*.cy.js',
    supportFile: 'cypress/support/e2e.js',
    fixturesFolder: 'cypress/fixtures',

    defaultCommandTimeout: 10 * 1000, // mirrors Playwright expect timeout
    pageLoadTimeout: 60 * 1000,
    video: true,
    screenshotOnRunFailure: true,
    // Retry once in `cypress run` (CI) to absorb transient flakiness.
    retries: { runMode: 1, openMode: 0 },

    setupNodeEvents(on, config) {
      // Enables tag filtering (@smoke / @regression) via @cypress/grep.
      registerGrepPlugin(config);
      return config;
    },

    env: {
      EnvName: ENV,
      // Public demo credentials — override with CYPRESS_APP_USERNAME / CYPRESS_APP_PASSWORD.
      APP_USERNAME: process.env.APP_USERNAME || 'standard_user',
      APP_PASSWORD: process.env.APP_PASSWORD || 'secret_sauce',
      // grep: skip whole specs that contain no matching test and hide filtered tests.
      grepFilterSpecs: true,
      grepOmitFiltered: true,
    },
  },
});
