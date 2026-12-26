import { Page, expect } from '@playwright/test';

export class BillPaymentPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async open(): Promise<void> {
    await this.page.getByText('Bill Payments', { exact: true }).click();
  }

  async submit(
    billType: 'gas',
    provider: string,
    account: string,
    amount: number,
    paymentMethod: 'checking',
  ): Promise<void> {
    await this.open();
    await this.page.locator('#billType').selectOption(billType);
    await this.page.locator('#billProvider').fill(provider);
    await this.page.locator('#billAccountNumber').fill(account);
    await this.page.locator('#billAmount').fill(String(amount));
    await this.page.locator('#paymentMethod').selectOption(paymentMethod);
    await this.page.getByRole('button', { name: 'Submit' }).click();
  }

  async confirm(): Promise<void> {
    await expect(this.page.getByText('Bill Payment Confirmation', { exact: false })).toBeVisible();
    await this.page.getByRole('button', { name: 'Confirm' }).click();
  }
}
