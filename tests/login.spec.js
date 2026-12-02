import {test,expect} from '@playwright/test'
import { Loginpage } from '../pages/loginpage'
import data from '../utils/logincredentials.json' with {type:'json'}
test('Test case with Valid Credentials',async({page})=>{
  //  await page.goto('https://www.saucedemo.com/')
   // const username= page.locator('#user-name')
   // const password= page.locator('#password')
   // const loginbutton=page.locator('#login-button')
   // await username.type("standard_user")
  //  await password.fill("secret_sauce")
  //  await loginbutton.click()
    // await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html")
    const usernamevalue=data.validusername
    const passwordvalue=data.validpassword
    const loginpage=new Loginpage(page)
    await loginpage.navigateToApplication()
    await loginpage.login(usernamevalue,passwordvalue)
    await loginpage.verifyInventoryPage()
})

test('Test case with invalid Credentials',async({page})=>{
   // await page.goto('https://www.saucedemo.com/')
   // const username= page.locator('#user-name')
   // const password= page.locator('#password')
   // const loginbutton=page.locator('#login-button')
   // await username.type("wrong_user")
   // await password.fill("wrongpassword")
   // await loginbutton.click()
   // await expect(page.getByRole('alert')).toHaveText(
 // 'Epic sadface: Username and password do not match any user in this service')
    const usernamevalue=data.invalidusername
    const passwordvalue=data.invalidpassword
    const loginpage=new Loginpage(page)
    await loginpage.navigateToApplication()
    await loginpage.login(usernamevalue,passwordvalue)
    await loginpage.verifyInvalidLogin()
})

test('Test case with invalid password',async({page})=>{
   /* await page.goto('https://www.saucedemo.com/')
    const username= page.locator('#user-name')
    const password= page.locator('#password')
    const loginbutton=page.locator('#login-button')
    await username.type("standard_user")
    await password.fill("wrongpassword")
    await loginbutton.click()
    await expect(page.getByRole('alert')).toHaveText(
  'Epic sadface: Username and password do not match any user in this service')*/
   const usernamevalue=data.validusername
    const passwordvalue=data.invalidpassword
    const loginpage=new Loginpage(page)
    await loginpage.navigateToApplication()
    await loginpage.login(usernamevalue,passwordvalue)
    await loginpage.verifyInvalidLogin()
})

test('Test case with invalid username',async({page})=>{
  /*  await page.goto('https://www.saucedemo.com/')
    const username= page.locator('#user-name')
    const password= page.locator('#password')
    const loginbutton=page.locator('#login-button')
    await username.type("wronguser")
    await password.fill("secret_sauce")
    await loginbutton.click()
    await expect(page.getByRole('alert')).toHaveText(
  'Epic sadface: Username and password do not match any user in this service')*/
   const usernamevalue=data.invalidusername
    const passwordvalue=data.validpassword
    const loginpage=new Loginpage(page)
    await loginpage.navigateToApplication()
    await loginpage.login(usernamevalue,passwordvalue)
    await loginpage.verifyInvalidLogin()
})

//In real time when creating test case for a webpage  we create 2 files, one spec file and one page file
//for eg: loginpage.spec.js and loginpage.js (page file)
//paymenttest.spec.js and paymentpage.js
//this technique of creating spec file and page file seperately is called POM(Page Object Model).it is a designing technique
//POM helps to maintain the code and make it understandable






