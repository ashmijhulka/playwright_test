import {test,expect} from '@playwright/test'
test('Mouse hover in playwright',async({page})=>{
    await page.goto('https://selenium.qabible.in/index.php')
    const othersbutton=page.locator('#others')
    await othersbutton.hover()
})
test('Right click in playwright',async({page})=>{
    await page.goto('https://selenium.qabible.in/index.php')
    const othersbutton=page.locator('#others')
    await othersbutton.click({button:'right'})

})

test('Double click in playwright',async({page})=>{
    await page.goto('https://selenium.qabible.in/index.php')
    const othersbutton=page.locator('#others')
   await othersbutton.dblclick()

})
test.only('Drag and drop in playwright',async({page})=>{
    await page.goto('https://selenium.qabible.in/drag-drop.php')
    const drag = page.locator('//span[text()="Draggable n°1"]')
    const drop=page.locator('#mydropzone')
    await drag.dragTo(drop)

})
