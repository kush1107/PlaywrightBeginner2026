import { test, expect } from '@playwright/test';

test.describe('Drag and Drop Tests', () => {
  test.beforeEach(async ({ page }) => {
    // Navigate to the interactions page
    await page.goto('https://apptesting.pl/pages/interactions.html');
  });

  test('Should drag and drop a single item to drop zone', async ({ page }) => {
    // Locators using priority-based approach:
    // 1. getByText for readable text (highest priority for this case)
    const draggableItem = page.getByText('Drag me!');
    const dropZone = page.getByText('Drop here');

    // Verify elements are visible before dragging
    await expect(draggableItem).toBeVisible();
    await expect(dropZone).toBeVisible();

    // Perform drag and drop
    await draggableItem.dragTo(dropZone);

    // Verify the drag and drop was successful
    // (The exact verification depends on how the app changes after drop)
    await expect(page.getByText('Item " Drag me! " was dropped successfully!')).toBeVisible();
  });


});
