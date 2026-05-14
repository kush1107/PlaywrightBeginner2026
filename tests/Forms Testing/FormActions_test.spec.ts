import { test, expect } from '@playwright/test';

test('Submit form action', async ({ page }) => {
  await page.goto('https://apptesting.pl/pages/forms.html');

  await page.getByLabel('Full Name').fill('John Doe');
  await page.locator('#submit-email').fill('john@example.com');
  await page.getByPlaceholder('Your message...', { exact: true }).fill('Hello from Playwright');
  await page.getByLabel('I agree to the terms and conditions').check();

  await page.getByRole('button', { name: 'Submit Form' }).click();

  await expect(page.locator('text=John Doe')).toBeVisible();
  await expect(page.locator('text=john@example.com')).toBeVisible();
});

test('Reset form action', async ({ page }) => {
  await page.goto('https://apptesting.pl/pages/forms.html');

  await page.getByLabel('Full Name').fill('Jane Doe');
  await page.locator('#submit-email').fill('jane@example.com');
  await page.getByPlaceholder('Your message...', { exact: true }).fill('Reset test');
  await page.getByLabel('I agree to the terms and conditions').check();

  await page.getByRole('button', { name: 'Reset Form' }).click();

  await expect(page.getByLabel('Full Name')).toHaveValue('');
  await expect(page.locator('#submit-email')).toHaveValue('');
  await expect(page.getByPlaceholder('Your message...', { exact: true })).toHaveValue('');
  await expect(page.getByLabel('I agree to the terms and conditions')).not.toBeChecked();
});

test('Clear output action', async ({ page }) => {
  await page.goto('https://apptesting.pl/pages/forms.html');

  await page.getByLabel('Full Name').fill('Clear Test');
  await page.locator('#submit-email').fill('clear@example.com');
  await page.getByPlaceholder('Your message...', { exact: true }).fill('Clear output test');
  await page.getByLabel('I agree to the terms and conditions').check();

  await page.getByRole('button', { name: 'Submit Form' }).click();
  await expect(page.locator('text=Clear Test')).toBeVisible();

  await page.getByRole('button', { name: 'Clear Output' }).click();
  await expect(page.locator('text=Clear Test')).toHaveCount(0);
});