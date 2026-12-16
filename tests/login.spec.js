const { test, expect } = require('@playwright/test');
const { LoginPage } = require('./pages/LoginPage');
const cases = require('./test-data/login.json');

test.use({ storageState: { cookies: [], origins: [] } });

for (const c of cases) {
  test(`login: ${c.name} ${c.tag}`, async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();

    const password = c.useValidPassword ? process.env.SAUCE_PASSWORD : c.password;
    await loginPage.login(c.username, password);

    if (c.error) {
      await expect(loginPage.error).toHaveText(c.error);
      await expect(page).not.toHaveURL(/inventory/);
    } else {
      await expect(page).toHaveURL(/inventory/);
    }
  });
}