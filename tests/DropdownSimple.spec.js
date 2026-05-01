import {test,expect} from '@playwright/test'
test('Simple DD',async({page})=>{
    await page.goto('https://testautomationpractice.blogspot.com/')
    const ddSelect=page.locator('#country')
    await ddSelect.click()
    await ddSelect.selectOption('france')
    await expect (ddSelect).toHaveValue('france')
})
test('Find Specific option from DD',async({page})=>{
    await page.goto('https://testautomationpractice.blogspot.com/')
    const ddCountry=await page.locator('#country').textContent()
    await expect(ddCountry.includes('Germany')).toBeTruthy()
})
test ('All Option print',async({page})=>{
    await page.goto('https://testautomationpractice.blogspot.com/')
    const ddCountry=page.locator('#country option')
    const ddCount=await ddCountry.count()
    let count=0
    for(let i=0;i<ddCount;i++)
    {
        console.log(await ddCountry.nth(i).textContent())
        count++
    }
    console.log(count)
    

})
