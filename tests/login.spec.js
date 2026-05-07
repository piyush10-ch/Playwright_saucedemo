import {test,expect} from '@playwright/test'
import userdata from '../fixtures/user.json'
test('login',async({page})=>{
    await page.goto('https://www.saucedemo.com/')
    await expect(page.locator('[data-test="username"]')).toBeVisible()
    await page.locator('[data-test="username"]').fill(userdata.uname)
    await page.locator('[data-test="password"]').fill(userdata.pw)
    await page.locator('[data-test="login-button"]').click()
    await expect(page.locator('.app_logo')).toBeVisible()

})