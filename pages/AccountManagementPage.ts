import { Page } from '@playwright/test';

export class AccountManagementPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async open(): Promise<void> {
    await this.page.getByText('Transfers', { exact: true }).click();
    await this.page.locator('a.nav-link').filter({ hasText: 'Account Management' }).click();
  }

  async getCurrentBalance(): Promise<number> {
    await this.open();
    const balanceText = await this.page.locator('.balance-display').innerText();
    const balance = balanceText.match(/\$([\d,.]+)/)?.[1].replace(/,/g, '');
    if (!balance) {
      throw new Error('Current balance was not displayed');
    }
    return Number(balance);
  }
}
