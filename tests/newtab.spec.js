import {test,expect} from '@playwright/test'
test('Product list verify',async({page})=>{
    await page.goto('/')
    await page.locator('#user-name').fill('standard_user')
    await page.locator('#password').fill('secret_sauce')
    await page.locator('[data-test="login-button"]').click()
     
    await expect(page).toHaveURL(/inventory/)
    await expect(page.locator('.app_logo')).toContainText('Swag')
    await page.locator('[data-test="social-twitter"]').click()
})