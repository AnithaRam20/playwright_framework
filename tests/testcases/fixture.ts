import {test as base} from "@playwright/test"

import { LoginPage} from "../Pages/LoginPage";
import { WelcomePage } from "../Pages/WelcomePage";
import { MyHomePage} from "../Pages/MyHomePage";

type MyFixture={
    MyHomePage:MyHomePage;
}

export const test=base.extend<MyFixture>({MyHomePage:async({page},use)=>{

    //load the url
   await page.goto("https://leaftaps.com/opentaps/control/main");

   //Create the object for LoginPage
   let loginObj=new LoginPage(page);
   await loginObj.login();

   //Create the object for WelcomePage
   let welcomeObj=new WelcomePage(page);
   await welcomeObj.clickcrmsfaLink();

   //Create the object for MyHomePage
   let myHomeObj=new MyHomePage(page);
   
   await use(myHomeObj);


}}

)


