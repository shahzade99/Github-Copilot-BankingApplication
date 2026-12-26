# AI Copilot Playwright

TypeScript Playwright framework for web, API, and database automation. The current implemented suite covers six banking web scenarios.

## Requirements

- Node.js 20 or newer and npm.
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

The Playwright `setup` project signs in and saves browser storage to `GlobalLogin/auth.json` only after verifying the banking dashboard. Browser projects depend on setup and reuse that state; the custom page fixture opens `BANKING_APP_URL` with the restored session. The state is reused for 60 minutes by default and only when its app URL and username match the current configuration. Set `AUTH_STATE_TTL_MINUTES` in `.env` to change the positive TTL; when it expires, the setup project signs in again and replaces the file. The generated `GlobalLogin/` directory is ignored by Git because the storage state may contain authentication credentials.

`npm ci` installs the locked project dependencies:

- `@playwright/test`: test runner and browser automation.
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
```

`npm test` and `npm run test:master` run all discovered tests in all configured browsers. `npm run test:web -- --project=chromium` runs the web-tagged suite in Chromium. Other available commands include `test:headed`, `test:master:headed`, `test:sanity:debug`, and `test:web:interactive`.

Run `npx tsc --noEmit` to type-check the TypeScript project. Playwright discovers files matching `**/*.spect.ts`. The HTML report is written to `reports/html/`; per-test screenshots, videos, and traces are written to `test-results/` and retained on failure. Generated reports and results are ignored by Git.

## Project Structure

- `pages/`: page objects.
- `fixtures/PageFixture.ts`: custom fixtures exporting `test` and `expect`.
- `tests/web/`: one `.spect.ts` spec per web test case.
- `tests/api/`, `tests/db/`: locations for future API and database tests.
- `api/endpoints/`, `api/schemas/`: reusable API routes and schemas.
- `testdata/`: JSON-only test data; transaction datasets contain five profiles and no secrets.
- `utils/`: shared helpers, currently including amount formatting.
- `prompts/Web_test.md`: banking UI scenarios and generation requirements.
- `Context.md`: project-wide automation conventions.
- `reports/html/`: generated Playwright HTML report; do not commit.
- `test-results/`: Playwright's default per-test artifacts directory; ignored by Git.

The specs import their JSON datasets directly. The login dataset contains only the app selection; credentials are read from `process.env` by `LoginPage` after `dotenv/config` loads `.env`. Account balances are read from the application, and expected transfer balance changes use the transfer dataset, so there is no separate account dataset.

Page objects perform UI interactions. Scenario-specific confirmation and success assertions live in the specs and use the labels and headings displayed by the application.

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

Add scripts for API, database, or data-driven suites when those tests and tags are implemented.
