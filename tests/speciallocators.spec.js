//1.getByRole()
//2.getBYText()
//3.getByLabel()
//4.getByPlaceholder()
//5.getByTestId()
//6.getByAltText()
//7.getByTitle()
//native html applications and ARIA (Accessable Rich Internet Application)application
//native html application use normal html
//<div role="button" aria-label="login"> Login </div>
import {test} from '@playwright/test'
test('Test case with getByRole',async({page})=>{
    //getByRole() is a special locator in playwright used to locate an element based on accessable role and optionally its accessable name
    //page.getByRole('role')
    //page.getByRole('role',{name:'assessable name'})--if we need to specify name
    await page.goto('https://selenium.qabible.in/simple-form-demo.php')
    const inputfield=page.getByRole('textbox',{name:"Message"})
    await inputfield.type("Test Message")
    const showmessagebutton=page.getByRole('button',{name:"Show Message"})
    await showmessagebutton.click()
})
test('Test case with getByText()',async({page})=>{
     await page.goto('https://selenium.qabible.in/simple-form-demo.php')
     //getByText() is a special locator in playwright used to locate an element based on the text visible on the web page
      const inputfield=page.getByRole('textbox',{name:"Message"})
      await inputfield.type("Test Message")
      const showmessagebutton=page.getByText('Show Message')
      await showmessagebutton.click()


})
test('Test case with getBylabel()',async({page})=>{
     await page.goto('https://selenium.qabible.in/simple-form-demo.php')
     //getBylabel() is used to locate form elements ,checkbox,radio buttons etc using their accessable label--only possible if the tag is label and the text inside that can be given
     const entermessagetext=page.getByLabel('Enter Message')//there is no action

     

 
})
test.only('Testcase with getByPlaceholder()',async({page})=>{
    //used to locate an input element using plaecholder attribute
    await page.goto('https://selenium.qabible.in/simple-form-demo.php')
    const inputfield=page.getByPlaceholder('Message')
    await inputfield.type("Sample Test Message")
})
test('Test case with getByTestId',async({page})=>{
    await page.goto('https://selenium.qabible.in/simple-form-demo.php')
    //It is used to locate an element using a TestID
    //<button data-testid="login-button">Login</button>
    const loginbutton=page.getByTestId('login-button')

})
test('Test case with getByAltText()',async({page})=>{
     await page.goto('https://selenium.qabible.in/simple-form-demo.php')
     //It is a special locator in playwright used to locate an element using Alt attribute 
     //<img src="logo.png" alt="company logo">
     const image=page.getByAltText('company logo')
     
})
test('Test case with getBYTitle()',async({page})=>{
     await page.goto('https://selenium.qabible.in/simple-form-demo.php')
     //It is a special locator in playwright used to locate an element using its title attribute
     //<button title="Close">X</button>
     const button=page.getByTitle('Close')



})