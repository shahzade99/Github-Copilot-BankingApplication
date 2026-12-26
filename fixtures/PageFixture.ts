import { test as base } from '@playwright/test';
import { AccountManagementPage } from '../pages/AccountManagementPage';
import { BankingDashboardPage } from '../pages/BankingDashboardPage';
import { BillPaymentPage } from '../pages/BillPaymentPage';
import { LoginPage } from '../pages/LoginPage';
import { TransactionHistoryPage } from '../pages/TransactionHistoryPage';
import { TransactionPage } from '../pages/TransactionPage';

type PageFixtures = {
  loginPage: LoginPage;
  dashboardPage: BankingDashboardPage;
  transactionPage: TransactionPage;
  accountManagementPage: AccountManagementPage;
  transactionHistoryPage: TransactionHistoryPage;
  billPaymentPage: BillPaymentPage;
};

export const test = base.extend<PageFixtures>({
  page: async ({ page }, use) => {
    const url = process.env.BANKING_APP_URL;
    if (!url) {
      throw new Error('BANKING_APP_URL is not configured');
    }

    const appBaseUrl = url.endsWith('/') ? url : `${url}/`;
    const dashboardUrl = new URL('Banking-Project-Demo.html', appBaseUrl);
    await page.goto(dashboardUrl.toString(), { waitUntil: 'domcontentloaded' });
    await use(page);
  },
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  dashboardPage: async ({ page }, use) => {
    await use(new BankingDashboardPage(page));
  },
  transactionPage: async ({ page }, use) => {
    await use(new TransactionPage(page));
  },
  accountManagementPage: async ({ page }, use) => {
    await use(new AccountManagementPage(page));
  },
  transactionHistoryPage: async ({ page }, use) => {
    await use(new TransactionHistoryPage(page));
  },
  billPaymentPage: async ({ page }, use) => {
    await use(new BillPaymentPage(page));
  },
});

export { expect } from '@playwright/test';