import { test, expect } from '@playwright/test';

test.describe('Modal Widget Tests', () => {
  test.beforeEach(async ({ page }) => {
    // Navigate to the widgets page
    await page.goto('https://apptesting.pl/pages/widgets.html');
  });

//   test.afterEach(async ({ page }) => {
//     // Cleanup after each test
//     console.log('Modal test completed');
//   });

  test('Should open modal when Open Modal button is clicked', async ({ page }) => {
    const openModalButton = page.getByRole('button', { name: 'Open Modal' });
    
    // Click the Open Modal button
    await openModalButton.click();
    
    // Wait for modal to appear and verify it's visible
    const modal =  page.getByRole('button', { name: 'Close' });
    await expect(modal).toBeVisible();

    // Close the modal after verification
    await modal.click();
  });

 
});
