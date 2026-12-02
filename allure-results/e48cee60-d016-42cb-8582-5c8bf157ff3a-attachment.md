# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: login.spec.js >> Test case with invalid username
- Location: tests\login.spec.js:57:1

# Error details

```
Error: expect(page).toHaveURL(expected) failed

Expected: "https://www.saucedemo.com/inventory.html"
Received: "https://www.saucedemo.com/"
Timeout:  5000ms

Call log:
  - Expect "toHaveURL" with timeout 5000ms
    13 × locator resolved to <html lang="en">…</html>
       - unexpected value "https://www.saucedemo.com/"

```

```yaml
- text: Swag Labs
- main:
  - form "Login":
    - textbox "Username": wrong user
    - textbox "Password": secret_sauce
    - alert:
      - button "Dismiss error"
      - text: "Epic sadface: Username and password do not match any user in this service"
    - button "Login"
  - heading "Accepted usernames are:" [level=4]
  - text: standard_user locked_out_user problem_user performance_glitch_user error_user visual_user
  - heading "Password for all users:" [level=4]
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
> 23 |      await expect(this.page).toHaveURL("https://www.saucedemo.com/inventory.html")
     |                              ^ Error: expect(page).toHaveURL(expected) failed
  24 | }
  25 | }
  26 | //Allure report is a test reporting tool that gives you a detailed and visually rich report for your playwright execution
  27 | 
```