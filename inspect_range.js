const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto('https://apptesting.pl/pages/forms.html');
  const el = await page.$('input[type=range]');
  if (!el) {
    console.log('NO_RANGE');
    await browser.close();
    return;
  }
  const attrs = await page.evaluate(e => ({
    id: e.id,
    name: e.name,
    value: e.value,
    min: e.min,
    max: e.max,
    type: e.type,
    outerHTML: e.outerHTML
  }), el);
  console.log(JSON.stringify(attrs, null, 2));
  await browser.close();
})();
