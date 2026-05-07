import {test, expect} from '@playwright/test'
import {LoginPage} from '../pages/login'
import userdata from '../fixtures/user.json'
import {addcart} from '../pages/addcart'
import {checkout} from '../pages/checkout'
test('end to end',async({page})=>{
    const loginpage= new LoginPage(page)
    const Addcart=new addcart(page)
    const Checkout= new checkout(page)
    await loginpage.login(userdata.uname,userdata.pw)
    await expect(page.locator('.app_logo')).toContainText('Swag')
    await Addcart.addtocart()
    await expect(page.locator('[data-test="remove-sauce-labs-bike-light"]')).toHaveText('Remove')
    await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveText('1')
    await page.locator('[data-test="shopping-cart-link"]').click()
    await expect(page.locator('[data-test="inventory-item-name"]')).toContainText('Light')
    await page.getByRole('button',{name:'checkout'}).click()
    await Checkout.checkout(userdata.fname,userdata.lname,userdata.pc)
    await page.locator('[data-test="continue"]').click()
    
})
test('invalid checkout details',async({page})=>{
    const loginpage= new LoginPage(page)
    const Addcart=new addcart(page)
    const Checkout= new checkout(page)
    await loginpage.login(userdata.uname,userdata.pw)
    await expect(page.locator('.app_logo')).toContainText('Swag')
    await Addcart.addtocart()
    await expect(page.locator('[data-test="remove-sauce-labs-bike-light"]')).toHaveText('Remove')
    await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveText('1')
    await page.locator('[data-test="shopping-cart-link"]').click()
    await expect(page.locator('[data-test="inventory-item-name"]')).toContainText('Light')
    await page.getByRole('button',{name:'checkout'}).click()
    //await Checkout.checkout()
    await page.locator('[data-test="continue"]').click()
    await expect(page.locator('[data-test="error"]')).toBeVisible()



})