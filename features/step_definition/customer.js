// features/step-definitions/steps.js
import { Given, When, Then } from '@cucumber/cucumber';
import { page } from '../support/browser.js';
import { expect } from '@playwright/test';
import { setDefaultTimeout } from '@cucumber/cucumber';

setDefaultTimeout(60000); // sets timeout for all steps if not overridden


Given('I am already logged in and on the dashboard page',{ timeout: 100000 }, async function () {
  await page.goto('https://stage-cms.bahah.com.au/login', { timeout: 100000 });
  await page.fill('#outlined-adornment-email-login', 'gorakh@ebpearls.com.au');
  await page.fill('#outlined-adornment-password-login', 'Password@1');
  await page.click('button[type="submit"]');
  await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();
});

When('I click on the "Customer" section', async function () {
  await page.click('text=Customers');
});

When('I click on the "Add New" button', async function () {
  await page.click('text=Add new');
});

When('I enter the customer\'s first name', async function () {
  await page.fill('input[placeholder="Enter first name"]', 'sanjana',{ timeout: 100000 });
});

When('I enter the customer\'s last name', async function () {
  await page.fill('input[placeholder=\'Enter last name\']', 'Chaudhary');
});

When('I enter the customer\'s email address', async function () {
  await page.fill('input[placeholder=\'Your Email address\']', 'sanjana_55@gmail.com');
});

When('I enter the customer\'s contact number', async function () {
  await page.fill('input[placeholder=\'Phone\']', '4161702580');
});

When('I upload profile picture', async function () {
  await page.setInputFiles('input#image', 'test/assets/photo.jpeg');
});

When('I click "create new user" button', async function () {
  const button = page.locator('button[type=\'submit\']');

  // Wait until visible
  await button.waitFor({ state: 'visible', timeout: 10000 });

  // Check if enabled
  const isEnabled = await button.isEnabled();
  if (!isEnabled) {
    throw new Error('Submit button is not enabled');
  }

  // Scroll into view and wait a bit
  await button.scrollIntoViewIfNeeded();
  await page.waitForTimeout(500);

  await button.click();
});


Then('I should see the new user added to the customer list', async function () {
 // const toast = page.locator('[role="alert"]'); // or use actual toast selector
 // await toast.waitFor({ timeout: 10000 });

  //const message = await toast.innerText();
 // expect(message).toContain('User created successfully');

  await expect(page).toHaveURL('https://stage-cms.bahah.com.au/app-user/list',{ timeout: 10000 });
  await page.waitForTimeout(3000);

});

