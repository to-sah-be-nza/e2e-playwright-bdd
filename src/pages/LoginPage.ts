import { Page, expect } from "@playwright/test";

export class LoginPage {
  constructor(private page: Page) {}

  private username = this.page.locator('[data-test="username"]');
  private password = this.page.locator('[data-test="password"]');
  private loginBtn = this.page.locator('[data-test="login-button"]');
  private error = this.page.locator('[data-test="error"]');

  async goto() {
    await this.page.goto("https://www.saucedemo.com/");
  }

  async login(user: string, pass: string) {
    await this.username.fill(user);
    await this.password.fill(pass);
    await this.loginBtn.click();
  }

  async expectErrorVisible() {
    await expect(this.error).toBeVisible();
  }
}

