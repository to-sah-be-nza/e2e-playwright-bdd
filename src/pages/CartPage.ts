import { Page, expect } from "@playwright/test";

export class CartPage {
  constructor(private page: Page) {}

  private checkoutBtn = this.page.locator('[data-test="checkout"]');

  async expectProductInCart(name: string) {
    const row = this.page.locator(".cart_item").filter({
      has: this.page.locator(".inventory_item_name", { hasText: name }),
    });
    await expect(row).toBeVisible();
  }

  async checkout() {
    await this.checkoutBtn.click();
  }
}

