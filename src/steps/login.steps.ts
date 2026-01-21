import { Given, When, Then } from "@cucumber/cucumber";
import { CustomWorld } from "../support/world";
import { LoginPage } from "../pages/LoginPage";
import { InventoryPage } from "../pages/InventoryPage";

Given("I am on the login page", async function (this: CustomWorld) {
  const login = new LoginPage(this.page);
  await login.goto();
});

When(
  "I login with username {string} and password {string}",
  async function (this: CustomWorld, user: string, pass: string) {
    const login = new LoginPage(this.page);
    await login.login(user, pass);
  }
);

Then("I should see the inventory page", async function (this: CustomWorld) {
  const inventory = new InventoryPage(this.page);
  await inventory.expectOnInventory();
});

Then("I should see a login error message", async function (this: CustomWorld) {
  const login = new LoginPage(this.page);
  await login.expectErrorVisible();
});

