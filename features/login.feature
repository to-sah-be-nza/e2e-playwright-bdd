Feature: Authentication

  Scenario: Successful login
    Given I am on the login page
    When I login with username "standard_user" and password "secret_sauce"
    Then I should see the inventory page

  Scenario: Login fails with wrong password
    Given I am on the login page
    When I login with username "standard_user" and password "wrong_password"
    Then I should see a login error message

