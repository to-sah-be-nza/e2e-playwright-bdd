Feature: Cart

  Scenario: Add a product to the cart
    Given I am logged in as "standard_user"
    When I add the product "Sauce Labs Backpack" to the cart
    And I open the cart
    Then I should see "Sauce Labs Backpack" in the cart

