Feature: Login Functionality
@validlogin
Scenario:login with valid credentials
Given User is on login page
When user enters valid username and password 
And click on login button
Then user should be logged in 
Scenario:login with invalid crdentials
Given User is on login page
When user enters invalid username and password
And click on login button again
Then user should not be logged in
