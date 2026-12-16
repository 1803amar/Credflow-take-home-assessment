const { test: setup, expect } = require('@playwright/test');

setup('login as standard_user', async ({ page }) => {
  await page.goto('/');
  await page.getByTestId('username').fill('standard_user');
  await page.getByTestId('password').fill(process.env.SAUCE_PASSWORD);
  await page.getByTestId('login-button').click();
  await expect(page).toHaveURL(/inventory/);
  await page.context().storageState({ path: '.auth/standard.json' });
});