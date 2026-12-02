//By default there is a wait in playwright
import {test} from '@playwright/test'
test('Test case for wait in Playwright',async({page})=>{
    await page.goto('https://selenium.qabible.in/simple-form-demo.php')
    await page.waitForLoadState('networkidle')//wait until it reaches a netwrok idle state
    const inputfield =page.locator('#single-input-field')
    await inputfield.fill('Sample Message')

})
