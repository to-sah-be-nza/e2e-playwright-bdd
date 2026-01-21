import { Given, When, Then } from "@cucumber/cucumber";
import { CustomWorld } from "../support/world";
import { InventoryPage } from "../pages/InventoryPage";
import { CartPage } from "../pages/CartPage";
import { CheckoutPage } from "../pages/CheckoutPage";

Given("I have {string} in the cart", async function (this: CustomWorld, name: string) {
  const inventory = new InventoryPage(this.page);
  await inventory.addProduct(name);
  await inventory.openCart();

  const cart = new CartPage(this.page);
  await cart.expectProductInCart(name);
});

When(
  "I checkout with first name {string} last name {string} and zip {string}",
  async function (this: CustomWorld, fn: string, ln: string, zip: string) {
    const cart = new CartPage(this.page);
    await cart.checkout();

    const checkout = new CheckoutPage(this.page);
    await checkout.fillInfos(fn, ln, zip);
    await checkout.finish();
  }
);

Then("I should see the order confirmation", async function (this: CustomWorld) {
  const checkout = new CheckoutPage(this.page);
  await checkout.expectConfirmation();
});

