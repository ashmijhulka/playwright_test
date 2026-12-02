import {test} from '@playwright/test'
test('Test case with checkbox',async({page})=>{
    await page.goto('https://www.webdriveruniversity.com/Dropdown-Checkboxes-RadioButtons/index.html')
    const checkbox1=page.locator('//input[@value="option-1"]')
    //two functions to select options 1.check 2.click
   // checkbox1.check()
   checkbox1.click()
   //uncheck is the function to remove the selection
   //if already ticked and then when we use click function it will be unchecked


})
test.only('Test case with radio button',async({page})=>{
     await page.goto('https://www.webdriveruniversity.com/Dropdown-Checkboxes-RadioButtons/index.html')
    const radiobutton1=page.locator('//input[@value="green"]')
    await radiobutton1.click()
})
