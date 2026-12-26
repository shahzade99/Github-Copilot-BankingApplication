import { test, expect } from '../../fixtures/PageFixture';
import { formatAmount, primaryTransfer } from '../../testdata';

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

  const confirmation = page.locator('.confirmation-modal');
  await expect(page.getByText('Transaction Confirmation', { exact: false })).toBeVisible();
  await expect(confirmation).toContainText('Transfer');
  await expect(confirmation).toContainText(formatAmount(primaryTransfer.amount));
  await expect(confirmation).toContainText(primaryTransfer.account);
  await expect(confirmation).toContainText(primaryTransfer.description);
  await expect(confirmation).toContainText(formatAmount(currentBalance));
  await expect(confirmation).toContainText(formatAmount(newBalance));

  await transactionPage.confirm();
  await expect(page.getByText('Transaction Completed Successfully!', { exact: false })).toBeVisible();
});
