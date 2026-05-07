import {test,expect} from '@playwright/test'
import {LoginPage} from '../pages/login'
import user from '../fixtures/user.json'
test('invalid login',async({page})=>{
    const loginpage= new LoginPage(page)
  await loginpage.login(user.uname,user.wpw)
    await expect(page.locator('[data-test="error"]')).toBeVisible()
    await expect(page.locator('[data-test="error"]')).toContainText('Epic')

})
test('valid login',async({page})=>{
    const loginpage= new LoginPage(page)
    await loginpage.login(user.uname,user.pw)
    await expect(page.locator('.app_logo')).toBeVisible()
    await expect(page.locator('.app_logo')).toHaveText('Swag Labs')
})    