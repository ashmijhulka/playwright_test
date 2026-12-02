import {test,expect} from '@playwright/test'
test('Multiple window handling in playwright',async({page,context})=>{
    await page.goto('https://demo.guru99.com/popup.php')
    const newwindow=context.waitForEvent('page')//it will wait for a new window or a page
    await page.locator('//a[text()="Click Here"]').click()
    //wait until the new window is open
    const popup=await newwindow
    await popup.waitForLoadState()
   const emailid= popup.locator('//input[@name="emailid"]')
   await emailid.fill("abcd@gmail.com")
    await popup.locator('//input[@name="btnLogin"]').click()

})