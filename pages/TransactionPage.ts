import { Page, expect } from '@playwright/test';
import { extractTransactionDetails } from '../utils/transactionDetails';

export class TransactionPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async openQuickTransactions(): Promise<void> {
    await this.page.getByText('Transfers', { exact: true }).click();
    await this.page.locator('a.nav-link').filter({ hasText: 'Quick Transactions' }).click();
  }

  async submitTransfer(amount: number, account: string, description: string): Promise<void> {
    await this.openQuickTransactions();
    await this.page.locator('#transactionType').selectOption('transfer');
    await this.page.locator('#transactionAmount').fill(String(amount));
    await this.page.locator('#transferAccount').fill(account);
    await this.page.locator('#transactionDescription').fill(description);
    await this.page.getByRole('button', { name: 'Submit' }).click();
  }

  async submitWithdrawal(amount: number, description: string): Promise<void> {
    await this.openQuickTransactions();
    await this.page.locator('#transactionType').selectOption('withdrawal');
    await this.page.locator('#transactionAmount').fill(String(amount));
    await this.page.locator('#transactionDescription').fill(description);
    await this.page.getByRole('button', { name: 'Submit' }).click();
  }

  async confirm(): Promise<{ reference: string; dateTime: string }> {
    await expect(this.page.getByText('Transaction Confirmation', { exact: false })).toBeVisible();
    await this.page.getByRole('button', { name: 'Confirm' }).click();
    await expect(this.page.getByText('Transaction Successful', { exact: false })).toBeVisible();

    const details = extractTransactionDetails(await this.page.locator('body').innerText());
    console.log(`Transaction Reference: ${details.reference}`);
    console.log(`Date & Time: ${details.dateTime}`);
    return details;
  }
}
