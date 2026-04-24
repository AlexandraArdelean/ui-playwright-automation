import {expect, test} from '@playwright/test'

test.beforeEach(async({page})=>{
    await page.goto('/')
})

test.describe ('Form layouts page', ()=>{
    test.beforeEach(async({page})=>{
        await page.getByText('Forms').click()
        await page.getByText('Form Layouts').click()
    })

    test('input fields', async({page})=>{
        const usingTheGridEmailInput = page.locator('nb-card', {hasText: "Using the Grid"}).getByRole('textbox', {name: "Email"})
        await usingTheGridEmailInput.fill(process.env.EMAIL) //metoda fill() se foloseste pt a introduce text in field-ul din UI
        await usingTheGridEmailInput.clear() //metoda clear() sterge textul introdus in field
        await usingTheGridEmailInput.pressSequentially(process.env.EMAIL) //metoda pressSequentially() simuleaza tastarea pe keyboard iar delay:500 incetineste tastarea

        // generic assertions
        const inputEmailValue = await usingTheGridEmailInput.inputValue()
        expect(inputEmailValue).toEqual(process.env.EMAIL)

        //locator assertions
        await expect(usingTheGridEmailInput).toHaveValue(process.env.EMAIL)
    })

    test.only ('radio buttons', async({page})=>{
        const usingTheGridForm = page.locator('nb-card', {hasText: "Using the Grid"})
      //  await usingTheGridForm.getByLabel('Option 1').check({force: true}) //localizare radio button folosing label-ul, in metoda check({force:true}), parametrul e necesar pt ca in ui field-ul e hidden 
        await usingTheGridForm.getByRole('radio', {name: "Option 1"}).check({force: true})//localizare radio button folosind rolul

        const radioButtonStatus = await usingTheGridForm.getByRole('radio', {name: "Option 1"}).isChecked() //verificam daca butonul este selectat
        await expect(usingTheGridForm).toHaveScreenshot()
        
        
        // //generic assertion
        // expect(radioButtonStatus).toBeTruthy()

        // //locator assertion
        // await expect(usingTheGridForm.getByRole('radio', {name: "Option 1"})).toBeChecked()

        // //al doilea radio button (option 2)
        // await usingTheGridForm.getByRole('radio', {name: "Option 2"}).check({force: true})
        // expect(await usingTheGridForm.getByRole('radio', {name: "Option 1"}).isChecked()).toBeFalsy() //verificam ca Option 1 nu e selectata
        // expect (await usingTheGridForm.getByRole('radio', {name: "Option 2"}).isChecked()).toBeTruthy() //verificam ca option 2 e selectat


    })

})


        test ('checkboxes', async({page})=>{
            await page.getByText('Modal & Overlays').click()
            await page.getByText('Toastr').click()

            await page.getByRole('checkbox', {name: "Hide on click"}).check({force:true})
            await page.getByRole('checkbox',{name: "Prevent arising of duplicate toast"} ).check({force:true})
            await page.getByRole('checkbox', {name:"Show toast with icon"}).check({force:true})

            const allCheckboxes = page.getByRole('checkbox')
            for(const box of await allCheckboxes.all()){
                await box.check({force:true})
                expect(await box.isChecked()).toBeTruthy()
            }

    })

    test ('list and dropdowns', async({page})=>{
        const dropdownMenu =page.locator('ngx-header nb-select')
        await dropdownMenu.click()

        page.getByRole('list') //when the list has a UL tag
        page.getByRole('listitem') //when the list has LI tag

        //const optionListItems = page.getByRole('list').locator('nb-option')
        const optionListItems = page.locator('nb-option-list nb-option')
        await expect(optionListItems).toHaveText(["Light", "Dark", "Cosmic", "Corporate"])
        await optionListItems.filter({hasText: "Cosmic"}).click()
        const header = page.locator('nb-layout-header')
        await expect(header).toHaveCSS('background-color', 'rgb(50, 50, 89)')
        const colors = {
            "Light": "rgb(255, 255, 255)",
            "Dark": "rgb(34, 43, 69)",
            "Cosmic": "rgb(50, 50, 89)",
            "Corporate": "rgb(255, 255, 255)"
        }

        await dropdownMenu.click()
        for(const color in colors){
            await optionListItems.filter({hasText:color}).click()
            await expect(header).toHaveCSS('background-color', colors[color])
            if(color != "Corporate")
                await dropdownMenu.click()
        }

    })

    test ('tooltips', async ({page}) =>{
        await page.getByText('Modal & Overlays').click()
        await page.getByText('Tooltip').click()
        const tooltipCard = page.locator('nb-card', {hasText: "Tooltip Placements"})
        await tooltipCard.getByRole('button', {name: "TOP"}).hover()

        page.getByRole('tooltip') // only if you have a role tooltip created

        const tooltip = await page.locator('nb-tooltip').textContent()
        expect(tooltip).toEqual("This is a tooltip")

    })


    test ('dialog boxes', async({page}) =>{
        await page.getByText('Tables & Data').click()
        await page.getByText(' Smart Table ').click()

        page.on('dialog', dialog => { //folosim cand este vorba de dialog boxes de la browser pentru ca playwright sa vada dialog box-ul
            expect(dialog.message()).toEqual('Are you sure you want to delete?')
            dialog.accept()


        })

        await page.getByRole('table').locator('tr', {hasText:"mdo@gmail.com"}).locator('.nb-trash').click()
        await expect(page.locator('table tr').first()).not.toHaveText("mdo@gmail.com")
    })


    test ('web tables', async({page}) =>{
        await page.getByText('Tables & Data').click()
        await page.getByText(' Smart Table ').click()

        // get the row by any text in this row
        const targetRow = page.getByRole('row', {name: "twitter@outlook.com"})
        await targetRow.locator('.nb-edit').click()
        await page.locator('input-editor').getByPlaceholder('Age').clear()
        await page.locator('input-editor').getByPlaceholder('Age').fill("35")
        await page.locator('.nb-checkmark').click()

        //get the row based on the value in the specific column 
        await page.locator('.ng2-smart-pagination-nav').getByText("2").click()

        const targetRowById = page.getByRole('row', {name: "11"}).filter({has: page.locator('td').nth(1).getByText("11")})
        await targetRowById.locator('.nb-edit').click()
        await page.locator('input-editor').getByPlaceholder('E-mail').clear()
        await page.locator('input-editor').getByPlaceholder('E-mail').fill("test@test.com")
        await page.locator('.nb-checkmark').click()
        await expect(targetRowById.locator('td').nth(5)).toHaveText("test@test.com")

        //test filter of the table
        const ages = ["20", "30", "40", "200"]

        for( let age of ages ){
            await page.locator('input-filter').getByPlaceholder('Age').clear()
            await page.locator('input-filter').getByPlaceholder('Age').fill(age)
            await page.waitForTimeout(500)

            const ageRows =page.locator('tbody tr')

            for(let row of await ageRows.all()){
                const cellValue = await row.locator('td').last().textContent()

                if (age == "200"){
                    expect(await page.getByRole('table').textContent()).toContain("No data found")  

                }else{
                    expect(cellValue).toEqual(age)

                }

                

            }
        }


    })

    test ('date picker', async({page}) =>{

        await page.getByText('Forms').click()
        await page.getByText('Datepicker').click()

        const calendarInputField = page.getByPlaceholder('Form Picker')
        await calendarInputField.click()

         await page.locator('[class="day-cell ng-star-inserted"]').getByText('1', {exact: true}).click()
         await expect(calendarInputField).toHaveValue("Feb 1, 2026")


        let date = new Date()
        date.setDate(date.getDate() + 200)
        const expectedDate= date.getDate().toString()
        const expectedMonthShort = date.toLocaleString('En-US', {month:'short'})
        const expectedMonthLong = date.toLocaleString('En-US', {month:'long'})
    
        const expectedYear = date.getFullYear()
        const dateToAssert = `${expectedMonthShort} ${expectedDate}, ${expectedYear}`
        let calendarMonthAndYEar = await page.locator('nb-calendar-view-mode').textContent()
        const expectedMonthAndYear = ` ${expectedMonthLong} ${expectedYear}`

        while(!calendarMonthAndYEar.includes(expectedMonthAndYear)){
            await page.locator('nb-calendar-pageable-navigation [data-name="chevron-right"]').click()
            calendarMonthAndYEar = await page.locator('nb-calendar-view-mode').textContent()
        }

        await page.locator('[class="day-cell ng-star-inserted"]').getByText(expectedDate, {exact:true}).click()
        await expect(calendarInputField).toHaveValue(dateToAssert)

    })


    test ('sliders', async({page})=>{
        //update attribute 
        // const tempGauge = page.locator('[tabtitle="Temperature"] ngx-temperature-dragger circle')
        // await tempGauge.evaluate ( node => {
        //     node.setAttribute('cx', '232.630')
        //     node.setAttribute('cy', '230.630')
        // })
        // await tempGauge.click()

        //mouse movement
        const tempBox = page.locator('[tabtitle="Temperature"] ngx-temperature-dragger')
        await tempBox.scrollIntoViewIfNeeded()
        const box = await tempBox.boundingBox()
        const x =box.x + box.width/2
        const y = box.y + box.height/2
        await page.mouse.move(x,y)
        await page.mouse.down()
        await page.mouse.move(x + 100, y)
        await page.mouse.move(x+100, y +100)
        await page.mouse.up
        await expect(tempBox).toContainText('30')

    })
