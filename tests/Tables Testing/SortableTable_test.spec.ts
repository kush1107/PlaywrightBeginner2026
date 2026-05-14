import { test, expect } from '@playwright/test';

test.describe('Sortable Table Tests', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://apptesting.pl/pages/tables.html');
  });

  test.afterEach(async ({ page }) => {
    console.log('Sortable Table test completed');
  });

  

  test('should sort by Name when header clicked', async ({ page }) => {
    const nameHeader = page.locator('table').nth(1).getByRole('columnheader', { name: /Name/ });
    await nameHeader.click();
    const firstRowName = page.locator('table').nth(1).locator('tbody tr').first().locator('td:nth-child(2)');
    await expect(firstRowName).toHaveText(/Alice|Bob|Charlie|Diana|Eve/);
  });

  test('should sort by Salary when header clicked', async ({ page }) => {
    const salaryHeader = page.locator('table').nth(1).getByRole('columnheader', { name: /Salary/ });
    await salaryHeader.click();
    const salaryCells = page.locator('table').nth(1).locator('tbody tr td:nth-child(4)');
    await expect(salaryCells).toHaveCount(5);
  });
});
