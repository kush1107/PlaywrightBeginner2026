import { test, expect } from '@playwright/test';

test.describe('Interactive Slider Tests', () => {
  test.beforeEach(async ({ page }) => {
    // Navigate to the interactions page
    await page.goto('https://apptesting.pl/pages/interactions.html');
  });

  test('Should interact with slider using getByRole locator', async ({ page }) => {
    // Priority 1: getByRole - semantic and accessible
    const slider = page.getByRole('slider', { name: 'Adjust the value (0-100)' });
    await slider.scrollIntoViewIfNeeded();
    const valueDisplay = page.locator('#interactive-slider-value');

    // Verify initial state
    await expect(slider).toBeVisible();
    await expect(valueDisplay).toHaveText('25');

    await page.waitForTimeout(3000); // Adding a small delay to observe the changes in the UI

    // Set slider to different values
    await slider.fill('50');
    await expect(valueDisplay).toHaveText('50');

     await page.waitForTimeout(3000); // Adding a small delay to observe the changes in the UI

    await slider.fill('75');
    await expect(valueDisplay).toHaveText('75');

     await page.waitForTimeout(3000); // Adding a small delay to observe the changes in the UI
  });
});