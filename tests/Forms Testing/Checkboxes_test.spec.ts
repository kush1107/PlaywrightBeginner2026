import { test, expect } from '@playwright/test';

test('Automate checkboxes section', async ({ page }) => {
  // Navigate to the forms page
  await page.goto('https://apptesting.pl/pages/forms.html');

  // Automate checkboxes using locators by priority
  await page.getByRole('checkbox', { name: 'Option 1' }).check();
  await page.getByRole('checkbox', { name: 'Option 2' }).check();
  await page.getByRole('checkbox', { name: 'Option 3 (Pre-checked)' }).uncheck();

  // Verify the disabled checkbox
  await expect(page.getByRole('checkbox', { name: 'Disabled Option' })).toBeDisabled();
});