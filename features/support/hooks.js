import { Before, After, setDefaultTimeout } from '@cucumber/cucumber';
import { launchBrowser, closeBrowser } from './browser.js';

setDefaultTimeout(40000); // global step timeout

Before(async () => {
  await launchBrowser();
});

After(async () => {
  await closeBrowser();
});
