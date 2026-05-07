import {test,expect} from '@playwright/test'
test('Product list verify',async({page})=>{
    await page.goto('/')
    await page.locator('#user-name').fill('standard_user')
    await page.locator('#password').fill('secret_sauce')
    await page.locator('[data-test="login-button"]').click()
     
    await expect(page).toHaveURL(/inventory/)
    await expect(page.locator('.app_logo')).toContainText('Swag')
     const products = page.locator('.inventory_item_name')

  // Count verify
  await expect(products).toHaveCount(6)

  // ✅ Array pass karo — multiple elements ke liye
  await expect(products).toContainText([
    'Sauce Labs Backpack',
    'Sauce Labs Bike Light',
    'Sauce Labs Bolt T-Shirt',
    'Sauce Labs Fleece Jacket',
    'Sauce Labs Onesie',
    'Test.allTheThings() T-Shirt (Red)'
  ])
    await expect(page.locator('#item_3_title_link')).toHaveText('Test.allTheThings() T-Shirt (Red)')

})
