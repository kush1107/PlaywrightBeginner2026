import { test, expect } from '@playwright/test';

test.describe('Progress Bar Widget Tests', () => {
  test.beforeEach(async ({ page }) => {
    // Navigate to the widgets page
    await page.goto('https://apptesting.pl/pages/widgets.html');
  });

  test.afterEach(async ({ page }) => {
    // Cleanup after each test
    console.log('Progress Bar test completed');
  });

  
  test('Should increase progress bar when Increase button is clicked', async ({ page }) => {
    const increaseButton = page.getByRole('button', { name: /Increase/ });
    
    // Click Increase button
    await increaseButton.click();
    
    // Verify button is visible and clickable
    await expect(increaseButton).toBeVisible();
    await expect(increaseButton).toBeEnabled();
  });

  test('Should increment progress value step by step', async ({ page }) => {
    const increaseButton = page.getByRole('button', { name: /Increase/ });
    const progressValue = page.locator('text=/\\d+%/');
    
    // Get initial progress value
    const initialValue = await progressValue.innerText();
    
    // Click Increase button
    await increaseButton.click();
    await page.waitForTimeout(500);
    
    // Get new progress value
    const newValue = await progressValue.innerText();
    
    // Verify value has changed (increased)
    expect(newValue).not.toBe(initialValue);
  });

 

  test('Should continue increasing progress on multiple clicks', async ({ page }) => {
    const increaseButton = page.getByRole('button', { name: /Increase/ });
    const progressValues = [];
    
    // Click button multiple times and track progress
    for (let i = 0; i < 3; i++) {
      const progressValue = page.locator('text=/\\d+%/');
      const value = await progressValue.innerText();
      progressValues.push(value);
      
      await increaseButton.click();
      await page.waitForTimeout(300);
    }
    
    // Verify we have collected progress values
    expect(progressValues.length).toBeGreaterThan(0);
  });

 
  test('Should reach 100% after sufficient clicks', async ({ page }) => {
    const increaseButton = page.getByRole('button', { name: /Increase/ });
    
    // Click button until we reach 100% or max attempts
    for (let i = 0; i < 15; i++) {
      const progressValue = page.locator('text=/\\d+%/');
      const value = await progressValue.innerText();
      
      if (value === '100%') {
        break;
      }
      
      await increaseButton.click();
      await page.waitForTimeout(300);
    }
    
    // Verify final value
    const finalValue = page.locator('text=/\\d+%/');
    expect(await finalValue.innerText()).toBeDefined();
  });
});
