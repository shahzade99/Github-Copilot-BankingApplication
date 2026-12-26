import { test, expect } from '../../fixtures/PageFixture';
import transferData from '../../testdata/transfer.json';

const primaryTransfer = transferData.primary;

test('UI04 - updates the account balance after a transfer', {
  tag: ['@web', '@e2e', '@regression', '@sanity'],
}, async ({
  page,
  loginPage,
  transactionPage,
  accountManagementPage,
}) => {
  await loginPage.login();
  const previousBalance = await accountManagementPage.getCurrentBalance();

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
  const newBalance = await accountManagementPage.getCurrentBalance();

  console.log(`Previous balance: $${previousBalance.toFixed(2)}`);
  console.log(`Transaction amount: $${primaryTransfer.amount.toFixed(2)}`);
  console.log(`New balance: $${newBalance.toFixed(2)}`);
  expect(newBalance).toBe(previousBalance - primaryTransfer.amount);
});
