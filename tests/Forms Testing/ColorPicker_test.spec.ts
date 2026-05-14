import { test, expect } from '@playwright/test';

test('Automate Color Picker section', async ({ page }) => {
  await page.goto('https://apptesting.pl/pages/forms.html');

  const colorPicker = page.getByLabel('Select a color');
  await colorPicker.scrollIntoViewIfNeeded();
  await colorPicker.fill('#ff0000');
  await expect(colorPicker).toHaveValue('#ff0000');
});