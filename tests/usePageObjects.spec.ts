import {expect, test} from '@playwright/test'
import { PageManager } from '../page-objects/pageManager'
import {faker} from '@faker-js/faker'


test.beforeEach(async({page})=>{
    await page.goto('/') //url e declarat in playwright.configs.ts
})

test ('navigate to form page', async({page}) => {
    const pageManager = new PageManager(page)
    await pageManager.navigateTo().formLayoutsPage()
    await pageManager.navigateTo().datePickerPage()
    await pageManager.navigateTo().smartTablePage()
    await pageManager.navigateTo().toastrPage()
    await pageManager.navigateTo().tooltipPage()
})

test ('parametrized methods', async({page}) => {
    const pageManager = new PageManager(page)

    const fullRandomName = faker.person.fullName()
    const randomEmail = `${fullRandomName.replace(' ','')}${faker.number.int(1000)}@test.com`

    await pageManager.navigateTo().formLayoutsPage()
    await pageManager.onFormLayoutsPage().submitUsingTheGridFormWithCredentialsAndSelectOption(process.env.EMAIL, process.env.PASSWORD, 'Option 1')
    await page.screenshot({path: 'screenshots/formLayoutsPage.png'})
    const buffer =await page.screenshot()
   // console.log(buffer.toString('base64'))

    await pageManager.onFormLayoutsPage().submitInlineFormWithNameEmailAndCheckbox(fullRandomName, randomEmail, true)
    await page.locator('nb-card', {hasText: "Inline form"}).screenshot({path: 'screenshots/inLineFrom.png'})

    await pageManager.navigateTo().datePickerPage()
    await pageManager.onDatepickerPage().selectCommonDatePickerDateFromToday(10)
    await pageManager.onDatepickerPage().selectDatepickerWithRangeFromToday(10,15)


})