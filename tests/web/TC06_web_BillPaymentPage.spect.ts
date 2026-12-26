import { test, expect } from '../../fixtures/PageFixture';
import { formatAmount, primaryBillPayment } from '../../testdata';

test('UI06 - completes a gas bill payment', {
  tag: ['@web', '@e2e', '@regression', '@sanity'],
}, async ({ page, loginPage, billPaymentPage, accountManagementPage }) => {
  await loginPage.login();
  const currentBalance = await accountManagementPage.getCurrentBalance();
  const newBalance = currentBalance - primaryBillPayment.amount;
  expect(newBalance).toBeGreaterThan(0);

  await billPaymentPage.submit(
    primaryBillPayment.billType,
    primaryBillPayment.provider,
    primaryBillPayment.account,
    primaryBillPayment.amount,
    primaryBillPayment.paymentMethod,
  );

  const confirmation = page.locator('.confirmation-modal');
  await expect(confirmation).toBeVisible();
  await expect(confirmation).toContainText('Gas');
  await expect(confirmation).toContainText(primaryBillPayment.provider);
  await expect(confirmation).toContainText(primaryBillPayment.account);
  await expect(confirmation).toContainText(formatAmount(primaryBillPayment.amount));
  await expect(confirmation).toContainText(primaryBillPayment.paymentMethodLabel);
  await expect(confirmation).toContainText(formatAmount(currentBalance));
  await expect(confirmation).toContainText(formatAmount(newBalance));

  const { reference, dateTime } = await billPaymentPage.confirm();
  expect(reference).toBeTruthy();
  expect(dateTime).toBeTruthy();
  await expect(page.getByText('Transaction Successful', { exact: false })).toBeVisible();
  await expect(page.getByText('Bill Payment Completed Successfully!', { exact: false })).toBeVisible();
});
