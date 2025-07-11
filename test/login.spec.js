import {test,expect} from '@playwright/test';

test('login', async({page})=>
{
     await page.goto('https://stage-cms.bahah.com.au/login') 
     //redirect to baha login page
     await expect(page.getByRole('heading', { name: 'Sign in to your account' })).toBeVisible();
     //checking if 'sign in to your account'  is visible or not
     await page.getByPlaceholder('Enter your email').fill('gorakh@ebpearls.com.au');
     //Filling email into email field
     await page.getByPlaceholder('Password').fill('Password@1');
     //Filling password into password field
     await page.getByRole('button', { name: 'Sign in now' }).click();
    // checking if 'Sign in now' button is avialable and click on the button
     await expect(page).toHaveURL('https://stage-cms.bahah.com.au/dashboard')
     //verifying dashboard url
     await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();
     //checking if dashboard is visible or not 
     await page.waitForTimeout(5000); //page waits for 5 sec 
});


//negative test starts from here 

//For empty email
test('Empty email' , async({page})=>
{
    await page.goto('https://stage-cms.bahah.com.au/login')
    await expect(page.getByRole('heading', {name:'Sign in to your account'})).toBeVisible();

    await page.getByPlaceholder('Password').fill('Password@1')
    await page.getByRole('button',{name:'Sign in now'}).click();
    await page.waitForTimeout(5000);
    await expect(page.getByText('Email is a required field')).toBeVisible();
      //verifying if the text 'Email is a requied field' visible or not 
      await page.waitForTimeout(5000);
}
)


//For empty password 
test('Empty password' , async({page})=>
{
    await page.goto('https://stage-cms.bahah.com.au/login')
    await expect(page.getByRole('heading', {name:'Sign in to your account'})).toBeVisible();

    await page.getByPlaceholder('Enter your email').fill('gorakh@ebpearls.com.au');
    await page.getByRole('button',{name:'Sign in now'}).click();
    await page.waitForTimeout(5000);
    await expect(page.getByText('Password is a required field')).toBeVisible(); 
    //verifying if the text 'Password is a requied field' visible or not 
    await page.waitForTimeout(5000);
}
)

//Empty and password empty
test('Both empty',async({page})=>
{
    await page.goto('https://stage-cms.bahah.com.au/login')
    await expect(page.getByRole('heading',{name:'Sign in to your account'})).toBeVisible();
    await page.getByRole('button',{name:'Sign in now'}).click();
    await page.waitForTimeout(3000); //wait time is set to 3 sec
    await expect(page.getByText('Email is a required field')).toBeVisible();
     //verifing if the 'Email is a required field' visible or not 
    await expect(page.getByText('Password is a required field')).toBeVisible();
      //verifing if the 'Password is a required field' visible or not 
      await page.waitForTimeout(5000);
}
)

// For Password wrong 
test('password wrong',async({page})=>
{
    await page.goto('https://stage-cms.bahah.com.au/login')
    await expect(page.getByRole('heading',{name:'Sign in to your account'})).toBeVisible();
    await page.getByPlaceholder('Enter your email').fill('gorakh@ebpearls.com.au');
    await page.getByPlaceholder('Password').fill('abcde123') //Filling wrong password
    await page.getByRole('button',{name:'Sign in now'}).click();
    await page.waitForSelector('text="Username or Password doesn\'t match"', { timeout: 5000 });
    //waits until the text "Username or Password doesn\'t match" appears 
    await page.waitForTimeout(2000);
}
)
