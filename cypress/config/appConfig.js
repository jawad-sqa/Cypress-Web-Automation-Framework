/**
 * Central application configuration.
 *
 * Values are sourced at runtime from Cypress's own config/env (set in
 * `cypress.config.js`), so a single source of truth drives both the runner and
 * the test code. Set `EnvName` (qa/prod) to switch the base URL; credentials
 * can be overridden with CYPRESS_APP_USERNAME / CYPRESS_APP_PASSWORD.
 */
export const AppConfig = {
  get EnvName() {
    return Cypress.env('EnvName') || 'qa';
  },

  /** Base URL of the application under test (resolved by cypress.config.js). */
  get BaseURL() {
    return Cypress.config('baseUrl');
  },

  /** Default login user. */
  get UserName() {
    return Cypress.env('APP_USERNAME') || 'standard_user';
  },

  /** Default login password. */
  get Password() {
    return Cypress.env('APP_PASSWORD') || 'secret_sauce';
  },
};

/**
 * Named test users available on the demo site. Useful for negative/behavioural
 * tests (locked-out user, problem user, etc.).
 */
export const TestUsers = {
  standard: { username: 'standard_user', password: 'secret_sauce' },
  lockedOut: { username: 'locked_out_user', password: 'secret_sauce' },
  problem: { username: 'problem_user', password: 'secret_sauce' },
  invalid: { username: 'no_such_user', password: 'wrong_password' },
};
