import {test,expect} from '@playwright/test'
import {LoginPage} from '../pages/login'

test('home page test',async({page})=>{
    const loginpage= new LoginPage(page)
   
    await loginpage.login('standard_user','secret_sauce')
    await expect(page.locator('.app_logo')).toContainText('Swag')
    await page.locator('[data-test="product-sort-container"]').selectOption({value: 'za'})
    
})