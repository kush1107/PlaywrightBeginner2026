import { test, expect } from '@playwright/test';

test('Automate radio buttons section', async ({ page }) => {
  // Navigate to the forms page
  await page.goto('https://apptesting.pl/pages/forms.html');

  // Automate radio buttons using locators by priority
  await page.getByRole('radio', { name: 'Radio 1' }).check();
  await page.getByRole('radio', { name: 'Radio 2' }).check();
  await page.getByRole('radio', { name: 'Radio 3 (Pre-selected)' }).check();

  // Verify the disabled radio
  await expect(page.getByRole('radio', { name: 'Disabled Radio' })).toBeDisabled();
});