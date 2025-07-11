//const {test , expect} = require('@playwright/test') //loading test and expect module
import {test ,expect} from '@playwright/test'; 
// const{hello , helloworld} = require('./demo/hello') 
// // import { hello,helloworld } from './demo/hello';

// console.log(hello());
// console.log(helloworld());

test('launch application' , async({page})=>
{
      await page.goto('https://google.com');
      await expect(page).toHaveTitle('Google'); 
})