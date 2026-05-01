import{test,expect} from '@playwright/test'
test('Checkbox',async({page})=>{
    await page.goto('https://testautomationpractice.blogspot.com/')
    // const chbWednesday=page.locator('#sunday')
    // const chbTuesday=page.locator('#tuesday')
    // await chbWednesday.check()
    // await chbTuesday.check()
    // await expect(chbTuesday).toBeChecked()
    // await expect (chbWednesday).toBeChecked()
    // await chbTuesday.uncheck()
    const days=['Monda','Tuesday','Friday']
    for (let i=0;i<days.length;i++)
    {
        await page.getByLabel(days[i]).check()
    }
    
})
test ('Checkbox selection',async({page})=>{
    await page.goto('https://www.qa-practice.com/elements/checkbox/mult_checkbox')
    const chbOne=page.locator('#id_checkboxes_0')
    const chbTwo=page.locator('#id_checkboxes_1')
    const chbThree=page.locator('#id_checkboxes_2')
    const btnSubmit=page.locator('#submit-id-submit')
    const txtResult=page.locator('#result-text')
    await chbOne.check()
    await chbTwo.check()
    await chbThree.check()
    await btnSubmit.click()
    await expect(txtResult).toBeVisible()
    await expect(txtResult).toContainText('one, two, three')

})