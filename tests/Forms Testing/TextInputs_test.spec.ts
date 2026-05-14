import { test, expect } from '@playwright/test';

test('Automate text inputs in first section', async ({ page }) => {
  // Navigate to the forms page
  await page.goto('https://apptesting.pl/pages/forms.html');

  // Fill text inputs in the first section (Text Inputs) using different locators by priority
  await page.getByRole('textbox', { name: 'Text Input' }).fill('Sample Text');
  await page.getByRole('textbox', { name: 'Email Input' }).fill('sample@example.com');
  await page.getByRole('textbox', { name: 'Password Input' }).fill('password123');
  await page.getByRole('spinbutton', { name: 'Number Input' }).fill('42');
  await page.getByRole('textbox', { name: 'Phone Input' }).fill('+1234567890');
  await page.getByRole('textbox', { name: 'URL Input' }).fill('https://example.com');
});