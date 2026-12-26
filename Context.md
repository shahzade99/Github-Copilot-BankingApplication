# Playwright Automation Context

## Objective

Generate and maintain TypeScript Playwright tests that are stable, maintainable, and aligned with the existing framework. Reuse established pages, fixtures, test data, configuration, and prompt requirements; do not create an unrelated template.

Use Node.js 20 or newer. Install pinned dependencies with `npm ci`, then install configured browsers with `npx playwright install`. Allure CLI reporting also requires Java on `PATH`.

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
- `testdata/`: Reusable, concern-based test data.
- `utils/`: Shared helpers, random generators, readers, and connections.
- `reports/html/`: Interactive HTML report.
- `allure/results/`: Latest Allure result files, replaced at the start of each test run.
- `allure/report/`: Generated Allure HTML report.
- Playwright's raw per-test artifacts: System temporary directory, configured by `outputDir`.

## Environment and Secrets

- Store URLs and credentials in `.env`.
- Load environment variables through `dotenv` in `playwright.config.ts`.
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
- Print references, date/time values, and balances when required.
- Isolate tests or document and reuse a setup state.

## UI Test Standard

- One test case per file: `tests/web/TC<ID>_web_<Name>.spect.ts`.
- Configure `testMatch: '**/*.spect.ts'`.
- Import reusable data from `testdata/index.ts`.
- Segregate data by concern:
  - `testdata/login.ts`
  - `testdata/transfer.ts`
  - `testdata/withdrawal.ts`
  - `testdata/billPayment.ts`
  - `testdata/account.ts`
  - `testdata/common.ts`
- Include realistic primary and alternative profiles.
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

- Configure screenshots, video, and trace to be retained on failure in `playwright.config.ts`; keep raw Playwright output in the system temp directory.
- Save the HTML report under `reports/html/`; keep raw test artifacts outside the repository in the system temporary directory.
- Configure the Allure reporter to write result files to `allure/results/`; clear previous run data before each test run.
- Generate and open a clean Allure report with `allure generate ./allure/results -o ./allure/report --clean && allure open ./allure/report`.
- Keep generated Allure results and reports under `allure/`, out of source control.
- Start with the smallest relevant spec.
- Run the complete affected suite in Chromium after the focused check passes.
- Fix selector, timeout, navigation, fixture, and assertion failures.
- Use relevant tags and package scripts for repeatable execution.
- Install dependencies only after a manifest change or a missing-package failure.

## Prompt Sources

- Web: `prompts/Web_test.md`
- API: `prompts/API_test.md`
- Database: `prompts/DB_test.md`
