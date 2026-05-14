import { test, expect } from '@playwright/test';

test.describe('Editable Table Tests', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://apptesting.pl/pages/tables.html');
  });

  test.afterEach(async ({ page }) => {
    console.log('Editable Table test completed');
  });

  test('should display editable table headers', async ({ page }) => {
    const headers = page.locator('table').nth(4).locator('th');
    await expect(headers).toHaveText(['Field', 'Value (Click to edit)']);
  });

  test('should allow clicking editable cell content', async ({ page }) => {
    const editableCell = page.locator('table').nth(4).locator('tbody tr').first().locator('td').nth(1);
    await editableCell.click();
    await expect(editableCell).toBeVisible();
  });

  test('should contain editable values in the table', async ({ page }) => {
    const valueCells = page.locator('table').nth(4).locator('tbody tr td:nth-child(2)');
    await expect(valueCells.nth(0)).toHaveText('John Doe');
    await expect(valueCells.nth(1)).toHaveText('john@example.com');
    await expect(valueCells.nth(2)).toHaveText('+1 234 567 890');
  });
});
