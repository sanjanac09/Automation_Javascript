import {test , expect} from '@playwright/test' ;

exports.LoginPage = 
class LoginPage
{
    constructor(page)
    {
        this.page=page;
        this.username = '#outlined-adornment-email-login';
        this.password = '#outlined-adornment-password-login';
        this.loginButton = '//button[normalize-space()=\'Sign in now\']';
        this.dashboard = '//h2[normalize-space()=\'Dashboard\']';
    }
       async  gotoLoginPage(){
        await this.page.goto('https://stage-cms.bahah.com.au/');
       }

       async login(username , password)
       {
        await this.page.locator(this.username).fill(username);
        await this.page.locator(this.password).fill(password);
        await this.page.locator(this.loginButton).click();
        await expect(this.page.locator(this.dashboard)).toBeVisible();
       }
}