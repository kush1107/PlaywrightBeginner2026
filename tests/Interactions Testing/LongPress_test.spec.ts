import { test, expect } from '@playwright/test';

test.describe('Long Press Tests', () => {
  test.beforeEach(async ({ page }) => {
    // Navigate to the interactions page
    await page.goto('https://apptesting.pl/pages/interactions.html');
  });

  test('Should trigger long press after 2 seconds hold', async ({ page }) => {
    
    const pressButton = page.getByText('Press and Hold', { exact: true });

    /// Move directly to element (Playwright handles positioning)
        await pressButton.hover();

        // Hold for 2 seconds
        await page.mouse.down();
        await page.waitForTimeout(2000);
        await page.mouse.up();

    // Verify long press was triggered
    await expect(page.getByText('Long press detected! Held for 2 seconds.', { exact: true })).toBeVisible();
  });


});