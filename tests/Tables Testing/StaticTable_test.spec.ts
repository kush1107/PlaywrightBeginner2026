import { test, expect } from '@playwright/test';

test.describe('Static Table Tests', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://apptesting.pl/pages/tables.html');
  });

  test.afterEach(async ({ page }) => {
    console.log('Static Table test completed');
  });

  test('should display the static table headers', async ({ page }) => {
    const headers = page.locator('table').nth(0).locator('th');
    await expect(headers).toHaveText(['ID', 'Name', 'Email', 'Status']);
  });

  test('should display all static rows', async ({ page }) => {
    const table = page.locator('table').first();
    const rows = table.locator('tbody tr');
    await expect(rows).toHaveCount(3);

    await expect(rows.nth(0).locator('td').nth(0)).toHaveText('1');
    await expect(rows.nth(0).locator('td').nth(1)).toHaveText('John Doe');
    await expect(rows.nth(0).locator('td').nth(2)).toHaveText('john@example.com');
    await expect(rows.nth(0).locator('td').nth(3)).toHaveText('Active');

    await expect(rows.nth(1).locator('td').nth(0)).toHaveText('2');
    await expect(rows.nth(1).locator('td').nth(1)).toHaveText('Jane Smith');
    await expect(rows.nth(1).locator('td').nth(2)).toHaveText('jane@example.com');
    await expect(rows.nth(1).locator('td').nth(3)).toHaveText('Pending');

    await expect(rows.nth(2).locator('td').nth(0)).toHaveText('3');
    await expect(rows.nth(2).locator('td').nth(1)).toHaveText('Bob Wilson');
    await expect(rows.nth(2).locator('td').nth(2)).toHaveText('bob@example.com');
    await expect(rows.nth(2).locator('td').nth(3)).toHaveText('Inactive');
  });

  test('should verify status labels in static table', async ({ page }) => {
    const statusCells = page.locator('table').nth(0).locator('tbody tr td:nth-child(4)');
    await expect(statusCells.nth(0)).toHaveText('Active');
    await expect(statusCells.nth(1)).toHaveText('Pending');
    await expect(statusCells.nth(2)).toHaveText('Inactive');
  });
});
