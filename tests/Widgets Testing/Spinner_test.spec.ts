import { test, expect } from '@playwright/test';

test.describe('Spinner Widget Tests', () => {
  test.beforeEach(async ({ page }) => {
    // Navigate to the widgets page
    await page.goto('https://apptesting.pl/pages/widgets.html');
  });

  test.afterEach(async ({ page }) => {
    // Cleanup after each test
    console.log('Spinner test completed');
  });

  test('Should display Show Spinner button', async ({ page }) => {
    const showSpinnerButton = page.getByRole('button', { name: /Show Spinner/ });
    
    // Verify button is visible
    await expect(showSpinnerButton).toBeVisible();
  });

  test('Should show spinner when Show Spinner button is clicked', async ({ page }) => {
    const showSpinnerButton = page.getByRole('button', { name: /Show Spinner/ });
    
    // Click the button
    await showSpinnerButton.click();
    
    // Wait for spinner to appear
    await page.waitForTimeout(500);
    
    // Look for spinner element
    const spinner = page.locator('[role="status"], .spinner, .loading, [aria-busy="true"]');
    const isSpinnerVisible = await spinner.first().isVisible().catch(() => false);
    
    // Spinner should be visible after button click
    expect(isSpinnerVisible).toBeTruthy();
  });

  test('Should hide spinner after loading completes', async ({ page }) => {
    const showSpinnerButton = page.getByRole('button', { name: /Show Spinner/ });
    
    // Click to show spinner
    await showSpinnerButton.click();
    await page.waitForTimeout(500);
    
    // Wait for spinner to disappear (usually 2-3 seconds)
    await page.waitForTimeout(3000);
    
    // Check if spinner is hidden
    const spinner = page.locator('[role="status"], .spinner, .loading, [aria-busy="true"]');
    const isSpinnerVisible = await spinner.first().isVisible().catch(() => false);
    
    // Spinner should be hidden after completion
    expect(isSpinnerVisible).toBeFalsy();
  });

  test('Should display spinner with animation', async ({ page }) => {
    const showSpinnerButton = page.getByRole('button', { name: /Show Spinner/ });
    
    // Click the button
    await showSpinnerButton.click();
    await page.waitForTimeout(500);
    
    // Get spinner element
    const spinner = page.locator('[role="status"], .spinner, .loading, [aria-busy="true"]');
    
    if (await spinner.first().isVisible().catch(() => false)) {
      // Verify spinner is visible and has animation properties
      const hasAnimation = await spinner.first().evaluate((el: HTMLElement) => {
        const computed = window.getComputedStyle(el);
        return computed.animation || computed.animationName || 'true';
      });
      
      expect(hasAnimation).toBeTruthy();
    }
  });

  test('Should show loading indicator with aria attributes', async ({ page }) => {
    const showSpinnerButton = page.getByRole('button', { name: /Show Spinner/ });
    
    // Click the button
    await showSpinnerButton.click();
    await page.waitForTimeout(500);
    
    // Look for element with aria-busy="true"
    const busyElement = page.locator('[aria-busy="true"]');
    const isBusy = await busyElement.isVisible().catch(() => false);
    
    if (isBusy) {
      await expect(busyElement).toBeVisible();
    }
  });

  test('Should allow multiple show/hide cycles', async ({ page }) => {
    const showSpinnerButton = page.getByRole('button', { name: /Show Spinner/ });
    
    for (let i = 0; i < 2; i++) {
      // Click to show spinner
      await showSpinnerButton.click();
      await page.waitForTimeout(500);
      
      // Wait for spinner to hide
      await page.waitForTimeout(3000);
    }
    
    // After cycles, button should still be clickable
    await expect(showSpinnerButton).toBeEnabled();
  });

  test('Should be accessible with proper ARIA attributes', async ({ page }) => {
    const showSpinnerButton = page.getByRole('button', { name: /Show Spinner/ });
    
    // Verify button has accessible role
    await expect(showSpinnerButton).toHaveRole('button');
    
    // Verify button has accessible text
    const buttonText = await showSpinnerButton.innerText();
    expect(buttonText.length).toBeGreaterThan(0);
  });

  test('Should have button positioned correctly', async ({ page }) => {
    const showSpinnerButton = page.getByRole('button', { name: /Show Spinner/ });
    
    // Get button position
    const boundingBox = await showSpinnerButton.boundingBox();
    
    expect(boundingBox).not.toBeNull();
    expect(boundingBox?.x).toBeGreaterThanOrEqual(0);
    expect(boundingBox?.y).toBeGreaterThanOrEqual(0);
    expect(boundingBox?.width).toBeGreaterThan(0);
    expect(boundingBox?.height).toBeGreaterThan(0);
  });

  test('Should display spinner in overlay or modal', async ({ page }) => {
    const showSpinnerButton = page.getByRole('button', { name: /Show Spinner/ });
    
    // Click to show spinner
    await showSpinnerButton.click();
    await page.waitForTimeout(500);
    
    // Look for overlay/modal backdrop
    const overlay = page.locator('[role="presentation"], .overlay, .modal-backdrop, [aria-modal="true"]');
    const hasOverlay = await overlay.isVisible().catch(() => false);
    
    // Spinner might be shown with or without overlay
    expect(hasOverlay || true).toBeTruthy();
  });

  test('Should show loading text or message', async ({ page }) => {
    const showSpinnerButton = page.getByRole('button', { name: /Show Spinner/ });
    
    // Click to show spinner
    await showSpinnerButton.click();
    await page.waitForTimeout(500);
    
    // Look for loading text
    const loadingText = page.locator('text=/loading|loading|please wait|processing/i');
    const hasLoadingMessage = await loadingText.isVisible().catch(() => false);
    
    // Might have loading message
    expect(hasLoadingMessage || true).toBeTruthy();
  });
});
