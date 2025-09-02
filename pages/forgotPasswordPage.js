import { expect } from "@playwright/test";

export class forgotPassword
{
    constructor(page)
    {
        this.page = page
        //locators 
        this.forgotPassword = page.locator('[href="/forgot"]');
        this.email = page.locator('input[placeholder="Enter your email"]');
        this.button = page.locator('button[type="submit"]');
        this.toastMessage = page.getByText('Email sent successfully')
    }
    async gotoLoginPage()
    {
      await this.page.goto('https://stage-cms.bahah.com.au/login', { timeout: 100000 })
    }
    //clicks the forgot Password link on the bahah page
    async forgotPasswordLink()
    {
      await this.forgotPassword.click();
    }
    //entering the email input the email field
    async emailfield(email)
    {
        await this.email.fill(email);
    }
    //clicks the send me link button 
    async ClickButton()
    {
        await this.button.click();
    }
    //verify if toast message is visible or not 
    async verifyToastMessage()
    {
        await this.toastMessage.waitFor({state:'visible' , timeout:10000});
    }
}