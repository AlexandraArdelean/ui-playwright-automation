//Auto waiting
import {expect, test} from '@playwright/test'

test.beforeEach (async ({page}) => {
    await page.goto(process.env.URL) 
    await page.getByText('Button Triggering AJAX Request').click()
    

})

test ('auto waiting', async({page})=>{
    const successButton = page.locator('.bg-success')
  //  await successButton.click()
   // const textSuccessMsg = await successButton.textContent()

//     await successButton.waitFor({state: "attached"})
//    const textSuccessMsg = await successButton.allTextContents()

  //  expect(textSuccessMsg).toContain("Data loaded with AJAX get request.")

  await expect(successButton).toHaveText("Data loaded with AJAX get request.", {timeout:20000})

})

// Alternative waits

test('alternative waits', async({page})=>{

    const successButton = page.locator('.bg-success')

    //1. wait for element
    await page.waitForSelector('.bg-success')

    //2. wait for particular response
   await page.waitForResponse('http://uitestingplayground.com/ajax')


    //3. wait for network calls to be completed (NOT RECOMMENDED)
    await page.waitForLoadState('networkidle')

    const textSuccessMsg = await successButton.allTextContents() // metoda allTextContents() nu are auto-waiting time implementat
    expect(textSuccessMsg).toContain("Data loaded with AJAX get request.")


})


// Timeouts
test('timeouts', async({page}) => {

    const successButton = page.locator('.bg-success')
    await successButton.click()


})