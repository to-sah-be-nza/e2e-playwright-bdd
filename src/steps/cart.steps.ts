import { Given, When, Then } from "@cucumber/cucumber";
import { CustomWorld } from "../support/world";
import { LoginPage } from "../pages/LoginPage";
import { InventoryPage } from "../pages/InventoryPage";
import { CartPage } from "../pages/CartPage";

Given("I am logged in as {string}", async function (this: CustomWorld, user: string) {
  const login = new LoginPage(this.page);
  await login.goto();
  await login.login(user, "secret_sauce");

  const inventory = new InventoryPage(this.page);
  await inventory.expectOnInventory();
});

When("I add the product {string} to the cart", async function (this: CustomWorld, name: string) {
  const inventory = new InventoryPage(this.page);
  await inventory.addProduct(name);
});

When("I open the cart", async function (this: CustomWorld) {
  const inventory = new InventoryPage(this.page);
  await inventory.openCart();
});

Then("I should see {string} in the cart", async function (this: CustomWorld, name: string) {
  const cart = new CartPage(this.page);
  await cart.expectProductInCart(name);
});

