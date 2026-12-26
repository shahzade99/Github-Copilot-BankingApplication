import { test, expect } from '../../fixtures/PageFixture';
import { accountAssertions, primaryTransfer } from '../../testdata';

test('UI04 - updates the account balance after a transfer', {
  tag: ['@web', '@e2e', '@regression', '@sanity'],
}, async ({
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
  const newBalance = await accountManagementPage.getCurrentBalance();

  console.log(`Previous balance: $${previousBalance.toFixed(2)}`);
  console.log(`Transaction amount: $${accountAssertions.transferDecrease.toFixed(2)}`);
  console.log(`New balance: $${newBalance.toFixed(2)}`);
  expect(newBalance).toBe(previousBalance - accountAssertions.transferDecrease);
});
