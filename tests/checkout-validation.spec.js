const { test, expect } = require('./fixtures');
const cases = require('./test-data/checkout.json');

for (const c of cases) {
  test(`checkout validation: ${c.name} @regression`, async ({ page, checkoutPage }) => {
    // Step one of checkout is reachable directly; the cart content doesn't affect this validation.
    await page.goto('/checkout-step-one.html');
    await checkoutPage.fillInformation(c);

    await expect(checkoutPage.error).toHaveText(c.error);
    await expect(page).toHaveURL(/checkout-step-one/);
  });
}
