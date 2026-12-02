import{test} from '@playwright/test'
import { getdata } from '../utils/excelread'
test('Test case to read data from excel',async({page})=>{
   await page.goto('https://www.saucedemo.com/')
    const usernamevalue=getdata(1,1)
    const passwordvalue=getdata(1,2)
    const username= page.locator('#user-name')
    const password= page.locator('#password')
    const loginbutton=page.locator('#login-button')
    await username.fill(usernamevalue)
    await password.fill(passwordvalue)
    await loginbutton.click()
})
//codegen will generate script for actions and steps by recording
//npx playwright codegen
//traces are used to understand the workflow similar to debugging and video capturing
//  npx playwright show-trace test-results/loginexcelsheet-Test-case-to-read-data-from-excel-chromium/trace.zip