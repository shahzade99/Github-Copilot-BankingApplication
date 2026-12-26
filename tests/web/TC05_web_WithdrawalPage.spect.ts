import { test, expect } from '../../fixtures/PageFixture';
import withdrawalData from '../../testdata/withdrawal.json';

const primaryWithdrawal = withdrawalData.primary;

test('UI05 - rejects a withdrawal greater than the current balance', {
  tag: ['@web', '@negative', '@regression'],
}, async ({
  page,
  loginPage,
  transactionPage,
  accountManagementPage,
}) => {
  await loginPage.login();
  const currentBalance = await accountManagementPage.getCurrentBalance();

  await transactionPage.submitWithdrawal(
    currentBalance + primaryWithdrawal.balanceBuffer,
    primaryWithdrawal.description,
  );
  await expect(page.getByText('Insufficient funds for this transaction', { exact: false })).toBeVisible();
});
