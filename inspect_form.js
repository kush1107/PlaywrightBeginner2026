const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto('https://apptesting.pl/pages/forms.html');
  const buttons = await page.$$eval('button', els => els.map(e => e.textContent.trim()));
  const labels = await page.$$eval('label', els => els.map(e => e.textContent.trim()));
  const output = await page.$('#output') ? await page.$eval('#output', e => e.textContent.trim()) : 'NO_OUTPUT';
  console.log('BUTTONS:' + JSON.stringify(buttons));
  console.log('LABELS:' + JSON.stringify(labels));
  console.log('OUTPUT:' + output);
  await browser.close();
})();
