

import {test} from "../testcases/fixture"
import {LoginPage} from "../Pages/LoginPage"
import { WelcomePage } from "../Pages/WelcomePage";
import { MyHomePage } from "../Pages/MyHomePage";
import { MyLeadPage } from "../Pages/MyLeadPage";
import { CreateLeadPage } from "../Pages/CreateLeadPage";


test("Verify login button",async({page,MyHomePage})=>{
 

   await MyHomePage.clickLeadslink();

   let myLeadObj=new MyLeadPage(page);
   await myLeadObj.clickCreateLink();

   let createLeadObj=new CreateLeadPage(page);
   await createLeadObj.clickCreateLeadButton();
})
