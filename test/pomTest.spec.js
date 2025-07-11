import {test , expect} from '@playwright/test';
import { LoginPage } from '../pages/Login_class';

test('test', async({page})=>
{
//Login
const login =new LoginPage(page);
await login.gotoLoginPage();
await login.login('gorakh@ebpearls.com.au', 'Password@1');
await page.waitForTimeout(5000);
})