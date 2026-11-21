import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://www.flipkart.com/');
  await page.getByRole('button', { name: '✕' }).click();
  await page.getByRole('textbox', { name: 'Search for Products, Brands' }).click();
  await page.getByRole('textbox', { name: 'Search for Products, Brands' }).fill('Mobiles');
  await page.getByRole('link', { name: 'mobiles under 30000' }).click();
  await expect(page.locator('#container')).toContainText('mobiles under 30000');
  await expect(page.getByRole('textbox', { name: 'Search for products, brands' })).toHaveValue('mobiles under 30000');
});