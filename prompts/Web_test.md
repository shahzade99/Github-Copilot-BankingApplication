# Banking Application UI Test Specification

## Purpose

Implement and maintain Playwright TypeScript UI tests for the banking application using `Context.md` and the live application as the source of truth.

Before implementation:

1. Read `Context.md`.
2. Explore the application with Playwright MCP or a Playwright script.
3. Verify navigation, locators, dialogs, loading states, and visible outcomes.
4. Reuse existing POM, fixture, JSON test-data, and shared helper patterns.
5. Install dependencies with `npm ci` and browsers with `npx playwright install` when setting up a fresh checkout. Do not add optional packages unless the requested test behavior needs them.

## Environment

Required environment variables:

- `BANKING_APP_URL`: Practice-site base URL
- `BANKING_USERNAME`: Application username
- `BANKING_PASSWORD`: Application password

Store values in `.env`; keep only variable names in `.env.example`. Never place credentials in test data or source code.

## Framework Structure

Create or reuse:

- `pages/LoginPage.ts`: Login flow
- `pages/BankingDashboardPage.ts`: Dashboard title, logout, and navigation
- `pages/TransactionPage.ts`: Transfer and withdrawal transactions
- `pages/AccountManagementPage.ts`: Balance and account details
- `pages/TransactionHistoryPage.ts`: Transaction history lookup
- `pages/BillPaymentPage.ts`: Bill payment form and confirmation
- `fixtures/PageFixture.ts`: Custom fixtures for every POM

Tests must import `test` and `expect` from `fixtures/PageFixture.ts`.

## Naming and Test Data

Create exactly one spec per test case:

- `tests/web/TC01_web_loginPage.spect.ts`
- `tests/web/TC02_web_TransferPage.spect.ts`
- `tests/web/TC03_web_TransactionHistoryPage.spect.ts`
- `tests/web/TC04_web_AccountManagementPage.spect.ts`
- `tests/web/TC05_web_WithdrawalPage.spect.ts`
- `tests/web/TC06_web_BillPaymentPage.spect.ts`

Configure `testMatch: '**/*.spect.ts'` in `playwright.config.ts`.

Use static JSON datasets for reusable test data. The specs import these files directly; do not add a TypeScript data/index module:

- `testdata/login.json`: Non-secret app selection only; credentials come directly from environment variables.
- `testdata/transfer.json`: Five transfer profiles.
- `testdata/withdrawal.json`: Five withdrawal profiles.
- `testdata/billPayment.json`: Five bill-payment profiles.

Each transaction dataset has one primary profile and four alternatives. Current specs use the primary profile; add a scenario before using alternatives. Do not create separate account data when the balance is read from the application and the expected transfer decrease comes from the transfer profile. Keep `testdata/` JSON-only; put shared executable helpers in `utils/`. Never place credentials in test data. Preserve these acceptance values:

- Transfer amount: `2000`
- Transfer account: `123456789`
- Transfer description: `Initial amount`
- Withdrawal buffer: Current balance + `2000`
- Withdrawal description: `withdrawl>current balance`
- Gas provider: `TexasGas`
- Gas account/reference: `2484758`
- Bill amount: `120`
- Payment method selection: `Checking Account` (the confirmation displays `Checking`)

Use timestamp or random suffixes only for fields that support unique generated values.

## Test Cases

### TC01 - Verify Login Page

1. Open `BANKING_APP_URL`.
2. Enter `BANKING_USERNAME` and `BANKING_PASSWORD`.
3. Select `Banking` under `App Name`.
4. Click `Login`.
5. Use `Not now` if the save-password prompt appears.
6. Wait for the banking dashboard.
7. Assert `Sample Banking Application` is visible.
8. Assert `Logout` is visible.

**Tags:** `@web`, `@smoke`, `@sanity`

### TC02 - Transfer 2000

1. Log in through the banking application.
2. Navigate to `Transfers`.
3. Open `Quick Transactions`.
4. Select `Transfer`.
5. Enter amount `2000`.
6. Enter account `123456789`.
7. Enter description `Initial amount`.
8. Submit and wait for `Transaction Confirmation`.
9. Assert transfer type, amount, account, description, current balance, and positive new balance.
10. Confirm the transaction.
11. Assert the `Transaction Successful` and `Transaction Completed Successfully!` headings are visible.
12. Read and print the displayed transaction reference and date/time.

**Tags:** `@web`, `@e2e`, `@regression`, `@sanity`

### TC03 - Verify Transfer in Transaction History

1. Complete the TC02 transfer setup and values.
2. Capture the transaction reference.
3. Navigate to `Transfers`.
4. Open `Transaction History`.
5. Assert the latest transaction contains the captured reference.
6. Assert the latest amount is `-$2000.00`.

**Tags:** `@web`, `@e2e`, `@regression`, `@sanity`

### TC04 - Verify Account Balance After Transfer

1. Log in and record the balance in `Account Management`.
2. Navigate to `Transfers` and transfer `2000`.
3. Capture and print the reference and date/time.
4. Navigate back to `Account Management`.
5. Record the new balance.
6. Assert: `new balance = previous balance - 2000`.
7. Print the previous balance, transfer amount, and new balance.

**Tags:** `@web`, `@e2e`, `@regression`, `@sanity`

### TC05 - Reject Withdrawal Above Balance

1. Log in and open `Account Management`.
2. Record the current balance.
3. Open `Quick Transactions`.
4. Select `Withdrawal`.
5. Enter amount `current balance + 2000`.
6. Enter description `withdrawl>current balance`.
7. Submit the transaction.
8. Assert `Insufficient funds for this transaction` is visible.

**Tags:** `@web`, `@negative`, `@regression`

### TC06 - Complete Gas Bill Payment

1. Log in and navigate to `Bill Payments`.
2. Select bill type `Gas`.
3. Enter provider `TexasGas`.
4. Enter account/reference `2484758`.
5. Enter amount `120`.
6. Select `Checking Account`.
7. Submit and wait for `Bill Payment Confirmation`.
8. Assert bill type, provider, account, amount, current balance, and positive new balance.
9. Confirm the payment.
10. Assert the `Bill Payment Successful` and `Bill Payment Completed Successfully!` headings are visible.
11. Read and print the displayed payment reference and date/time. The UI labels the ID `Payment Reference`.

**Tags:** `@web`, `@e2e`, `@regression`, `@sanity`

## Tagging

Use Playwright native test options:

```ts
test('case name', {
  tag: ['@web', '@smoke', '@sanity'],
}, async ({ ... }) => {
  // Test implementation
});
```

Assign multiple tags where applicable.

## Locator and Assertion Rules

- Prefer role, text, label, placeholder, and stable ID locators.
- Use CSS or XPath only when a reliable built-in alternative is unavailable.
- Navigate step by step; handle dialogs and loading states explicitly.
- Wait for the application state needed by the test instead of waiting for unrelated third-party embeds to finish loading.
- Assert application-visible outcomes only.
- Keep UI interactions in POM methods and scenario-specific validations in the spec.

## Completion Criteria

- Run the smallest relevant spec first.
- Run all six affected specs together in Chromium.
- Fix fixture, flow, locator, timeout, and assertion failures.
- Confirm that every test is discoverable and all affected tests pass.
- Keep the Playwright HTML report under `reports/html/`.
- Keep Playwright per-test artifacts in the ignored `test-results/` directory and retain screenshots, videos, and traces on failure.
- Run the web suite in Chromium with `npm run test:web -- --project=chromium`.
- Use `npm run report` for the Playwright HTML report.
