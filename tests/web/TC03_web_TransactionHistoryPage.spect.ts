import { test, expect } from '../../fixtures/PageFixture';
import { primaryTransfer } from '../../testdata';

test('UI03 - records a transfer in transaction history', {
  tag: ['@web', '@e2e', '@regression', '@sanity'],
}, async ({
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
  const { reference } = await transactionPage.confirm();

  const latestTransaction = await transactionHistoryPage.findTransaction(reference);
  await expect(latestTransaction).toBeVisible();
  await expect(latestTransaction).toContainText(`-$${primaryTransfer.amount.toFixed(2)}`);
});
