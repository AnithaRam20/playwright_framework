import {Locator,Page} from "@playwright/test"

export class LoginPage{

    page:Page;
    usernameField:Locator;
    password:Locator;
    loginButton:Locator;

    constructor(page:Page){
        this.page=page;
        this.usernameField=this.page.getByRole("textbox",{name:"Username"});
        this.password=this.page.getByRole("textbox",{name:"Password"})
        this.loginButton=this.page.getByRole("button",{name:"Login"})

    }
    async login(){
        await this.usernameField.fill("Demosalesmanager");
        await this.password.fill("crmsfa");
        await this.loginButton.click();
    }

}