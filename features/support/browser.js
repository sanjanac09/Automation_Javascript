// features/support/browser.js
import { chromium } from 'playwright';

let browser, context;
let page = null;

export async function launchBrowser() {
  browser = await chromium.launch({ headless: false });
  context = await browser.newContext();
  viewport : null ;
 page = await context.newPage();
}

export async function closeBrowser() {
  await browser.close();
}

export function getPage() {
  return page;
}

export { page }; 
export default { launchBrowser, closeBrowser, getPage };  //Default export
