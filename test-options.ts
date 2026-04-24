import {test as base} from '@playwright/test'
import { PageManager } from '../playwright-practice-master/page-objects/pageManager'

export type TestOptions = {
    globalsQaURL: string
    formLayoutsPage: string
    pageManager: PageManager
}

export const test = base.extend<TestOptions>({
    globalsQaURL: ['', {option:true}],

    //playwright fixture for testWithFixtures.spec.ts to navigate to forms layouts page
    //daca folosim fixture [] si punem argumentul auto:true, aceasta va fi declansata automat prima data cand rulam testul din testWithFixture
    formLayoutsPage: [async({page}, use) =>{
        await page.goto('/') //url e declarat in playwright.configs.ts
        await page.getByText ('Forms').click()
        await page.getByText ('Form Layouts').click()
        await use('')

    }, {auto: true}],

    //page manager fixture 
    pageManager: async({page}, use) => {
         const pageManager = new PageManager(page)
         await use(pageManager)

    }
})