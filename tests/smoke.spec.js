const { test, expect } = require('./fixtures');

test('inventory page loads @smoke', async ({ page }) => {
  await page.goto('/inventory.html');
  await expect(page.getByTestId('title')).toHaveText('Products-title');
});