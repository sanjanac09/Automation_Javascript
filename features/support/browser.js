// features/support/browser.js
import { chromium } from 'playwright';

let browser, context, page;

export async function launchBrowser() {
  browser = await chromium.launch({
    headless: false,
    slowMo: 500 ,
    args: ['--start-maximized']
  });

  context = await browser.newContext({
    viewport: null // ensures full screen
  });

  page = await context.newPage();

  return page;  // <-- Add this line
}

export async function closeBrowser() {
  if (browser) await browser.close();
}

export function getPage() {
  return page;
}

export default { launchBrowser, closeBrowser, getPage };


