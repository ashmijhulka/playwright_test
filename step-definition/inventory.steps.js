import { Given, When, Then , setDefaultTimeout,Before,After,BeforeAll,AfterAll,BeforeStep,AfterStep,Status} from "@cucumber/cucumber";
import { chromium } from "@playwright/test";
import assert from 'assert'
import { TIMEOUT } from "dns";
setDefaultTimeout(30000)
let browser,page,context
BeforeAll(async function(){
    browser=await chromium.launch({headless:false,slowMo:1000})  
})
AfterAll(async function() {
    if(browser){
        await browser.close()
    }
    
})
Before(async function () {
    context=await browser.newContext()
    page=await context.newPage()
        
})
After(async function (scenario) {
    try{
        if(scenario.result.status===Status.FAILED&&page){
            const screenshot=await page.screenshot()
            this.attach(screenshot,'image/png')
        }
    }
    catch(err){
        console.log('after hooks error',err.message)
    }
    finally{
        if(context){
            await context.close()
        }
    }
    
})
BeforeStep(async function(){
    console.log('steps starting')
})
AfterStep(async function(){
    console.log('steps ending')
})
Given('User is on application login page',async function(){
    await page.goto('https://www.saucedemo.com/',{
        waitUntil:'load',
        timeout:30000
    })
})
When('user logs in with {string} and {string}',async function(usernamevalue,passwordvalue){
    const username= page.locator('#user-name')
    const password= page.locator('#password')
    await username.fill(usernamevalue)
    await password.fill(passwordvalue) 
    const loginbutton=page.locator('#login-button')
    await loginbutton.click()
})
Then('user should see {string}',async function(result){
   if(result==='Inventorypage'){
    await page.waitForURL('**/inventory.html',{
        timeout:10000
    })
   }
   else if(result==='error message'){
    const errormessage=await page.locator('//h3[@data-test="error"]').textContent()
    assert.ok(errormessage.includes('Epic sadface'))

   }
})
Then('inventory item count should be {string}',async function(count){
    if(count==='0')
        return
    const items= await page.locator('.inventory_item').count()//to find the count
    assert.strictEqual(items,Number(count))

})
