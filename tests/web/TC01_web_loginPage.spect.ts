import { test, expect } from '../../fixtures/PageFixture';

test('UI01 - verifies the authenticated banking dashboard', {
  tag: ['@web', '@smoke', '@sanity'],
}, async ({ dashboardPage }) => {
  await expect(dashboardPage.applicationTitle).toBeVisible();
  await expect(dashboardPage.logoutLink).toBeVisible();
});
