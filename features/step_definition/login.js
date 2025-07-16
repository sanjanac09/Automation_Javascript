import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import browser from '../support/browser.js';
import {page} from '../support/browser.js';
const { launchBrowser, closeBrowser, getPage } = browser;  // Destructure manually


Given('I am on the login page', { timeout: 100000 }, async () => { 
  await launchBrowser(); //launching browser
 await page.goto('https://stage-cms.bahah.com.au/login', { timeout: 100000 }); //navigates to the login page and sets timeout 100 seconds
});
  
//entering valid email
When('I enter my email', async function(){
  await page.fill('#outlined-adornment-email-login', 'gorakh@ebpearls.com.au'); //filling email using id locator
});

//for invalid login
//entering invalid email
When('I enter my invalid email', { timeout: 100000 } , async () => {
  
  await page.fill('#outlined-adornment-email-login', 'gorebpearls.com.au')});
 
//leaving email empty} 
When('I leave email field empty', async function(){
  
  await page.fill('#outlined-adornment-email-login', '');
});

//entering valid password 
When('I enter my password', async function() {
  
  await page.fill('#outlined-adornment-password-login', 'Password@1'); //filling password using password locator
});

//empty password field 
When('I leave passworld field empty', async function() {
  
  await page.fill('#outlined-adornment-password-login', '');
});

//wrong password 
When('I enter wrong password', async function()
{
 const page=getPage();
 await page.fill('#outlined-adornment-password-login','abcd123');
});

//click login button
When('I click the login button', async function() {
  await page.click('button[type="submit"]');
});

Then('I should see the dashboard',{ timeout: 15000 }, async function() {
  
  await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();
  await page.waitForTimeout(5000);
  await closeBrowser();
});
//verifying the error message is displayed or not
Then('I should see the error message', { timeout: 15000 },async function() {
  
  await expect(page.getByText('Email must be a valid email')).toBeVisible();
  await page.waitForTimeout(5000); //wait time is set to 5 sec
  await closeBrowser();
});

// verifying error message for empty email is displayed or not 
Then('I should see the error message for email', { timeout: 15000 }, async function() {
  
  await expect(page.getByText('Email is a required field')).toBeVisible();
  await page.waitForTimeout(5000); //wait time is set to 5 sec
  await closeBrowser();
});

// verifying error message for empty password is displayed or not 
Then('I should see the error message for password', { timeout: 15000 }, async function() {
  
  await expect(page.getByText('Password is a required field')).toBeVisible();
  await page.waitForTimeout(5000); //wait time is set to 5 sec
  await closeBrowser();
});

// verifying error message for empty email and password is displayed or not 
Then('I should see error messages for email and password', { timeout: 15000 }, async function() {
  await expect(page.getByText('Email is a required field')).toBeVisible();
  await expect(page.getByText('Password is a required field')).toBeVisible();
  await page.waitForTimeout(5000); //wait time is set to 5 sec
   await closeBrowser();
});

//verifying error message for wrong password 
Then('I should see error message',{timeout:15000},async function () {
   const errorMessage = page.locator('[role="alert"]', { hasText: "Username or Password doesn't match" }).first();
   //waits until the text "Username or Password doesn\'t match" appears 
   await expect(errorMessage).toBeVisible({ timeout: 5000 }); 
   await page.waitForTimeout(5000);
    await closeBrowser();
})
