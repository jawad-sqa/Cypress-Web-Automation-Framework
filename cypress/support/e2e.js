// cypress/support/e2e.js
//
// Loaded automatically before every spec (see cypress.config.js supportFile).
// This is the Cypress equivalent of the Playwright fixture's global hooks:
// it registers custom commands, enables tag filtering, and captures a
// status-tagged screenshot after each test.

import './commands.js';
import registerCypressGrep from '@cypress/grep';

// Enable @smoke / @regression tag filtering (driven by --env grep=...).
registerCypressGrep();

/**
 * Capture a full-page screenshot of every test, tagged with its outcome.
 * Mirrors the Playwright afterEach screenshot hook. (Cypress also auto-captures
 * on failure; this additionally captures passing runs for an evidence trail.)
 */
afterEach(function () {
  const status = this.currentTest && this.currentTest.state === 'passed' ? 'Passed' : 'Failed';
  const title = (this.currentTest && this.currentTest.fullTitle()) || 'test';
  const safeTitle = title.replace(/[<>:"/\\|?*]+/g, '_');
  cy.screenshot(`${safeTitle}_${status}_${Cypress.env('EnvName')}`, {
    capture: 'fullPage',
  });
});
