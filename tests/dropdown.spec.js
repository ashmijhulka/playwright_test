import {test} from '@playwright/test'
test('Test case with dropdown',async({page})=>{
    await page.goto('https://www.webdriveruniversity.com/Dropdown-Checkboxes-RadioButtons/index.html')
    const dropdown1= page.locator('#dropdowm-menu-1')
    //There are 3 ways to select a value from dropdown--1.using Index,2.using attribute value of value attribute,3.using text
    //1.using index
 //   await dropdown1.selectOption({index:2})
    //2.using value of value attribute
  //  await dropdown1.selectOption({value:'sql'})
  //3.using text
  await dropdown1.selectOption({label:'C#'})


})
test.only('Test case with dropdown2',async({page})=>{
  await page.goto('https://www.webdriveruniversity.com/Dropdown-Checkboxes-RadioButtons/index.html')
 // const dropdown2=page.locator('#dropdowm-menu-2')
 const dropdown2=page.locator('select[id="dropdowm-menu-2"]')
  await dropdown2.selectOption({label:'TestNG'})


})