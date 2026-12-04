# AI Copilot Playwright

A Playwright automation framework scaffold organized for web, API, and database tests.

## Getting started

1. Install dependencies with `npm install`.
2. Copy `.env.example` to `.env` and set `BASE_URL` and, when needed, `API_BASE_URL`.
3. Install the browsers with `npx playwright install`.
4. Run tests with `npm test`.
5. Open the HTML report with `npm run report`.

The HTML report is generated under `reports/html`. Local environment files and generated test artifacts are ignored by Git.

## Project layout

- `api/endpoints/` and `api/schemas/`: reusable API endpoint definitions and response schemas.
- `custom-report/`: custom Playwright reporter implementations.
- `fixtures/`: shared Playwright test fixtures.
- `pages/`: page objects for web tests.
- `prompts/`: reusable automation prompts.
- `tests/web/`, `tests/api/`, and `tests/db/`: tests grouped by test layer.
- `testdata/`: reusable test input data.
- `utils/`: shared test helpers.
- `reports/`: generated reports; do not commit generated output.

The existing `tests/example.spec.ts` remains in place and continues to run with the rest of the test suite.
