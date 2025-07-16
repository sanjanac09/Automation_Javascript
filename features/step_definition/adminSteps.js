import { Given, When , Then } from "@cucumber/cucumber";
import {page} from '../support/browser.js';
import { AdminPage } from '../../pages/admin_page.js';

let  adminPage ;
Given('I am already logged in and on the dashboard page of bahah',{ timeout: 100000 }, async function () {
  adminPage = new AdminPage(page);
  await adminPage.gotoLoginPage();
  await adminPage.email('gorakh@ebpearls.com.au');
  await adminPage.enterPassword('Password@1');
  await adminPage.SignInNow(); 
  await adminPage.dashboard();
  
});

When('I click on the "Admin users" section',async function(){
  await adminPage.gotoAdminSection();
});

When('I click on the "Add New user" button',async function()
{
 await adminPage.clickAddNewUser();
});

When('I enter the first name',async function()
{
    await adminPage.enterFirstName('Sanjana');
}
);

When('I enter the last name', async function(){
    await adminPage.enterLastName('Chaudhary');
});

When('I enter the email address', async function()
{
    const randomEmail = `sanjana_${Math.floor(Math.random() * 100000)}@gmail.com`;
    await adminPage.enterEmail(randomEmail);
});

When('I enter the contact number', async function()
{
      const randomNumber = `+61 48${Math.floor(100000 + Math.random() * 899999)}`; // Generates a number like +61 48XXXXXX
      await adminPage.enterContact(randomNumber);
});

When('I click "create new admin" button',async function()
{
   await adminPage.submitForm();
});

Then('I should see the toast message and new user added to the admit list',async function()
{
      await adminPage.verifyToastMessage();
      await adminPage.verifyUserAdded();
});

When ('I click on the profile',async function()
{
  await adminPage.clickProfile();
  
});

When ('I click logout button',async function()
{
  await adminPage.clickLogout();
});

Then('I should navigate to login page',async function()
{
  await adminPage.VerifyLogout();
});
