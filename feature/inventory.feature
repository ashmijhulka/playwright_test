Feature: Inventory page
Scenario: Inventory item count
Given User is on application login page
When user logs in with "<usernamevalue>" and "<passwordvalue>"
Then user should see "<result>"
And inventory item count should be "<count>"

Examples:
    | usernamevalue | passwordvalue | result         | count |
    | standard_user | secret_sauce  | Inventorypage  | 6     |
    |locked_out_user| secret_sauce  | error message  | 0     |
    |problem_user   | secret_sauce  | Inventorypage  | 6     |
    



    