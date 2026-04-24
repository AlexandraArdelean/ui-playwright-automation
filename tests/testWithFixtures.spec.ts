import { test} from '../test-options'
import {faker} from '@faker-js/faker'




test ('parametrized methods', async({pageManager}) => { //in test am trimis o instanta de page manager din fisirul test-options.ts

    const fullRandomName = faker.person.fullName()
    const randomEmail = `${fullRandomName.replace(' ','')}${faker.number.int(1000)}@test.com`
    await pageManager.onFormLayoutsPage().submitUsingTheGridFormWithCredentialsAndSelectOption(process.env.EMAIL, process.env.PASSWORD, 'Option 1')
    await pageManager.onFormLayoutsPage().submitInlineFormWithNameEmailAndCheckbox(fullRandomName, randomEmail, true)


})