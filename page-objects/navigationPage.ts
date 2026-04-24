import {  Page } from "@playwright/test"
import { HelperBase } from "./helperBase"
 
export class NavigationPage extends HelperBase{ // keywordul export face clasa vizibila in alte fisiere .ts
   
    constructor (page: Page) {
        super(page)

    }


    //generare de metode care acceseaza paginile din UI
    async formLayoutsPage(){
        await this.selectGroupMenuItem('Forms')
        await this.page.getByText('Form Layouts').click()
        await this.waitForNumberOfSeconds(2)
    }

    async datePickerPage() {
        await this.selectGroupMenuItem('Forms')
        await this.page.getByText('Datepicker').click()
        await this.waitForNumberOfSeconds(2)

    }

    async smartTablePage(){
        await this.selectGroupMenuItem('Tables & Data')
        await this.page.getByText(' Smart Table ').click()
        await this.waitForNumberOfSeconds(2)


    }

    async toastrPage() {
        await this.selectGroupMenuItem('Modal & Overlays')
        await this.page.getByText('Toastr').click()
        


    }

    async tooltipPage() {
       await this.selectGroupMenuItem('Modal & Overlays')
        await this.page.getByText('Tooltip').click()
        

    }


    //metoda verifica daca meniul principal e collapsed sau nu
    private async selectGroupMenuItem(groupItemTitle: string) {
        const groupMenuItem =this.page.getByTitle(groupItemTitle) //selectam titlul paginii
        const expandedState = await groupMenuItem.getAttribute('aria-expanded') // expandedState= daca dropdown-ul e deschis sau nu
        if(expandedState == "false") //daca dropdown-ul nu e deschis, atunci faci click pe titlul paginii
            await groupMenuItem.click()

    }
}