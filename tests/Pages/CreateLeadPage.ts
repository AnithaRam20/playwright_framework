import {Page,Locator} from "@playwright/test"

export class CreateLeadPage{
    page:Page;
    companyName:Locator;
    firstName:Locator;
    lastName:Locator;
    createLeadButton:Locator;

    constructor(page:Page){
        this.page=page;
        this.companyName=this.page.locator("#createLeadForm_companyName");
        this.firstName=this.page.locator("#createLeadForm_firstName");
        this.lastName=this.page.locator("#createLeadForm_lastName");
        this.createLeadButton=this.page.locator(`//input[@name="submitButton"]`)
    }

    async clickCreateLeadButton(){
        await this.companyName.fill("TestLeaf");
        await this.firstName.fill("Anitha");
        await this.lastName.fill("Ram");
        await this.createLeadButton.click();
    }
}