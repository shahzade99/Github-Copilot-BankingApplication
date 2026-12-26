import { test, expect } from '../../fixtures/PageFixture';

test('UI01 - verifies the login page and banking dashboard', {
  tag: ['@web', '@smoke', '@sanity'],
}, async ({ loginPage, dashboardPage }) => {
  await loginPage.login();

  await expect(dashboardPage.applicationTitle).toBeVisible();
  await expect(dashboardPage.logoutLink).toBeVisible();
});
