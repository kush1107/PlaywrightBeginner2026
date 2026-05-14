import { test, expect } from '@playwright/test';

test('Automate Input States section', async ({ page }) => {
  await page.goto('https://apptesting.pl/pages/forms.html');

  const disabledInput = page.getByLabel('Disabled Input');
  await disabledInput.scrollIntoViewIfNeeded();
  await expect(disabledInput).toBeDisabled();

  const readonlyInput = page.getByLabel('Readonly Input');
  await expect(readonlyInput).toHaveAttribute('readonly', '');

  const requiredInput = page.getByLabel(/Required Input/i);
  await requiredInput.fill('Valid Value');
  await expect(requiredInput).toHaveValue('Valid Value');

  const patternInput = page.getByLabel(/Pattern Input/i);
  await patternInput.fill('LettersOnly');
  await expect(patternInput).toHaveValue('LettersOnly');
});