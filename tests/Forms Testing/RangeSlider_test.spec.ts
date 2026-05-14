import { test, expect } from '@playwright/test';

test('Automate Range Slider section', async ({ page }) => {
  await page.goto('https://apptesting.pl/pages/forms.html');

  const rangeSlider = page.locator('input[type="range"]');
  await rangeSlider.scrollIntoViewIfNeeded();
  await rangeSlider.evaluate((slider: HTMLInputElement) => {
    slider.value = '75';
    slider.dispatchEvent(new Event('input', { bubbles: true }));
    slider.dispatchEvent(new Event('change', { bubbles: true }));
  });

  await expect(rangeSlider).toHaveValue('75');
});