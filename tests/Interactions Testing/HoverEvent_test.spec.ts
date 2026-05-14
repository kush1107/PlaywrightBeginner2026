import { test, expect } from '@playwright/test';

test.describe('Hover Events Tests', () => {
  test.beforeEach(async ({ page }) => {
    // Navigate to the interactions page
    await page.goto('https://apptesting.pl/pages/interactions.html');
  });

  test('Should trigger hover event using getByText locator', async ({ page }) => {
    // Priority 1: getByText - most readable for elements with clear text
    const hoverArea = page.getByText('Hover over this area');
    const hoverOutput = page.locator('#hover-output');

    // Verify initial state
    await expect(hoverArea).toBeVisible();
    await expect(hoverOutput).toHaveText('');

    // Hover over the area
    await hoverArea.hover();

    // Verify hover event was triggered
    await expect(hoverOutput).toHaveText('Mouse entered the hover area');

    // Move mouse away to trigger mouseleave
    await page.mouse.move(0, 0);
    await expect(hoverOutput).toHaveText('Mouse left the hover area');
  });


});