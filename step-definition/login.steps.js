import { Given, When, Then , setDefaultTimeout} from "@cucumber/cucumber";
import { chromium } from "@playwright/test";
import assert from 'assert'
setDefaultTimeout(30000)
let browser,page
Given('User is on login page',async function(){
    browser=await chromium.launch({headless:false,slowMo:1000})
    page= await browser.newPage()
    await page.goto('https://www.saucedemo.com/')
})
When('user enters valid username and password',async function () {
  //  const username= page.locator('#user-name')
    const password= page.locator('#password')
    await username.fill("standard_user")
    await password.fill("secret_sauce")
    
})
When('click on login button',async function(){
    const loginbutton=page.locator('#login-button')
    await loginbutton.click()
})
Then('user should be logged in',async function(){
    assert(await page.url().includes('https://www.saucedemo.com/inventory.html'))
    await page.close()

})
When('user enters invalid username and password',async function () {
    const username= page.locator('#user-name')
    const password= page.locator('#password')
    await username.fill("standard_user1")
    await password.fill("secret_sauce1")
    
})
When('click on login button again',async function(){
    const loginbutton=page.locator('#login-button')
    await loginbutton.click()
})
Then('user should not be logged in',async function(){
    assert(!page.url().includes('https://www.saucedemo.com/inventory.html'))
    await page.close()

})

