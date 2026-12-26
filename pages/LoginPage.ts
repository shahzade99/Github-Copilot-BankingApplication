import { Locator, Page } from '@playwright/test';
import { bankingTestConfig, getBankingCredentials } from '../testdata';

export class LoginPage {
  readonly page: Page;
  readonly username: Locator;
  readonly password: Locator;
  readonly appName: Locator;
  readonly loginButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.username = page.locator('#username');
    this.password = page.locator('#password');
    this.appName = page.locator('#appName');
    this.loginButton = page.getByRole('button', { name: 'Login' });
  }

  async open(): Promise<void> {
    const url = process.env.BANKING_APP_URL;
    if (!url) {
      throw new Error('BANKING_APP_URL is not configured');
    }
    await this.page.goto(url);
  }

  async login(): Promise<void> {
    const { username, password } = getBankingCredentials();

    await this.open();
    await this.username.fill(username);
    await this.password.fill(password);
    await this.appName.selectOption(bankingTestConfig.appName);
    await this.loginButton.click();
    await this.page.waitForURL(/Banking-Project-Demo\.html/);
  }

  async logout(): Promise<void> {
    await this.page.locator('#logoutLink').click();
  }
}
