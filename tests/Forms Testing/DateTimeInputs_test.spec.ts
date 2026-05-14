import { test, expect } from '@playwright/test';

test('Automate Date and Time Inputs section', async ({ page }) => {
  await page.goto('https://apptesting.pl/pages/forms.html');

  const datePicker = page.getByLabel('Date Picker');
  await datePicker.scrollIntoViewIfNeeded();
  await datePicker.fill('2026-04-20');
  await expect(datePicker).toHaveValue('2026-04-20');

  const timePicker = page.getByLabel('Time Picker', { exact: true });
  await timePicker.fill('12:34');
  await expect(timePicker).toHaveValue('12:34');

  const dateTimePicker = page.getByLabel('DateTime Picker');
  await dateTimePicker.fill('2026-04-20T12:34');
  await expect(dateTimePicker).toHaveValue('2026-04-20T12:34');

  const monthPicker = page.getByLabel('Month Picker');
  await monthPicker.fill('2026-04');
  await expect(monthPicker).toHaveValue('2026-04');

  const weekPicker = page.getByLabel('Week Picker');
  await weekPicker.fill('2026-W17');
  await expect(weekPicker).toHaveValue('2026-W17');
});