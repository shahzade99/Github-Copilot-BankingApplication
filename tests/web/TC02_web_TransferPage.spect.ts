import { test, expect } from '../../fixtures/PageFixture';
import transferData from '../../testdata/transfer.json';
import { formatAmount } from '../../utils/formatAmount';

const primaryTransfer = transferData.primary;

test('UI02 - transfers $2,000 and completes successfully', {
  tag: ['@web', '@e2e', '@regression', '@sanity'],
}, async ({ page, loginPage, transactionPage, accountManagementPage }) => {
  await loginPage.login();
  const currentBalance = await accountManagementPage.getCurrentBalance();
  const newBalance = currentBalance - primaryTransfer.amount;
  expect(newBalance).toBeGreaterThan(0);

  await transactionPage.submitTransfer(
    primaryTransfer.amount,
    primaryTransfer.account,
    primaryTransfer.description,
  );

  const confirmation = page.locator('body');
  await expect(page.getByText('Transaction Confirmation', { exact: false })).toBeVisible();
  await expect(confirmation).toContainText('Transfer');
  await expect(confirmation).toContainText(formatAmount(primaryTransfer.amount));
  await expect(confirmation).toContainText(primaryTransfer.account);
  await expect(confirmation).toContainText(primaryTransfer.description);
  await expect(confirmation).toContainText(formatAmount(currentBalance));
  await expect(confirmation).toContainText(formatAmount(newBalance));

  await transactionPage.confirm();
  await expect(page.getByRole('heading', { name: /Transaction Successful/ })).toBeVisible();
  await expect(page.getByRole('heading', { name: /Transaction Completed Successfully!/ })).toBeVisible();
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
});
