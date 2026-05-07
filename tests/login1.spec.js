import {test,expect} from '@playwright/test'
import {LoginPage} from '../pages/login' 
import user from '../fixtures/user.json'

test('login with POM',async({page})=>{
    const loginpage= new LoginPage(page)
    await loginpage.login(user.uname,user.pw)
    await expect(page.locator('.app_logo')).toBeVisible()
    await expect(page.locator('.app_logo')).toHaveText('Swag Labs')
    
})