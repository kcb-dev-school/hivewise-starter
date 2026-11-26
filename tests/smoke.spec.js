// @ts-check
const { test, expect } = require('@playwright/test');

test('the page opens and shows the Hivewise heading', async ({ page }) => {
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto('/index.html');
  await expect(page).toHaveTitle(/Hivewise/);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Hivewise');
  expect(errors).toEqual([]);
});

test('no sideways scroll at phone width', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 800 });
  await page.goto('/index.html');
  const wide = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
  expect(wide).toBe(false);
});
