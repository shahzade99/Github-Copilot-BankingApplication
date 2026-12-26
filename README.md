# AI Copilot Playwright

TypeScript Playwright framework for web, API, and database automation. The current implemented suite covers six banking web scenarios.

## Requirements

- Node.js 20 or newer and npm.
- Java available on `PATH` for the Allure 2 command-line tool.
- VS Code and GitHub Copilot are optional authoring tools, not runtime requirements.
- A Playwright MCP server is optional; use it or a Playwright script to explore web applications.

## Setup

Run these commands from the repository root:

```powershell
npm ci
npx playwright install
Copy-Item .env.example .env
```

Edit `.env` and set `BANKING_APP_URL`, `BANKING_USERNAME`, and `BANKING_PASSWORD`. Keep credentials in `.env`, never in test data or source code. `API_BASE_URL` is reserved for API tests. Do not commit `.env`; `.env.example` contains safe sample/default values.

`npm ci` installs the locked project dependencies:

- `@playwright/test`: test runner and browser automation.
- `allure-playwright`: writes Allure result data.
- `allure-commandline`: generates and opens Allure reports; requires Java.
- `dotenv`: loads `.env` from the Playwright configuration.
- `@types/node`: Node.js TypeScript types.

No separate Faker, database, accessibility, CSV, or Excel package is currently required. Add such dependencies only when implementing a feature that needs them.

## Run Tests and View Reports

```powershell
npm run test:web -- --project=chromium
npm run test:sanity
npm run test:regression
npm run test:e2e
npm run report
npm run allure:report
```

`npm test` and `npm run test:master` run all discovered tests in all configured browsers. `npm run test:web -- --project=chromium` runs the web-tagged suite in Chromium. Other available commands include `test:headed`, `test:master:headed`, `test:sanity:debug`, and `test:web:interactive`.

The Playwright HTML report is written to `reports/html/`. Allure's latest raw results are written to `allure/results/`; the Playwright global setup clears this folder before each test run. `npm run allure:report` generates a clean report in `allure/report/` and opens it. Raw Playwright per-test artifacts are written to the system temporary directory configured in `playwright.config.ts`. Generated reports and results are ignored by Git.

## Project Structure

- `pages/`: page objects.
- `fixtures/PageFixture.ts`: custom fixtures exporting `test` and `expect`.
- `tests/web/`: one `.spect.ts` spec per web test case.
- `tests/api/`, `tests/db/`: locations for future API and database tests.
- `api/endpoints/`, `api/schemas/`: reusable API routes and schemas.
- `testdata/`: concern-based data profiles; no secrets.
- `utils/`: shared helpers, including Allure result cleanup.
- `prompts/Web_test.md`: banking UI scenarios and generation requirements.
- `Context.md`: project-wide automation conventions.
- `reports/html/`, `allure/results/`, `allure/report/`: generated output; do not commit.

## Test Scripts

Scripts are alphabetized in `package.json`. Updated by Mohammed.

- `npm run test:web`: tests tagged `@web`.
- `npm run test:master`: all discovered tests.
- `npm run test:sanity`: tests tagged `@sanity`.
- `npm run test:regression`: tests tagged `@regression`.
- `npm run test:e2e`: tests tagged `@e2e`.
- `npm run test:headed` / `npm run test:master:headed`: run headed.
- `npm run test:sanity:debug`: run sanity tests in Playwright debug mode.
- `npm run test:web:interactive`: open the Playwright UI runner.
- `npm run report`: open the Playwright HTML report.
- `npm run allure:report`: generate and open the Allure report.

Add scripts for API, database, or data-driven suites when those tests and tags are implemented.
