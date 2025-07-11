import { Before, After, setDefaultTimeout } from '@cucumber/cucumber';
import { launchBrowser, closeBrowser } from './browser.js'; // adjust path as needed

setDefaultTimeout(40000); // optional global step timeout

Before(async () => {
  await launchBrowser();
});

After(async () => {
  await closeBrowser();
});
