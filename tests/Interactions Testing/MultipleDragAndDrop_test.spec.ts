import { test, expect } from '@playwright/test';

test.describe('Drag and Drop Tests', () => {
    test.beforeEach(async ({ page }) => {
    // Navigate to the interactions page
    await page.goto('https://apptesting.pl/pages/interactions.html');
  });

    test('Should drag multiple items to drop zone', async ({ page }) => {
    // Locators for multiple draggable items
    const item1 = page.getByText('Item 1', { exact: true });
    const item2 = page.getByText('Item 2', { exact: true });
    const item3 = page.getByText('Item 3', { exact: true });
    const multiDropZone = page.locator('#multi-drop-zone');

    // Drag Item 1 to drop zone
    await item1.dragTo(multiDropZone);
    await expect(page.getByText('Dropped: Item 1', { exact: true })).toBeVisible();
    // Drag Item 2 to drop zone
    await item2.dragTo(multiDropZone);
   await expect(page.getByText('Dropped: Item 2', { exact: true })).toBeVisible();
    // Drag Item 3 to drop zone
    await item3.dragTo(multiDropZone);
    await expect(page.getByText('Dropped: Item 3', { exact: true })).toBeVisible();
    
  });

  });