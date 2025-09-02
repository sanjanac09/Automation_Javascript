import { expect } from "@playwright/test";

export class hairstylistpage
{
constructor (page)
{
  this.page = page;
   //here are the locators for login page 
     this.emailInput = page.locator('input[placeholder="Enter your email"]');
     this.password = page.locator('input[placeholder="Password"]');
     this.loginButton = page.locator('button[type="submit"]');
     this.dashboardHeading =page.getByRole('heading', { name: 'Dashboard' });

   //here are the locators to add new user
     this.hairstylist = page.locator('a[href="/hairdressers-beauticians/list"]');
     this.moreOptionsButton = page.locator('//tbody/tr[1]/td[6]//button');
     this.editOption = page.getByRole('menuitem', { name: 'Edit' });
     this.firstnamefield = page.locator('input[placeholder="Enter first name"]');
     this.lastnamefield = page.locator('input[placeholder="Enter last name"]');
     this.aboutyou=page.getByRole('textbox', { name: 'Enter about you' });
     this.saveChangesButton = page.getByRole('button', { name: 'Save Changes' });
     this.firstNameError = page.locator('text=First name is a required field');
     this.lastNameError = page.locator('text=Last name is a required field');
     this.aboutYouError = page.locator('text=About you is a required field');
   
     this.delete = page.locator ('input[data-testid="DeleteOutlineIcon"]');
    //  this.ToastMessage = page.locator('text=Cannot delete a wall picture which is checked for wall picture.'); 
    
}
   //navigates to the following url
    async gotoLoginPage()
    {
      await this.page.goto('https://stage-cms.bahah.com.au/login', { timeout: 100000 })
    }
      //enter email in the email input field
    async enterInput(email,password)
    {
      await this.emailInput.fill(email);//adds email in the email field
      await this.password.fill(password); //adds password in the password field
      await this.loginButton.click();    //click on Sign in Now button 
    }
    //navigates to the dashboard page 
    async dashboard()
    {
      await this.page.waitForURL('https://stage-cms.bahah.com.au/dashboard',{timeout:5000});
      await expect(this.dashboardHeading).toBeVisible();
   }
    //naviagtes to the admin users section while clicking 
    async gotoHairstylistSection()
    {
        await this.hairstylist.click();
    }
    //click on the menuoptions
    async menuIcon()
    {
         await this.moreOptionsButton.click();
    }
    //click on the menuoptions
    async editbutton()
    {
         await this.editOption.click();
    }
    //clears the fields
    async clearfields()
    {
    // Clear First Name
    await this.firstnamefield.waitFor({ state: 'visible', timeout: 5000 });
    await this.firstnamefield.scrollIntoViewIfNeeded();
    await this.firstnamefield.fill('');

    // Clear Last Name
     await this.lastnamefield.waitFor({ state: 'visible', timeout: 5000 });
       await this.lastnamefield.click(); // focus on Last Name
     await this.lastnamefield.fill(''); 
    // Clear About You
   // About You
     await this.aboutyou.scrollIntoViewIfNeeded();
     await this.aboutyou.waitFor({ state: 'visible', timeout: 15000 });
     await this.aboutyou.click();
     await this.aboutyou.fill('');
    }
     //clicks on the submit form button
     async SaveButton()
     {
        await this.saveChangesButton.click();
     }
     //displays error messages
    async errorMessages()
    {
      await expect(this.firstNameError).toBeVisible(); //error message for the firstname
      await expect(this.lastNameError).toBeVisible(); //error message for the lastname
      await expect(this.aboutYouError).toBeVisible(); //error message for the about you 
    }
    // async clickDelete()
    // {
    //   await this.delete.click();
      
    // }
}
