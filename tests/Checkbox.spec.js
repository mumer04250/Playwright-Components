import{test,expect} from '@playwright/test'
test('Checkbox',async({page})=>{
    await page.goto('https://testautomationpractice.blogspot.com/')
    const chbWednesday=page.locator('#sunday')
    const chbTuesday=page.locator('#tuesday')
    await chbWednesday.check()
    await chbTuesday.check()
    await expect(chbTuesday).toBeChecked()
    await expect (chbWednesday).toBeChecked()
    await chbTuesday.uncheck()
})