import {Page,Locator} from "@playwright/test"

export class MyLeadPage{

    page:Page;
    createLeadLink:Locator;

    constructor(page:Page){
        this.page=page;
        this.createLeadLink=this.page.locator(`//a[contains(text(),"Create Lead")]`);
    }

    async clickCreateLink(){
        await this.createLeadLink.click();
    }
}