//web elements locating and actions are performed in page class
//classname()--constructor invoking
//we create a object for this class and use in spec file const object name = new classname()// this is constructor invoking so we need a constructor in the class in the page file
// 3to 7 is a mandatory piece of code in page file
import { expect } from "@playwright/test"
export class Loginpage{
constructor(page){
    this.page=page
    this.username=page.locator('#user-name')
    this.password=page.locator('#password')
    this.loginbutton=page.locator('#login-button')

}
async navigateToApplication(){
    await this.page.goto('https://www.saucedemo.com/')
}
async login(usernamevalue,passwordvalue){
    await this.username.type(usernamevalue)
    await this.password.fill(passwordvalue)
    await this.loginbutton.click()
}
async verifyInventoryPage(){
     await expect(this.page).toHaveURL("https://www.saucedemo.com/inventory.html")
}

async verifyInvalidLogin(){
    await expect(this.page.getByRole('alert')).toHaveText(
  'Epic sadface: Username and password do not match any user in this service')
}
}
//Allure report is a test reporting tool that gives you a detailed and visually rich report for your playwright execution
