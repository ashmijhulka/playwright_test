import {test,expect} from '@playwright/test'
test('Test case for calendar validation',async({page})=>{
    await page.goto('https://selenium.qabible.in/date-picker.php')
    const datefield =page.locator('#single-input-field')
    await datefield.click()
    const tragetyear=1997
    await expect(page.locator('.datepicker-dropdown')).toBeVisible()
    const datepickerswitch=page.locator('.datepicker-switch:visible')
    await datepickerswitch.click()
    await datepickerswitch.click()
    let attempt=10
    while(attempt--){
        const decadetext=await datepickerswitch.innerText()
        const startyear=parseInt(decadetext.split('-')[0].trim())//2020-2029 need to trim with - and need to pick the first year
        if(tragetyear>=startyear&&tragetyear<=startyear+9){
            break
        }
        const previousbutton=page.locator('.prev:visible')
        await previousbutton.click()
    }
    await page.locator('.year:visible').filter({hasText:'1997'}).click()
    await page.locator('.month:visible').filter({hasText:'Sep'}).click()
    await page.locator('.day:not(.old):not(.new)',{hasText:/^2$/}).click()
    await page.locator('#button-one').click()
    



})