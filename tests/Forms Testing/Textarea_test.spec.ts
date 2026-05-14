import { test, expect } from '@playwright/test';

test('Automate text area', async ({ page }) => {
  // Navigate to the forms page
  await page.goto('https://apptesting.pl/pages/forms.html');

  // Fill text area
  await page.getByPlaceholder('Enter your message here...', { exact: true })
  .fill('This is a sample message for testing the text area input.');

  // Optionally, you can add an assertion to verify that the text area has been filled correctly
  await expect(page.getByPlaceholder('Enter your message here...', { exact: true }))
  .toHaveValue('This is a sample message for testing the text area input.');
});
  
