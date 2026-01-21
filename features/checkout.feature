Feature: Checkout

  Scenario: Complete checkout
    Given I am logged in as "standard_user"
    And I have "Sauce Labs Backpack" in the cart
    When I checkout with first name "Enos" last name "Test" and zip "75000"
    Then I should see the order confirmation

