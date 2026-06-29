/**
 * Custom Cypress commands.
 *
 * `cy.login()` is the equivalent of the Playwright `logIn` fixture: it lands on
 * the app and authenticates with the configured default credentials, leaving
 * the test on a logged-in inventory page. Call it in a `beforeEach` to start a
 * test already authenticated.
 */
import { AppConfig } from '../config/appConfig.js';
import { loginPage } from './pages.js';

/** Navigate to the application's base URL. */
Cypress.Commands.add('visitApp', () => {
  cy.visit('/');
});

/** Log in (defaults to the configured user) and land on the inventory page. */
Cypress.Commands.add('login', (username = AppConfig.UserName, password = AppConfig.Password) => {
  cy.visitApp();
  loginPage.login(username, password);
});
