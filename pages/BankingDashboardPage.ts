import { Locator, Page } from '@playwright/test';

export class BankingDashboardPage {
  readonly page: Page;
  readonly applicationTitle: Locator;
  readonly logoutLink: Locator;
  readonly transfersTab: Locator;
  readonly billPaymentsTab: Locator;

  constructor(page: Page) {
    this.page = page;
    this.applicationTitle = page.getByText('Sample Banking Application', { exact: false });
    this.logoutLink = page.locator('#logoutLink');
    this.transfersTab = page.getByText('Transfers', { exact: true });
    this.billPaymentsTab = page.getByText('Bill Payments', { exact: true });
  }

  async openTransfers(): Promise<void> {
    await this.transfersTab.click();
  }

  async openBillPayments(): Promise<void> {
    await this.billPaymentsTab.click();
  }
}
