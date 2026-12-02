import {test,expect} from '@playwright/test'
test('Test case for frames in playwright',async({page})=>{
    await page.goto('https://demoqa.com/frames')
    const frame1= page.frameLocator('#frame1')
    console.log(await frame1.locator('#sampleHeading').textContent())


})
//tage name will be iframe for a frame
//to locate a frame use 'frameLocator'
//text is inside the frame so we are using the variable used to locate frame and locate the text