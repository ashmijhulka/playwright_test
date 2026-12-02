//static
//dynamic
//baseline screesnhot is the initial screenshot--using updateSnapshot
//threshold--we are checking the elements pixel and colour difference
//maxdiffpixels--total pixel difference is checked
//maxdiffpixelratio--it reperesents image pixel ratio

import {test,expect} from '@playwright/test'
test('Visual testing in static',async({page})=>{
    await page.goto('https://www.saucedemo.com')
    await page.waitForLoadState('networkidle')
    await expect(page).toHaveScreenshot('saucedemo.png',{
        threshold:0.2
        

    })


    


})
//assertion is a validation -- making sure the actual result is same as the expected--keyword used is 'expect'
//toHaveUrl()
//toHaveTitle(),toHaveUrl--page related assertions
//locator elements related assertions
//toBeAttached(),toBeChecked(),toBeDisabled(),toBeEnabled(),toBeVisible(),toContainText(),toHaveCount(),toHaveText(),toHaveValue()
//Generic assertions--toBeTruthy(),toBeFalsy(),toBeGreaterThan(),toHaveLength()
//treshold is the max allowed difference

