Feature:Hairstylist

  Background: 
    Given I am logged in and on the dashboard page of bahah.

    # Scenario: Add new Hairstylist
    # When I click on the "Hairstylist/Beauticians" section
    # And I click on the "Add New user" button
    # And I enter first name 
    # And I enter last name 
    # And I enter email address 
    # And I enter contact number 
    # And I click on the "Create New User " button
    # Then I should see a sucess message as "Admin created successfully".

    Scenario: Edit the profile of Hairstylist
    When I click on the "Hairstylist" tab
    And I click on the Options icon
    And I click on the edit Option
    And I clear all required fields
    And I click on the save changes button
    Then I should see  a error messages
    