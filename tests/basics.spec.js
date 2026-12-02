//always import testrunner
//fixture are predefined functions
//to create browser instance we use fixture called browser
import {test} from '@playwright/test'


test('Browser launch in Playwright',async({browser})=>{
   const context =await browser.newContext() //browser is launched
   const page = await context.newPage()//page is created
   await page.goto('https://selenium.qabible.in/')
})
//above is older version of browser launching
test.only('Latest browser launch in playwright',async({page})=>{
     await page.goto('https://selenium.qabible.in/')
})
//context fixture is used to create  incognito windows 
//page fixture--old version code can be replaced by single line using page fixture
//request fixture--used to handle API requests
