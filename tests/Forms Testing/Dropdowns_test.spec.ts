import { test, expect } from '@playwright/test';

test('Automate dropdown section', async ({ page }) => {
  // Navigate to the forms page
  await page.goto('https://apptesting.pl/pages/forms.html');

  // Automate the single select dropdown
  const singleSelect = page.getByLabel('Single Select');
  await singleSelect.scrollIntoViewIfNeeded();
  await singleSelect.selectOption({ label: 'Option 2' });
  await expect(singleSelect).toHaveValue('option2');

  // Automate the multi-select dropdown
  const multiSelect = page.getByLabel('Multi Select (Ctrl+Click)');
  await multiSelect.selectOption([{ label: 'Item 1' }, { label: 'Item 3' }]);
  await expect(multiSelect.locator('option:checked')).toHaveText(['Item 1', 'Item 3']);
});