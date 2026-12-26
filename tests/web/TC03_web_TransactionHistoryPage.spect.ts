import { test, expect } from '../../fixtures/PageFixture';
import transferData from '../../testdata/transfer.json';

const primaryTransfer = transferData.primary;

test('UI03 - records a transfer in transaction history', {
  tag: ['@web', '@e2e', '@regression', '@sanity'],
}, async ({
  page,
  loginPage,
  transactionPage,
  transactionHistoryPage,
}) => {
  await loginPage.login();
  await transactionPage.submitTransfer(
    primaryTransfer.amount,
    primaryTransfer.account,
    primaryTransfer.description,
  );
  await transactionPage.confirm();
  await expect(page.getByRole('heading', { name: /Transaction Successful/ })).toBeVisible();
  const transactionText = await page.locator('body').innerText();
  const reference = transactionText.match(/Transaction Reference:\s*(TXN-[^\n]+)/)?.[1];
  const dateTime = transactionText.match(/Date & Time:\s*([^\n]+)/)?.[1];
  expect(reference).toBeTruthy();
  expect(dateTime).toBeTruthy();
  if (!reference || !dateTime) {
    throw new Error('Transaction reference or date/time was not displayed');
  }
  console.log(`Transaction Reference: ${reference}`);
  console.log(`Date & Time: ${dateTime}`);

  const latestTransaction = await transactionHistoryPage.findTransaction(reference);
  await expect(latestTransaction).toBeVisible();
  await expect(latestTransaction).toContainText(`-$${primaryTransfer.amount.toFixed(2)}`);
});
