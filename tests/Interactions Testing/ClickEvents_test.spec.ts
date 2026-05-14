import { test, expect } from '@playwright/test';

test.describe('Click Events Tests', () => {
  test.beforeEach(async ({ page }) => {
    // Navigate to the interactions page
    await page.goto('https://apptesting.pl/pages/interactions.html');
  });

  test('Should Click Events', async ({ page }) => {
    // Locators using priority-based approach:
    // 1. getByText for readable text (highest priority for this case)
    const singleClickButton = page.getByText('Click Me', { exact: true });
    await singleClickButton.click();

    const doubleClickButton = page.getByText('Double-click this area', { exact: true });
    await doubleClickButton.dblclick();
    const rightClickButton = page.getByText('Right-click this area', { exact: true });
    await rightClickButton.click({ button: 'right' });
   
    });
});
