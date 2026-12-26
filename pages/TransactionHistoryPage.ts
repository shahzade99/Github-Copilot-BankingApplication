import { Page } from '@playwright/test';

export class TransactionHistoryPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async open(): Promise<void> {
    await this.page.getByText('Transfers', { exact: true }).click();
    await this.page.locator('a.nav-link').filter({ hasText: 'Transaction History' }).click();
  }

  async findTransaction(reference: string) {
    await this.open();
    return this.page.locator('.transaction-item').filter({ hasText: reference });
  }
}
