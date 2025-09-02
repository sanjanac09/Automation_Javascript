
import { Given, When, Then } from '@cucumber/cucumber';
import {launchBrowser } from '../support/browser.js';
import { expect } from '@playwright/test';
import { setDefaultTimeout } from '@cucumber/cucumber';

setDefaultTimeout(60000); // sets timeout for all steps if not overridden

//login with valid credentials
Given('I am already logged in and on the dashboard page',{ timeout: 100000 }, async function () {
  await page.goto('https://stage-cms.bahah.com.au/login', { timeout: 100000 });
  await page.fill('#outlined-adornment-email-login', 'gorakh@ebpearls.com.au');
  await page.fill('#outlined-adornment-password-login', 'Password@1');
  await page.click('button[type="submit"]');
  await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();
});
//clcik on customer 
When('I click on the "Customer" section', async function () {
  await page.click('text=Customers');
});

//clcik on add new user button
When('I click on the "Add New" button', async function () {
  await page.click('text=Add new');
});
//customers firstname is entered
When('I enter the customer\'s first name', async function () {
  await page.fill('input[placeholder="Enter first name"]', 'sanjana',{ timeout: 100000 });
});
//customers lastname is entered
When('I enter the customer\'s last name', async function () {
  await page.fill('input[placeholder=\'Enter last name\']', 'Chaudhary');
});
//customers email is entered
When('I enter the customer\'s email address', async function () {
  await page.fill('input[placeholder=\'Your Email address\']', 'sanjana_06@gmail.com'); //email must be chnaged after user is created succefully
});
//customers contact number is entered
When('I enter the customer\'s contact number', async function () {
  await page.fill('input[placeholder=\'Phone\']', '4110066580');
});
// profile picture is uploaded 
When('I upload profile picture', async function () {
  await page.setInputFiles('input#image', 'test/assets/photo.jpeg');
});
//crete new user button is clicked
When('I click "create new user" button', async function () {
  const button = page.locator('button[type="submit"]');
  await button.waitFor({ state: 'visible', timeout: 10000 }); //wait is used for button to be visible and timeout is set to 10000
  if (!(await button.isEnabled())) {  //if button is not enabled error will be thrown
    throw new Error('Submit button is not enabled'); //this error will be shown if button is not enabled
  }
  await button.scrollIntoViewIfNeeded(); //scroll function used to view button
  await page.waitForTimeout(6000); //waits for 6 sec
  await button.click();
  await page.screenshot({ path: 'toast-debug.png' });

});

Then('I should see the success message and new user added to the customer list', async function () {
   // Toast verification after submission
   const successMessage = page.locator('text=User created successfully');
   await expect(successMessage).toBeVisible({ timeout: 5000 });
    // Wait for navigation to the expected URL
   await expect(page).toHaveURL('https://stage-cms.bahah.com.au/app-user/list', { timeout: 15000 });  // Small wait to ensure the page is fully loaded
   // await expect(page).waitForSelector('text=User created successfully');
   await page.waitForTimeout(2000);
});


Then('I should see error message "Profile picture is a required field"', async function () {
   // error message
   const errorMessage = page.locator('text=Profile picture is a required field');
   await expect(errorMessage).toBeVisible({ timeout: 5000 });


   await page.waitForTimeout(2000);
});