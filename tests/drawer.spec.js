// Playwright e2e test for cart drawer on a dev shop
import { test, expect } from '@playwright/test';

test('opens drawer on add to cart', async ({ page }) => {
  await page.goto(process.env.SHOP_URL + '/products/sample-product');
  await page.click('button[name="add"]');
  await expect(page.locator('.cart-drawer__panel')).toBeVisible();
  await expect(page.locator('.cart-drawer__items')).toContainText('Sample');
});

test('ESC closes drawer', async ({ page }) => {
  await page.goto(process.env.SHOP_URL);
  await page.evaluate(() => window.dispatchEvent(new Event('cart:open')));
  await page.keyboard.press('Escape');
  await expect(page.locator('.cart-drawer')).not.toBeVisible();
});
