
/*//know as end to end testing or e to e testing
//it is the understanding of entire workflow of an application in an user perspective
//help to validate the complete business worklflow
//ability to stimulate the real user behaviour
//To ensure the complete workflow before the release
//Disadvantages---
//normally we do unit testing or integration testing
//it is difficult to maiantain the end to end tests
//assignment create a single test for login till finish buying a product--with assertions--use toHaveUrl()*/
import {expect, test} from '@playwright/test'
test ('The test case for end to end testing',async({page})=>{
    await page.goto('https://www.saucedemo.com/')
    const username = page.locator('#user-name')
    const password=page.locator('#password')
    await username.fill("standard_user")
    await password.fill("secret_sauce")
    await page.locator('#login-button').click()
    await expect (page).toHaveURL('https://www.saucedemo.com/inventory.html')
    await page.locator('#add-to-cart-sauce-labs-bike-light').click()
    await page.locator('.shopping_cart_badge').click()
    await expect(page).toHaveURL(/\/cart\.html$/);
    await page.locator('#checkout').click()
    await page.locator('#first-name').fill("Test")
    await page.locator('#last-name').fill("user")
    await page.locator('#postal-code').fill("12435")
    await page.locator('input[value="Continue"]').click()
    await expect(page.getByText('Checkout: Overview')).toBeVisible();
    await page.locator('#finish').click()
    await expect(page).toHaveURL("https://www.saucedemo.com/checkout-complete.html")


})
