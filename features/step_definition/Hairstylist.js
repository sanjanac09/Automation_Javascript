import { Given, When , Then } from "@cucumber/cucumber";
import {launchBrowser} from '../support/browser.js';
import { hairstylistpage } from "../../pages/hairstylistPaga.js";

let  Hairstylist ;
Given('I am logged in and on the dashboard page of bahah.',{ timeout: 100000 }, async function () {
 const page = await launchBrowser(); // make sure page exists
 Hairstylist = new hairstylistpage(page);
  await Hairstylist.gotoLoginPage();
  await Hairstylist.enterInput('gorakh@ebpearls.com.au','Password@1');
  await Hairstylist.dashboard();
  
});

When('I click on the "Hairstylist" tab',async function(){
  await Hairstylist.gotoHairstylistSection();
});

When('I click on the Options icon',async function () {
  await Hairstylist.menuIcon();
})

When('I click on the edit Option',async function()
{
  await Hairstylist.editbutton();
})

 When('I clear all required fields',async function()
{
  await Hairstylist.clearfields();
})

When('I click on the save changes button',async function()
{
  await Hairstylist.SaveButton();
})

Then('I should see  a error messages',async function()
{
  await Hairstylist.errorMessages();
})