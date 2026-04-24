import {expect, test} from '@playwright/test'


    test('mobile input fields', async({page}, testInfo)=>{
        await page.goto('/')
        if (testInfo.project.name == 'mobile')
        {
            await page.locator('.sidebar-toggle').click()
        }
       
        await page.getByText('Forms').click()
        await page.getByText('Form Layouts').click()
        await page.locator('.sidebar-toggle').click()

        if (testInfo.project.name == 'mobile')
        {
            await page.locator('.sidebar-toggle').click()
        }
        const usingTheGridEmailInput = page.locator('nb-card', {hasText: "Using the Grid"}).getByRole('textbox', {name: "Email"})
        await usingTheGridEmailInput.fill(process.env.EMAIL) //metoda fill() se foloseste pt a introduce text in field-ul din UI
        await usingTheGridEmailInput.clear() //metoda clear() sterge textul introdus in field
        await usingTheGridEmailInput.pressSequentially(process.env.EMAIL) //metoda pressSequentially() simuleaza tastarea pe keyboard iar delay:500 incetineste tastarea

    })