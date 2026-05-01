import{test,expect} from '@playwright/test'
test ('Checkbox Operations',async({page})=>{
    await page.goto('https://testautomationpractice.blogspot.com/')
    const rdbMale=page.locator('#male')
    const rdbFemale=page.locator('#female')
    //await expect(rdbMale).toBeVisible()
    await rdbMale.check()
    await expect(rdbMale).toBeChecked()
    await expect(rdbFemale).not.toBeChecked()
})