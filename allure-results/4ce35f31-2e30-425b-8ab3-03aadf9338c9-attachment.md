# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: login.spec.js >> Test case with invalid password
- Location: tests\login.spec.js:39:1

# Error details

```
ReferenceError: page is not defined
```

# Page snapshot

```yaml
- generic [ref=e3]:
  - generic [ref=e4]: Swag Labs
  - main [ref=e5]:
    - form "Login" [ref=e9]:
      - textbox "Username" [ref=e11]: standard_user
      - textbox "Password" [ref=e15]: wrong_password
      - alert [ref=e19]:
        - button "Dismiss error" [ref=e20] [cursor=pointer]
        - text: "Epic sadface: Username and password do not match any user in this service"
      - button "Login" [active] [ref=e23] [cursor=pointer]
    - generic [ref=e25]:
      - generic [ref=e26]:
        - heading "Accepted usernames are:" [level=4] [ref=e27]
        - text: standard_userlocked_out_userproblem_userperformance_glitch_usererror_uservisual_user
      - generic [ref=e28]:
        - heading "Password for all users:" [level=4] [ref=e29]
        - text: secret_sauce
```

# Test source

```ts
  1  | //web elements locating and actions are performed in page class
  2  | //classname()--constructor invoking
  3  | //we create a object for this class and use in spec file const object name = new classname()// this is constructor invoking so we need a constructor in the class in the page file
  4  | // 3to 7 is a mandatory piece of code in page file
  5  | import { expect } from "@playwright/test"
  6  | export class Loginpage{
  7  | constructor(page){
  8  |     this.page=page
  9  |     this.username=page.locator('#user-name')
  10 |     this.password=page.locator('#password')
  11 |     this.loginbutton=page.locator('#login-button')
  12 | 
  13 | }
  14 | async navigateToApplication(){
  15 |     await this.page.goto('https://www.saucedemo.com/')
  16 | }
  17 | async login(usernamevalue,passwordvalue){
  18 |     await this.username.type(usernamevalue)
  19 |     await this.password.fill(passwordvalue)
  20 |     await this.loginbutton.click()
  21 | }
  22 | async verifyInventoryPage(){
  23 |      await expect(this.page).toHaveURL("https://www.saucedemo.com/inventory.html")
  24 | }
  25 | 
  26 | async verifyInvalidLogin(){
> 27 |     await expect(page.getByRole('alert')).toHaveText(
     |                  ^ ReferenceError: page is not defined
  28 |   'Epic sadface: Username and password do not match any user in this service')
  29 | }
  30 | }
  31 | //Allure report is a test reporting tool that gives you a detailed and visually rich report for your playwright execution
  32 | 
```