import{test,expect} from '@playwright/test'
test('Type and Select value from List',async({page})=>{
    await page.goto('https://www.qa-practice.com/forms/practice-form')
    const txtSubject=page.locator('#subjectsAutocomplete')
    await txtSubject.fill('h')
    const ddOptions= page.locator('#subjectsSuggestions .suggestion-item').filter({hasText:'Hindi'})
    await ddOptions.click()
    await expect (page.locator('#subjectsTags')).toContainText('Hindi')
    // const ddCount=await ddOptions.count()
    
    // for (let i=0;i<ddCount;i++)
    // {
    //     console.log(await ddOptions.nth(i).textContent())
    //}
})