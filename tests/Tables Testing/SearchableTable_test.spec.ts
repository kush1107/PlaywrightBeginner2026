import { test, expect } from '@playwright/test';

test.describe('Searchable Table Tests', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://apptesting.pl/pages/tables.html');
  });

  test.afterEach(async ({ page }) => {
    console.log('Searchable Table test completed');
  });

  test('should filter table rows based on search input', async ({ page }) => {
    const searchInput = page.getByPlaceholder('Search...');
    await searchInput.fill('Laptop');

    const searchableSection = page.locator('section', { has: page.getByRole('heading', { name: 'Searchable Table' }) });
    const filteredRows = searchableSection.locator('table').locator('tbody tr', { hasText: 'Laptop' });

    await expect(filteredRows).toHaveCount(1);
    const firstRow = filteredRows.first();
    await expect(firstRow).toContainText('Laptop');
    await expect(firstRow).toContainText('Electronics');
    await expect(firstRow).toContainText('$999');
  });
});
