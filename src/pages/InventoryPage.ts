import { Page, expect } from "@playwright/test";

export class InventoryPage {
  constructor(private page: Page) {}

  private title = this.page.locator(".title");
  private cartLink = this.page.locator(".shopping_cart_link");

  private itemByName(name: string) {
    return this.page.locator(".inventory_item").filter({
      has: this.page.locator(".inventory_item_name", { hasText: name }),
    });
  }

  async expectOnInventory() {
    await expect(this.title).toHaveText("Products");
  }

  async addProduct(name: string) {
    await this.itemByName(name).locator("button", { hasText: "Add to cart" }).click();
  }

  async openCart() {
    await this.cartLink.click();
  }
}

