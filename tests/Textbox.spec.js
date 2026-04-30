import {test,expect} from '@playwright/test'
test ('Text box basic',async({page})=>{
    await page.goto('https://testautomationpractice.blogspot.com/')
    const txtName=page.locator('#name')
    await expect(txtName).toBeVisible()
    await expect(txtName).toBeEditable()
    await txtName.fill('Umer')
    await expect(txtName).toHaveValue('Umer')
})