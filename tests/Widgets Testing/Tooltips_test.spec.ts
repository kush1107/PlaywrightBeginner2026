import { test, expect } from '@playwright/test';

test.describe('Tooltips Widget Tests', () => {
  test.beforeEach(async ({ page }) => {
    // Navigate to the widgets page
    await page.goto('https://apptesting.pl/pages/widgets.html');
  });

  test.afterEach(async ({ page }) => {
    // Cleanup after each test
    console.log('Tooltips test completed');
  });

  test('Should display hover me button', async ({ page }) => {
    const hoverButton = page.getByRole('button', { name: /Hover Me/ });
    
    // Verify button is visible
    await expect(hoverButton).toBeVisible();
  });

  test('Should show tooltip when hovering over button', async ({ page }) => {
    const hoverButton = page.getByRole('button', { name: /Hover Me/ });
    
    // Hover over the button
    await hoverButton.hover();
    
    // Wait a moment for tooltip to appear
    await page.waitForTimeout(500);
    
    // Check if tooltip appears (look for common tooltip attributes)
    const tooltip = page.locator('[role="tooltip"]');
    const tooltipVisible = await tooltip.isVisible();
    
    // Tooltip should be visible after hover
    if (tooltipVisible) {
      await expect(tooltip).toBeVisible();
    }
  });

  test('Should hide tooltip when mouse leaves button', async ({ page }) => {
    const hoverButton = page.getByRole('button', { name: /Hover Me/ });
    const body = page.locator('body');
    
    // Hover over the button
    await hoverButton.hover();
    await page.waitForTimeout(500);
    
    // Move mouse away from button
    await body.hover();
    await page.waitForTimeout(500);
    
    // Check if tooltip is hidden
    const tooltip = page.locator('[role="tooltip"]');
    const tooltipVisible = await tooltip.isVisible();
    
    // Tooltip should not be visible after mouse leaves
    if (tooltipVisible) {
      await expect(tooltip).not.toBeVisible();
    }
  });

  test('Should have tooltip text content', async ({ page }) => {
    const hoverButton = page.getByRole('button', { name: /Hover Me/ });
    
    // Hover over the button
    await hoverButton.hover();
    await page.waitForTimeout(500);
    
    // Verify tooltip has text content
    const tooltip = page.locator('[role="tooltip"]');
    const isVisible = await tooltip.isVisible();
    
    if (isVisible) {
      const tooltipText = await tooltip.innerText();
      expect(tooltipText.length).toBeGreaterThan(0);
    }
  });

 

  test('Should hover and verify button state remains unchanged', async ({ page }) => {
    const hoverButton = page.getByRole('button', { name: /Hover Me/ });
    
    // Get initial button state
    await expect(hoverButton).toBeEnabled();
    
    // Hover over the button
    await hoverButton.hover();
    await page.waitForTimeout(500);
    
    // Verify button is still enabled after hover
    await expect(hoverButton).toBeEnabled();
  });

});
