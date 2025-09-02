import {Given,When ,Then} from "@cucumber/cucumber";
import {launchBrowser} from '../support/browser.js';
import { forgotPassword } from "../../pages/forgotPasswordPage.js";

let link;
Given('I am on the login page of bahah', { timeout: 100000 }, async function () {
    link = new forgotPassword(page);
     await link.gotoLoginPage();  
});

When('I click on the forget password',async function()
{
   await link.forgotPasswordLink();
});

When('I enter email in the email field',{timeout:10000},async function () 
{
    await link.emailfield('sanjana.chaudhary@ebpearls.com');
});

When('I click on send me the link button', {timeout:10000},async function()
{
      await link.ClickButton();
});

Then('I should see Email sent successfully as message',  {timeout:10000}, async function()
{
       await link.verifyToastMessage();
});

