import { test, expect } from '@playwright/test';

test.describe('Accordion Widget Tests', () => {
  test.beforeEach(async ({ page }) => {
    // Navigate to the widgets page
    await page.goto('https://apptesting.pl/pages/widgets.html');
  });

  test.afterEach(async ({ page }) => {
    // Close browser context after each test
    console.log('Accordion test completed');
  });

  test('Should expand Section 1 when clicked', async ({ page }) => {
    const section1Button = page.getByRole('button', { name: /Section 1 \+/ });
    
    // Verify button is visible
    await expect(section1Button).toBeVisible();
    
    // Click to expand
    await section1Button.click();
    
    // Verify content is visible
    const section1Content = page.locator('text=Content for section 1.');
    await expect(section1Content).toBeVisible();
  });

  test('Should have Section 2 open by default', async ({ page }) => {
    const section2Button = page.getByRole('button', { name: /Section 2 \(Open\) -/ });
    const section2Content = page.locator('text=Content for section 2.');
    
    // Verify button shows minus sign (open state)
    await expect(section2Button).toBeVisible();
    
    // Verify content is visible by default
    await expect(section2Content).toBeVisible();
  });

  test('Should expand Section 3 when clicked', async ({ page }) => {
    const section3Button = page.getByRole('button', { name: /Section 3 \+/ });
    
    // Click to expand
    await section3Button.click();
    
    // Verify content is visible
    const section3Content = page.locator('text=Content for section 3.');
    await expect(section3Content).toBeVisible();
  });

});
