//locating is the technique used to identify an element
//tools used for identifying the elements are called locators
//There are 8 locators in playwright, 1 is a general locator (css(Id,class,attribute) and xpath) and rest 7 are special locator
//All ements in the web page is called web elements
//DOM--document object model--first half is html code and second half is css code
//<input(Tag name) type="text" class="form-control" id="single-input-field" placeholder="Message">
//attribute always have an equalto and its value
//tag is always having a closing section
//in between tags it will be texts
//const elementname=page.locator('locator value')--to create webelement
//const elementname=page.locator('#idvalue')
//const elementname=page.locator('.classattributevalue')
//const elementname=page.locator('tagname[attribute="attribute value"]')
//tagname[attribute="attribute value"]

import {test} from '@playwright/test'
test ('CSS general Locators in playwright',async({page})=>{
    await page.goto('https://selenium.qabible.in/simple-form-demo.php')
    
    const textField = page.locator('#single-input-field')//locating using ID 
    const showMessage=page.locator('#button-one')
    const textField1 = page.locator('.form-control')//locating using class 
    const showMessage1=page.locator('.btn btn-primary')//locating using class
    const showMessage2=page.locator('button[id="button-one"]')//locating using attribute


})
test('Actions in Playwright',async({page})=>{
    await page.goto('https://selenium.qabible.in/simple-form-demo.php')
    //2 ways to enter value into the text field--type and fill
    const textField = page.locator('#single-input-field')
   // await textField.type("Text Message")
    //await textField.type("Sample Message")//when type is used the values are getting stacked up
    //when fill is used the first value will be replaced with the next one
    await textField.fill("Test Message")
    await textField.fill("Error Message")
    const showMessage=page.locator('#button-one')
    await showMessage.click()//click function is used for clicking a button

})
test('Xpath in general locators',async({page})=>{
     await page.goto('https://selenium.qabible.in/simple-form-demo.php')
     //there are 2 types of xpath--absolute and relative xpath
   //  /html/body/section/div/div/div[2]/div[1]/div/div[2]/form/button
     const showMessageButton= page.locator('/html/body/section/div/div/div[2]/div[1]/div/div[2]/form/button')
     //tagname[@attribute="attribute value"]
//--//(represent current node) tagname[@(@ is the attribute selector)attribute="attribute value"]--relative xpath
const showMessageButton1= page.locator('//button[@id="button-one"]')
//Features of xpath
//1.text-- //tagname[text()="text value"]
//2.starts-with method --//tagname[starts-with(text(), "starting of text")]
//3.and --//tagname[@attribute="attribute value" and @attribute="attribute value"]
const showmessageButton=page.locator('//button[text()="Show Message"]')
const showmessageButton1=page.locator('//button[starts-with(text(),"Show")]')
const showmessageButton2=page.locator('//button[@type="button" and @id="button-one"]')


})
test.only('displays the sum of values A and B when Get Total is clicked',async({page})=>{
    await page.goto('https://selenium.qabible.in/simple-form-demo.php')
    const inputValueA=page.locator('#value-a')
    const inputValueB=page.locator('input[id="value-b"]')
    const getbutton=page.locator('#button-two')
    await inputValueA.type("6")
    await inputValueB.type("8")
    await getbutton.click()



})

