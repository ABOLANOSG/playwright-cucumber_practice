# Practice — Playwright + Cucumber Test Automation Framework

A TypeScript-based end-to-end test automation framework built on **Playwright** with a
**Page Object Model** design and a reusable **web element** abstraction layer. Tests can be
run either through Playwright's native test runner or through **Cucumber** (BDD `.feature`
files written in Gherkin). Reporting is handled via **Allure** and Cucumber's HTML/JSON
reporters.

The framework targets the Wall Street Prep web application (a financial modeling / investment
banking training site) and is intended as a practice playground for UI automation patterns.

---

## Tech Stack

| Area              | Tool / Library                          |
|-------------------|-----------------------------------------|
| Language          | TypeScript (ES2022, Node16 modules)     |
| Browser automation| [Playwright](https://playwright.dev) `@playwright/test` |
| BDD runner        | [Cucumber](https://github.com/cucumber/cucumber-js) `@cucumber/cucumber` |
| Reporting         | Allure (`allure-playwright`, `allure-cucumberjs`), Cucumber HTML/JSON |
| Test data         | [`@faker-js/faker`](https://fakerjs.dev) |
| 2FA / OTP         | [`otpauth`](https://github.com/hectorm/otpauth) (TOTP code generation) |
| Config / secrets  | `dotenv`                                 |
| Linting           | ESLint + `typescript-eslint`            |
| TS execution      | `ts-node`                               |

---

## Project Structure

```
practice1/
├── framework/                  # Reusable automation framework (no test logic here)
│   ├── pages/                  # Page Object Model classes
│   │   ├── BasePage.ts         # Shared page actions: navigation, title, window handling
│   │   ├── MainPage.ts         # WSP marketing/home page (login link, cookie banner)
│   │   └── loginPages/
│   │       └── LoginPage.ts    # Member login page (username/password/2FA)
│   ├── webElements/            # Typed wrappers around Playwright Locators
│   │   ├── BaseElement.ts      # Base: actions, helpers, and assertions for any element
│   │   ├── Button.ts
│   │   ├── Checkbox.ts
│   │   ├── Iframe.ts
│   │   ├── Label.ts
│   │   ├── List.ts
│   │   ├── Select.ts
│   │   └── Textbox.ts
│   ├── support/
│   │   └── world.ts            # Cucumber CustomWorld (browser/context/page + page objects)
│   └── utils/
│       └── utils.ts            # Helpers: link checking, TOTP codes, date parsing, etc.
│
├── tests/                      # Test layer
│   ├── features/               # Gherkin .feature files
│   │   ├── home.feature
│   │   └── login.feature
│   ├── steps/                  # Cucumber step definitions
│   │   └── home.steps.ts
│   └── hooks/                  # Cucumber Before/After hooks (browser lifecycle)
│       └── hooks.ts
│
├── reports/                    # Generated Cucumber HTML/JSON reports (gitignored)
├── cucumber.js                 # Cucumber runner configuration
├── playwright.config.ts        # Playwright runner configuration
├── tsconfig.json               # TypeScript compiler options
├── eslint.config.mjs           # ESLint flat config
├── practice.js                 # Scratch file for JS/TS language practice (not part of tests)
└── .env                        # Secrets: BASE_URL, EMAIL, PASSWORD (gitignored)
```

---

## Architecture Overview

The framework follows a layered design so that test logic stays readable and locators/actions
stay reusable:

1. **Web Elements** (`framework/webElements/`)
   `BaseElement` wraps a Playwright `Locator` and exposes a consistent API grouped into
   **actions** (`clickElement`, `hoverOver`, `uploadFile`, …), **helpers**
   (`getTextContent`, `getAttribute`, `waitFor`), and **assertions** (`expectElementToBeVisible`,
   `expectElementToContainText`, …). Assertions include descriptive messages built from the
   element's `name` and `type`. Specialized elements (`Button`, `Textbox`, `Checkbox`, `Select`,
   `List`, `Label`, `Iframe`) extend `BaseElement` with element-specific behavior — e.g.
   `Textbox.fill()`.

2. **Pages** (`framework/pages/`)
   Page Objects extend `BasePage` (shared navigation, title verification, multi-window handling)
   and compose web elements as private fields. Each page exposes business-level methods
   (e.g. `MainPage.clickLogin()`, `LoginPage.login()`) rather than raw locators.

3. **World & Hooks** (Cucumber)
   `CustomWorld` (`framework/support/world.ts`) holds the Playwright `browser`, `context`,
   `page`, and instantiated page objects. The `Before`/`After` hooks (`tests/hooks/hooks.ts`)
   launch/close Chromium and wire up the page objects for each scenario.

4. **Tests / Features**
   Gherkin `.feature` files describe behavior; step definitions in `tests/steps/` map Gherkin
   steps to page-object calls.

---

## Prerequisites

- **Node.js** (v18+ recommended; `@types/node` v25 is used)
- **npm**
- Playwright browser binaries (installed via `npx playwright install`)

---

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Install Playwright browsers:
   ```bash
   npx playwright install
   ```

3. Create a `.env` file in the project root (it is gitignored). Required variables:
   ```dotenv
   BASE_URL=https://...        # Base URL of the application under test
   EMAIL=your-login-email
   PASSWORD=your-login-password
   # Optional, used by getAuthenticationCode() for 2FA:
   ONE_TIME_CODE_2FA=your-totp-secret
   ```

---

## Running Tests

### Playwright runner

| Command                   | Description                                                  |
|---------------------------|--------------------------------------------------------------|
| `npm test`                | Run all tests headless on Chromium (cleans Allure results first) |
| `npm run test:headed`     | Run with a visible browser on Chromium                        |
| `npm run test:smoke`      | Run only tests tagged `@smoke`                                |
| `npm run test:dev`        | Run tests tagged `@test`, headed (for local development)      |

### Cucumber runner

| Command                       | Description                               |
|-------------------------------|-------------------------------------------|
| `npm run test:cucumber`       | Run all Cucumber feature files            |
| `npm run test:cucumber:smoke` | Run Cucumber scenarios tagged `@smoke`    |

### Reporting & utilities

| Command            | Description                                         |
|--------------------|-----------------------------------------------------|
| `npm run allure`   | Serve the Allure report from `./allure-results`     |
| `npm run cleanup`  | Delete the `./allure-results` directory             |
| `npm run lint`     | Run ESLint with `--fix`                             |
| `npm run lint:ci`  | Run ESLint in check-only mode (CI)                  |
| `npm run code`     | Execute `practice.js` (language scratch file)       |

---

## Configuration Notes

- **Playwright** (`playwright.config.ts`): `testDir` is `./tests`, runs fully parallel
  (3 workers locally, 1 in CI), uses `id` as the test-id attribute, and captures traces
  (on first retry), screenshots (on failure), and video (on failure). Two projects are defined:
  `chromium` and `firefox`. `baseURL` comes from `.env`.

- **Cucumber** (`cucumber.js`): loads `ts-node/register`, requires the World plus step/hook
  globs, reads features from `tests/features/**/*.feature`, and outputs `progress`, HTML, JSON,
  and Allure reports.

---

## Known Issues / Gotchas

- ⚠️ **Cucumber require paths are stale.** `cucumber.js` requires
  `framework/steps/**/*.ts` and `framework/hooks/**/*.ts`, but the actual step definitions and
  hooks live under `tests/steps/` and `tests/hooks/`. Until the `require` globs in `cucumber.js`
  are updated (or the files are moved), Cucumber runs will not pick up the steps/hooks. Update
  the `require` array to point at `tests/steps/**/*.ts` and `tests/hooks/**/*.ts`.

- `practice.js` is a personal scratch file for practicing JavaScript/TypeScript concepts and is
  not part of the test suite.

---

## Conventions for Contributors

- **New page** → create a class under `framework/pages/` extending `BasePage`; compose web
  elements as private fields; expose business-level methods only.
- **New element type** → extend `BaseElement` under `framework/webElements/` and pass a
  descriptive `name`/`type` for readable assertion messages.
- **New feature** → add a `.feature` file under `tests/features/`, then implement step
  definitions under `tests/steps/`.
- Run `npm run lint` before committing.
