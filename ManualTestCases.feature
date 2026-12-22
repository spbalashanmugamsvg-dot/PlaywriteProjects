Feature: SauceDemo purchase journey

  As a standard SauceDemo user
  I want to purchase products through the application
  So that I can verify the end-to-end shopping journey

  Background:
    Given the SauceDemo login page is open

  @positive @smoke @purchase
  Scenario: Standard user purchases a product successfully
    When I log in with valid standard-user credentials
    Then I should be redirected to the inventory page
    When I add "Sauce Labs Backpack" to the cart
    And I open the shopping cart
    Then the cart should contain "Sauce Labs Backpack"
    When I proceed to checkout
    And I enter valid first name "Bala", last name "Shanmugam", and postal code "600001"
    And I continue to the order overview
    Then the order overview should display the selected product
    When I finish the order
    Then I should see the order confirmation message "Thank you for your order!"
    And the shopping cart should be empty

  @negative @login
  Scenario: Login is rejected when the password is incorrect
    When I enter the valid username "standard_user"
    And I enter an incorrect password
    And I submit the login form
    Then I should remain on the login page
    And I should see an authentication error message
    And I should not be able to access the inventory page

  @negative @checkout
  Scenario: Checkout cannot continue when mandatory information is missing
    Given I am logged in as the standard user
    And I have added "Sauce Labs Backpack" to the cart
    And I have opened the checkout information page
    When I leave the first name field empty
    And I enter last name "Shanmugam" and postal code "600001"
    And I continue checkout
    Then checkout should not proceed to the order overview
    And I should see a validation message indicating that the first name is required

  @edge @cart
  Scenario: Removing the only item leaves the cart empty
    Given I am logged in as the standard user
    And I have added "Sauce Labs Bike Light" to the cart
    And I open the shopping cart
    When I remove "Sauce Labs Bike Light"
    Then the cart should contain no products
    And the cart badge should not display an item count
    When I navigate back to the inventory page
    Then the product should still be available to add again
