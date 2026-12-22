import { expect, Page } from '@playwright/test';

export class LoginPage {
  constructor(private readonly page: Page) {}

  async open(): Promise<void> {
    await this.page.goto('/');
    await expect(this.page.locator('#login-button')).toBeVisible();
  }

  /**
   * Read the current credentials displayed by SauceDemo rather than
   * hardcoding a password that may change.
   */
  async getStandardUserCredentials(): Promise<{ username: string; password: string }> {
    const credentialsText = await this.page.locator('.login_credentials').innerText();
    const passwordText = await this.page.locator('.login_password').innerText();

    const username = credentialsText
      .split(/\r?\n/)
      .map((line) => line.trim())
      .find((line) => line === 'standard_user');

    const password = passwordText
      .replace(/^password\s*for\s*all\s*users\s*:\s*/i, '')
      .trim()
      .split(/\s+/)[0];

    if (!username || !password) {
      throw new Error('Could not extract standard_user credentials from the visible login-page hints.');
    }

    return { username, password };
  }

  async login(username: string, password: string): Promise<void> {
    await this.page.locator('[data-test="username"]').fill(username);
    await this.page.locator('[data-test="password"]').fill(password);
    await this.page.locator('#login-button').click();
  }

  async loginAsStandardUser(): Promise<void> {
    const credentials = await this.getStandardUserCredentials();
    await this.login(credentials.username, credentials.password);
  }

  async expectLoginError(): Promise<void> {
    await expect(this.page.locator('[data-test="error"]')).toBeVisible();
  }
}
