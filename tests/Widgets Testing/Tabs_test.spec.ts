import { test, expect } from '@playwright/test';

test.describe('Tabs Widget Tests', () => {
  test.beforeEach(async ({ page }) => {
    // Navigate to the widgets page
    await page.goto('https://apptesting.pl/pages/widgets.html');
  });

  test.afterEach(async ({ page }) => {
    // Cleanup after each test
    console.log('Tabs test completed');
  });

  test('Should display Tab 1 by default', async ({ page }) => {
    const tab1Button = page.getByRole('button', { name: 'Tab 1' });
    const tab1Content = page.locator('h3:has-text("Tab 1")').first();
    
    // Verify Tab 1 button is visible
    await expect(tab1Button).toBeVisible();
    
    // Verify Tab 1 content is visible
    await expect(tab1Content).toBeVisible();
  });

  test('Should switch to Tab 2 when clicked', async ({ page }) => {
    const tab2Button = page.getByRole('button', { name: 'Tab 2' });
    
    // Click Tab 2
    await tab2Button.click();
    
    // Verify Tab 2 content is displayed
    const tab2Content = page.locator('h3:has-text("Tab 2")').first();
    await expect(tab2Content).toBeVisible();
  });

  test('Should switch to Tab 3 when clicked', async ({ page }) => {
    const tab3Button = page.getByRole('button', { name: 'Tab 3' });
    
    // Click Tab 3
    await tab3Button.click();
    
    // Verify Tab 3 content is displayed
    const tab3Content = page.locator('h3:has-text("Tab 3")').first();
    await expect(tab3Content).toBeVisible();
  });

  test('Should navigate between tabs sequentially', async ({ page }) => {
    const tab1Button = page.getByRole('button', { name: 'Tab 1' });
    const tab2Button = page.getByRole('button', { name: 'Tab 2' });
    const tab3Button = page.getByRole('button', { name: 'Tab 3' });
    
    // Start at Tab 1
    await expect(page.locator('h3:has-text("Tab 1")').first()).toBeVisible();
    
    // Switch to Tab 2
    await tab2Button.click();
    await expect(page.locator('h3:has-text("Tab 2")').first()).toBeVisible();
    
    // Switch to Tab 3
    await tab3Button.click();
    await expect(page.locator('h3:has-text("Tab 3")').first()).toBeVisible();
    
    // Switch back to Tab 1
    await tab1Button.click();
    await expect(page.locator('h3:has-text("Tab 1")').first()).toBeVisible();
  });

  test('Should have all three tabs visible and clickable', async ({ page }) => {
    const tab1Button = page.getByRole('button', { name: 'Tab 1' });
    const tab2Button = page.getByRole('button', { name: 'Tab 2' });
    const tab3Button = page.getByRole('button', { name: 'Tab 3' });
    
    // Verify all tabs are visible
    await expect(tab1Button).toBeVisible();
    await expect(tab2Button).toBeVisible();
    await expect(tab3Button).toBeVisible();
    
    // Verify all tabs are enabled
    await expect(tab1Button).toBeEnabled();
    await expect(tab2Button).toBeEnabled();
    await expect(tab3Button).toBeEnabled();
  });

  test('Should display correct content for each tab', async ({ page }) => {
    const tab1Button = page.getByRole('button', { name: 'Tab 1' });
    const tab2Button = page.getByRole('button', { name: 'Tab 2' });
    
    // Check Tab 1 content
    await expect(page.locator('text=Content for tab 1.')).toBeVisible();
    
    // Switch to Tab 2 and verify it has content
    await tab2Button.click();
    const tab2ContentArea = page.locator('h3:has-text("Tab 2")').first().locator('..').locator('p');
    await expect(tab2ContentArea).toContainText(/Content for tab/);
  });
});
