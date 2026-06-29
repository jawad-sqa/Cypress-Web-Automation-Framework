# Cypress Web Automation Framework — POM · CI/CD (GitHub Actions & Azure DevOps)

A clean, layered end-to-end test automation framework built with **[Cypress](https://www.cypress.io/)** and **JavaScript**, following the **Page Object Model (POM)**. It ships with tagged test suites, custom commands, action/assertion dispatchers, a Mochawesome HTML report, and ready-to-run **CI/CD** for both **GitHub Actions** and **Azure DevOps**.

To make the project **runnable by anyone**, the tests target the public demo store **[saucedemo.com](https://www.saucedemo.com/)** using its public credentials — clone it and the suite runs out of the box, no secrets required.

> This is the Cypress counterpart of my Playwright POM framework: the same architecture and the same 15 scenarios (TC01–TC15), re-expressed in idiomatic Cypress.

---

## ✨ Highlights

- **Page Object Model** — selectors and page behaviour are isolated from tests.
- **Shared page objects + custom commands** — page objects are imported as ready-to-use instances; a `cy.login()` command starts tests already authenticated (the equivalent of a Playwright `logIn` fixture).
- **Action / assertion dispatchers** — a single, consistent vocabulary (`actionMethod` / `verifyActions`) for all UI interactions and checks.
- **Built-in stability** — Cypress auto-retries commands and assertions; centralised waits live in one place (`WebActions`).
- **Tagged suites** — run `@smoke` or `@regression` subsets, or everything, via [`@cypress/grep`](https://github.com/cypress-io/cypress/tree/develop/npm/grep).
- **Reporting** — Mochawesome HTML report, per-test JSON, screenshots, and video.
- **CI/CD** — GitHub Actions + Azure DevOps pipelines, including a scheduled run.

---

## 🧱 Architecture

The framework is layered like an onion. A test reads as plain English; each layer below translates it into lower-level browser commands.

```
 cypress/e2e/*.cy.js       ← WHAT to test (readable scenarios)
        │
 support/pages.js          ← shared page-object instances (DI-style)
 support/commands.js       ← cy.login() / cy.visitApp() custom commands
        │
 actions/                  ← dispatchers
   ├─ actionHelper.js      ← actionMethod(CLICK, locator, data)  → routes actions
   └─ verifyActions.js     ← verifyActions(locator, assertion)   → routes assertions
        │
 utils/webActions.js       ← the engine: real Cypress (cy) commands + waits
        │
 pom/                      ← Page Object Model
   ├─ pageObjects.js       ← LoginPage / InventoryPage / CartPage / CheckoutPage
   └─ locatorObjects.js    ← every selector, grouped by page
```

**Data flow in one line:** a test calls a page-object method → which calls the action dispatcher → which calls `WebActions` → which uses a locator from the POM to run the real Cypress command, with Mochawesome recording results.

---

## 📁 Project structure

```
.
├── cypress/
│   ├── e2e/
│   │   ├── login.cy.js          # TC01–TC04
│   │   ├── inventory.cy.js      # TC05–TC09
│   │   ├── cart.cy.js           # TC10–TC13
│   │   └── checkout.cy.js       # TC14–TC15
│   ├── actions/
│   │   ├── actionHelper.js      # action dispatcher (click, type, select, upload, ...)
│   │   └── verifyActions.js     # assertion dispatcher (displayed, contains text, count, ...)
│   ├── utils/
│   │   ├── actions.js           # ActionTypes & AssertionType enums
│   │   └── webActions.js        # low-level Cypress wrapper (the engine)
│   ├── pom/
│   │   ├── locatorObjects.js    # selectors grouped by page
│   │   └── pageObjects.js       # page object classes
│   ├── helper/
│   │   └── verifyHelper.js      # static test data (product names, sort options, ...)
│   ├── config/
│   │   └── appConfig.js         # env-aware app config + test users
│   ├── support/
│   │   ├── e2e.js               # global hooks + grep + status screenshots
│   │   ├── commands.js          # cy.login() / cy.visitApp()
│   │   └── pages.js             # shared page-object instances
│   └── fixtures/                # static files for cy.fixture / uploads
├── scripts/
│   └── clearDirectory.mjs       # clears artifacts before a run
├── .github/workflows/cypress.yml # GitHub Actions CI
├── azure-pipelines.yml           # Azure DevOps CI
└── cypress.config.js             # Cypress configuration (env-aware base URL)
```

---

## 🚀 Getting started

**Prerequisites:** Node.js 18+.

> Installing the `cypress` package alone is **not** enough — the config and support files also depend on `@cypress/grep` and `mochawesome`. Always install the full dependency set below. A committed `package-lock.json` pins every transitive version so installs are reproducible across machines and CI.

```bash
# 1. Install the exact, locked dependencies (also downloads the Cypress binary).
#    Uses package-lock.json — the reproducible install used in CI.
npm ci

#    (Use `npm install` instead if you intend to add/upgrade dependencies.)

# 2. Run the whole suite (headless)
npm test

# 3. Generate the combined HTML report
npm run report

# Or open the interactive runner
npm run cy:open
```

### Available scripts

| Command | What it does |
| --- | --- |
| `npm test` | Run the full suite (headless) |
| `npm run test:headed` | Run the full suite with a visible browser |
| `npm run smoke` | Run only `@smoke`-tagged tests |
| `npm run regression` | Run only `@regression`-tagged tests |
| `npm run cy:open` | Open the Cypress interactive runner |
| `npm run report` | Merge JSON results and build the HTML report |
| `npm run clear` | Clear screenshots / videos / reports |

> Tagging works through [`@cypress/grep`](https://github.com/cypress-io/cypress/tree/develop/npm/grep): the `@smoke` / `@regression` tags live in the test titles, and `--env grep=@smoke` filters to matching tests (whole specs with no match are skipped).

---

## 🧪 What the tests cover

15 scenarios chosen to demonstrate a **range of techniques**, not just volume:

| ID | Scenario | Technique shown |
| --- | --- | --- |
| TC01 | Valid login | Happy-path auth via custom command |
| TC02 | Invalid credentials | Negative test + error assertion |
| TC03 | Locked-out user | Data-from-config negative test |
| TC04 | Logout | Multi-step navigation |
| TC05 | Inventory shows 6 products | Count assertion |
| TC06 | Every product is listed | **Data-driven** loop over a dataset |
| TC07 | Sort Name Z→A | Dropdown + ordering assertion |
| TC08 | Sort Price low→high | Dropdown + numeric ordering |
| TC09 | Product detail page | Navigation + text assertion |
| TC10 | Add one item | Cart badge state |
| TC11 | Add multiple items | **Data-driven** add + count |
| TC12 | Remove item | State transition |
| TC13 | Cart persistence | Cross-page state |
| TC14 | Full checkout | Multi-page form flow |
| TC15 | Checkout missing field | Negative form validation |

---

## ⚙️ Configuration

`cypress.config.js` is **environment-aware**. Set `EnvName` (`qa` / `prod`) to switch the base URL; credentials are exposed via `Cypress.env` and can be overridden with `CYPRESS_APP_USERNAME` / `CYPRESS_APP_PASSWORD`. `cypress/config/appConfig.js` reads these at runtime so there is one source of truth for both the runner and the test code.

In `cypress run` (CI) the suite retries failed tests once to absorb transient flakiness, records video, and captures screenshots; per-test JSON is merged into a single Mochawesome HTML report.

---

## 🔄 CI/CD

- **GitHub Actions** (`.github/workflows/cypress.yml`) — runs on push / PR to `main`/`develop`, supports manual `workflow_dispatch` with a suite selector, and uploads the HTML report (and screenshots on failure) as artifacts.
- **Azure DevOps** (`azure-pipelines.yml`) — parameterised (environment + suite), runs on a schedule (Mon & Thu), and publishes the HTML report + screenshots.

---

## 🛠️ Extending the framework

1. **New page?** Add its selectors to `cypress/pom/locatorObjects.js` and a class to `cypress/pom/pageObjects.js`.
2. **New page object?** Export an instance from `cypress/support/pages.js`.
3. **New action / assertion?** Add an enum value in `cypress/utils/actions.js` and a case in the relevant dispatcher.
4. **New test?** Create a `*.cy.js` under `cypress/e2e/`, import the page objects you need, and tag it `@smoke` / `@regression`.

---

## 🔁 How this maps from the Playwright version

| Playwright | Cypress (here) |
| --- | --- |
| `test.extend` fixtures (`Basic/baseTest.js`) | `support/pages.js` instances + `beforeEach` |
| `logIn` fixture | `cy.login()` custom command |
| `page.locator(...).click()` etc. (`WebActions`) | `cy.get(...).click()` etc. (`webActions.js`) |
| `await pageObject.method()` | chainables consumed with `.then()` / `.should()` |
| XPath text lookups | `cy.contains(selector, text)` |
| Custom reporter + JUnit + HTML | Mochawesome JSON → merged HTML |
| `@smoke` / `@regression` via `--grep` | `@smoke` / `@regression` via `@cypress/grep` |
| `playwright.config.js` | `cypress.config.js` |
```
