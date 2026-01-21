import { Page, expect } from "@playwright/test";

export class CheckoutPage {
  constructor(private page: Page) {}

  private firstName = this.page.locator('[data-test="firstName"]');
  private lastName = this.page.locator('[data-test="lastName"]');
  private zip = this.page.locator('[data-test="postalCode"]');
  private continueBtn = this.page.locator('[data-test="continue"]');
  private finishBtn = this.page.locator('[data-test="finish"]');
  private completeHeader = this.page.locator(".complete-header");

  async fillInfos(fn: string, ln: string, zp: string) {
    await this.firstName.fill(fn);
    await this.lastName.fill(ln);
    await this.zip.fill(zp);
    await this.continueBtn.click();
  }

  async finish() {
    await this.finishBtn.click();
  }

  async expectConfirmation() {
    await expect(this.completeHeader).toBeVisible();
  }
}

