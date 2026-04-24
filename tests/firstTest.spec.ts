import {expect, test} from '@playwright/test'

test.beforeEach (async ({page}) => {
    await page.goto('/') 
    await page.getByText('Forms').click()
    await page.getByText('Form Layouts').click()

})

test ('Locator syntax rules', async({page}) =>{
    //by Tag name
    page.locator('input')

    // by ID
     await page.locator('#inputEmail1').click()

    //by Class value
    page.locator('.shape-rectangle')

    //by attribute
    page.locator('[placeholder="Email"]')

    // by Class value (full)
    page.locator('[class="input-full-width size-medium status-basic shape-rectangle nb-transition"]')

    //combine different selectors
    page.locator('input[placeholder="Email"].shape-rectangle') //nu se separa cu spatiu! 

    //by XPath (NOT RECOMMENDED!)
    page.locator('//*[@id="inputEmail"]')

    //by partial text match
    page.locator(':text("Using")')

    //by exact text match
    page.locator(':text-is("Using the Grid")')


})

test('User facing locators', async({page})=>{
   await page.getByRole('textbox', {name:"Email"}).first().click()
   await page.getByRole('button', {name:"Sign in"}).first().click()

   await page.getByLabel('Email').first().click()
   await page.getByPlaceholder('Jane Doe').click()
   await page.getByText('Using the Grid').click()
   await page.getByTitle('IoT Dashboard').click()
   await page.getByTestId('SignIn').click()


})
//Locating child elements
test ('Locating child elements', async({page}) => {
    await page.locator('nb-card nb-radio :text-is("Option 1")').click()
    await page.locator('nb-card').locator('nb-radio').locator(':text-is("Option 2")').click()
    await page.locator('nb-card').getByRole('button', {name: "Sign In"}).first().click()
    await page.locator('nb-card').nth(3).getByRole('button').click()

})
//Locating parent elements
test ('Locating parents elements', async({page}) => {
    await page.locator('nb-card', {hasText: "Using the Grid"}).getByRole('textbox', {name:"Email"}).click()
    await page.locator('nb-card', {has: page.locator('#inputEmail1')}).getByRole('textbox', {name:"Email"}).click()

    await page.locator('nb-card').filter({hasText: "Basic form"}).getByRole('textbox', {name: "Email"}).click()
    await page.locator('nb-card').filter({has: page.locator('.status-danger')}).getByRole('textbox', {name: "Password"}).click()
    await page.locator('nb-card').filter({has: page.locator('nb-checkbox')}).filter({hasText:("Sign In")}).getByRole('textbox', {name: "Password"}).click()
    await page.locator(':text-is("Using the Grid")').locator('..').getByRole('textbox', {name:"Email"}).click()



})

//Reusing the locators
test ('Reusing the locators', async ({page}) => {
    const basicForm = page.locator('nb-card').filter({hasText: "Basic form"})
    const emailField =basicForm.getByRole('textbox', {name: "Email"})
    const passwordField = basicForm.getByRole('textbox', {name: "Password"})

   await emailField.fill('test@test.com')         
   await passwordField.fill('Welcome123')
   await basicForm.locator('nb-checkbox').click()
   await basicForm.getByRole('button').click()       
   await expect(emailField).toHaveValue('test@test.com')        //assertion
  
})
        //Extracting values from page
test('Extracting values', async({page}) =>{
    //single test value => folosim metoda textContent()
    const basicForm = page.locator('nb-card').filter({hasText: "Basic form"})
    const buttonText = await basicForm.locator('button').textContent()
    expect(buttonText).toEqual("Submit")

    //all text values => folosim metoda allTextContents()
    const allRadioButtonsLabels = await page.locator('nb-radio').allTextContents() //extrage tot textul din radio button si il pune intr-un array
    expect(allRadioButtonsLabels).toContain("Option 1")

    //input value => folosim metoda inputValue()
    const emailField = basicForm.getByRole('textbox', {name: "Email"})
    await emailField.fill('test@test.com')
    const emailValue = await emailField.inputValue() //metoda inputValue() extrage valoarea inputului din UI introdus de user
    expect(emailValue).toEqual('test@test.com')

    const placeholderValueForEmail= await emailField.getAttribute('placeholder') // extrage valoarea atributului din HTML, iar in metoda adaugam numele atributului (placeholder)
    expect(placeholderValueForEmail).toEqual('Email')



})
        //Assertions

test ('Assertions', async({page}) => {
    //General assertions => oferi valoarea la care te astepti sa apara 

    const value = 5
    const basicFormButton = page.locator('nb-card').filter({hasText: "Basic form"}).locator('button')
    const textButton = await basicFormButton.textContent()

    expect(value).toEqual(5)
    expect(textButton).toEqual("Submit")


    // Locator assertions => oferi ca valoare elemente web, au timp de asteptare 5 secunde ca elemetul web sa fie vizibil
    await expect(basicFormButton).toHaveText('Submit')

    // Soft assertion => testul continua chiar daca asertiunea a cazut
    await expect.soft(basicFormButton).toHaveText('Submit')
    await basicFormButton.click()
})






        







