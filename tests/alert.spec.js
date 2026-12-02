import {test,expect} from '@playwright/test'
test('Simple Alerts in Playwright',async({page})=>{
    await page.goto('https://selenium.qabible.in/javascript-alert.php')
    page.on('dialog',async dialog=>{
        expect(dialog.message()).toBe('I am a Javascript alert box!')
        await dialog.accept()
        const simplealertbutton=page.locator('.btn btn-success')
        await simplealertbutton.click()
    
    })
})

test('Confirm alert in playwright',async({page})=>{
    await page.goto('https://selenium.qabible.in/javascript-alert.php')
    page.on('dialog',async dialog =>{
        expect(dialog.message()).toBe('Press a button!')
        await dialog.dismiss()
        const confirmalertbutton=page.locator('.btn btn-warning')
        await confirmalertbutton.click()
    })
})
test.only('Prompt alert in Playwright',async({page})=>{
    await page.goto('https://selenium.qabible.in/javascript-alert.php')
    page.on('dialog',async display=>{
        expect(display.message()).toBe('Please enter your name')
        await display.accept('User name')
        const promptbutton=page.locator('.btn btn-danger')
        await promptbutton.click()
    })
})
//3 types of alert
//simple--just okay button
//confirm-- there will be okay and cancel button
//prompt--it will have an input field ,okay and cancel button
//dialogue is the element use to handle alert
//to click ok button in the alert box we need to use the function accept()
//to click cancel button in the alert box we need to use the function dismiss()
