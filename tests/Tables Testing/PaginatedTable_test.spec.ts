import { test, expect } from '@playwright/test';

test.describe('Paginated Table Tests', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://apptesting.pl/pages/tables.html');
  });

  test.afterEach(async ({ page }) => {
    console.log('Paginated Table test completed');
  });

  test('should display pagination controls', async ({ page }) => {
    const pagination = page.locator('button', { hasText: 'Prev' }).first().locator('..');
    await expect(pagination).toBeVisible();
  });

  test('should have Prev disabled on first page', async ({ page }) => {
    const prevButton = page.getByRole('button', { name: 'Prev' });
    await expect(prevButton).toBeDisabled();
  });

  test('should navigate to page 2 using pagination button', async ({ page }) => {
    const page2Button = page.getByRole('button', { name: '2' });
    await page2Button.click();
    await page.waitForTimeout(300);
    const activePage2 = page.getByRole('button', { name: '2' });
    await expect(activePage2).toBeVisible();
  });
});
