Feature:Customer

  Background: 
    Given I am already logged in and on the dashboard page


  Scenario: Add new customer 
   When I click on the "Customer" section
   And I click on the "Add New" button
   And I enter the customer's first name
   And I enter the customer's last name
   And I enter the customer's email address
   And I enter the customer's contact number
   And I upload profile picture 
   And I click "create new user" button 
   Then I should see the success message and new user added to the customer list
  
  Scenario: Add new customer with uploading profile picture 
   When I click on the "Customer" section
   And I click on the "Add New" button
   And I enter the customer's first name
   And I enter the customer's last name
   And I enter the customer's email address
   And I enter the customer's contact number
   And I click "create new user" button
   Then I should see error message "Profile picture is a required field"