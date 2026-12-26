import { test, expect } from '../../fixtures/PageFixture';
import billPaymentData from '../../testdata/billPayment.json';
import { formatAmount } from '../../utils/formatAmount';

const primaryBillPayment = billPaymentData.primary;
const billType = primaryBillPayment.billType;
const paymentMethod = primaryBillPayment.paymentMethod;

if (billType !== 'gas' || paymentMethod !== 'checking') {
  throw new Error('The primary bill payment must use the supported gas and checking options');
}

test('UI06 - completes a gas bill payment', {
  tag: ['@web', '@e2e', '@regression', '@sanity'],
}, async ({ page, loginPage, billPaymentPage, accountManagementPage }) => {
  await loginPage.login();
  const currentBalance = await accountManagementPage.getCurrentBalance();
  const newBalance = currentBalance - primaryBillPayment.amount;
  expect(newBalance).toBeGreaterThan(0);

  await billPaymentPage.submit(
    billType,
    primaryBillPayment.provider,
    primaryBillPayment.account,
    primaryBillPayment.amount,
    paymentMethod,
  );

  const confirmation = page.locator('body');
  await expect(confirmation).toBeVisible();
  await expect(confirmation).toContainText('Gas');
  await expect(confirmation).toContainText(primaryBillPayment.provider);
  await expect(confirmation).toContainText(primaryBillPayment.account);
  await expect(confirmation).toContainText(formatAmount(primaryBillPayment.amount));
  await expect(confirmation).toContainText(primaryBillPayment.paymentMethodLabel);
  await expect(confirmation).toContainText(formatAmount(currentBalance));
  await expect(confirmation).toContainText(formatAmount(newBalance));

  await billPaymentPage.confirm();
  await expect(page.getByRole('heading', { name: /Bill Payment Successful/ })).toBeVisible();
  await expect(page.getByRole('heading', { name: /Bill Payment Completed Successfully!/ })).toBeVisible();
  const transactionText = await page.locator('body').innerText();
  const reference = transactionText.match(/Payment Reference:\s*(TXN-[^\n]+)/)?.[1];
  const dateTime = transactionText.match(/Date & Time:\s*([^\n]+)/)?.[1];
  expect(reference).toBeTruthy();
  expect(dateTime).toBeTruthy();
  if (!reference || !dateTime) {
    throw new Error('Transaction reference or date/time was not displayed');
  }
  console.log(`Payment Reference: ${reference}`);
  console.log(`Date & Time: ${dateTime}`);
});
