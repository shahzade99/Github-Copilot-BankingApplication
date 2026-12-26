# Playwright Automation Context

## Objective

Generate and maintain TypeScript Playwright tests that are stable, maintainable, and aligned with the existing framework. Reuse established pages, fixtures, test data, configuration, and prompt requirements; do not create an unrelated template.

Use Node.js 20 or newer. Install pinned dependencies with `npm ci`, then install configured browsers with `npx playwright install`.

Before implementation:

1. Read the relevant file under `prompts/`.
2. Explore the live application to verify navigation, locators, dialogs, and page state.
3. Use only selectors and values supported by the application or the prompt.
4. Preserve unrelated implementation and do not replace existing files unless clearly required.

## Repository Model

- `pages/`: Page Object Model classes, using `NamePage.ts`.
- `fixtures/PageFixture.ts`: Custom fixture exporting `test` and `expect`; expose all POM classes here.
- `tests/web/`: Browser tests, using `TC<ID>_web_<Name>.spect.ts`.
- `tests/api/`: API tests.
- `tests/db/`: Database tests.
- All Playwright test files must use the `.spect.ts` suffix because `playwright.config.ts` discovers `**/*.spect.ts`.
- `api/endpoints/`: Endpoint route classes.
- `api/schemas/`: API request and response schemas.
- `testdata/`: Static, concern-based JSON test data only.
- `utils/`: Shared executable helpers.
- `reports/html/`: Interactive Playwright HTML report.
- `test-results/`: Playwright's default per-test artifacts directory; ignored by Git.

## Environment and Secrets

- Store URLs and credentials in `.env`.
- Load environment variables through `dotenv` in `playwright.config.ts`.
- Read environment values directly from `process.env` at their point of use and report missing required values explicitly.
- Keep only variable names in `.env.example`; never commit real secrets.
- Keep `.env` and generated reports out of source control.
- Use `process.env` for environment-specific values.

## Framework Standards

- Use one POM class per independent page or functional section.
- Pass POM instances through `fixtures/PageFixture.ts`.
- Import `test` and `expect` from the custom fixture.
- Prefer role, text, label, placeholder, and stable ID locators.
- Use CSS or XPath only when reliable built-in locators are unavailable.
- Assert visible application outcomes, not implementation details.
- Keep scenario-specific confirmation and success assertions in the specs; page objects should encapsulate UI interactions.
- Print references, date/time values, and balances when required.
- Isolate tests or document and reuse a setup state.

## UI Test Standard

- One test case per file: `tests/web/TC<ID>_web_<Name>.spect.ts`.
- Configure `testMatch: '**/*.spect.ts'`.
- Keep `testdata/` JSON-only and import each dataset directly from its relevant spec; do not add an index module.
  - `testdata/login.json` stores only non-secret app selection.
  - `testdata/transfer.json`, `testdata/withdrawal.json`, and `testdata/billPayment.json` each contain five profiles: a primary profile and four alternatives.
- The current scenarios consume their primary profiles. Add scenarios before using alternatives; do not create duplicate account data when balances are read from the application and expected changes derive from transfer data.
- Put shared executable helpers in `utils/`; keep credentials in environment variables, never in JSON.
- Use timestamp or random suffixes for fields that support unique values.
- Preserve fixed values required by acceptance scenarios.
- Never place credentials or secrets in test data.
- Assign tags with native Playwright options:
  `test('name', { tag: ['@smoke', '@sanity'] }, async ({ ... }) => { ... })`.
- Recommended tags:
  - Login entry points: `@web`, `@smoke`, `@sanity`
  - Happy-path flows: `@web`, `@e2e`, `@regression`, `@sanity`
  - Negative or validation flows: `@web`, `@negative`, `@regression`

Multiple tags may apply to one test.

## API Test Standard

- Place route methods in `api/endpoints/`.
- Place request and response schemas in `api/schemas/`.
- Place specs in `tests/api/`.
- Share setup and reusable data through helpers.
- Use storage state for authentication only when safe and appropriate.
- Never commit API secrets or credentials.

## Database Test Standard

- Place specs in `tests/db/`.
- Place connection and database helpers in `utils/`.
- Never commit database passwords or connection strings.
- Connect database assertions to UI setup when the scenario requires end-to-end integrity.

## Reporting and Execution

- Configure screenshots, video, and trace to be retained on failure in `playwright.config.ts`; Playwright writes per-test output to `test-results/` by default.
- Save the HTML report under `reports/html/`; both generated output directories are ignored by Git.
- Start with the smallest relevant spec.
- Run the complete affected suite in Chromium after the focused check passes.
- Fix selector, timeout, navigation, fixture, and assertion failures.
- Use relevant tags and package scripts for repeatable execution.
- Install dependencies only after a manifest change or a missing-package failure.

## Prompt Sources

- Web: `prompts/Web_test.md`
- API: `prompts/API_test.md`
- Database: `prompts/DB_test.md`
