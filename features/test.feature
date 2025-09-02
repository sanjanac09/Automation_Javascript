Feature:Forget password

Scenario: Forgot password
Given I am on the login page of bahah
When I click on the forget password 
And I enter email in the email field
And I click on send me the link button
Then I should see Email sent successfully as message