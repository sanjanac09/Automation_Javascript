Feature: Bahah Login

  # Scenario: Valid Login 
  #   Given I am on the login page
  #   When I enter my email
  #   And I enter my password
  #   And I click the login button
  #   Then I should see the dashboard

  # Scenario: Invalid Login 
  #   Given I am on the login page
  #   When I enter my invalid email
  #   And I enter my password
  #   And I click the login button
  #   Then I should see the error message

  # Scenario: empty email field
  #   Given I am on the login page
  #   When I leave email field empty
  #   And I enter my password
  #   And I click the login button
  #   Then I should see the error message for email

  # Scenario: empty password field
  #   Given I am on the login page
  #   When I enter my email 
  #   And I leave passworld field empty
  #   And I click the login button
  #   Then I should see the error message for password
  
  # Scenario: Both email and password empty
  #   Given I am on the login page
  #   When I leave email field empty
  #   And I leave passworld field empty
  #   And I click the login button
  #   Then I should see error messages for email and password

  Scenario:Wrong password
    Given I am on the login page
    When I enter my email
    And I enter wrong password
    And I click the login button
    Then I should see error message

