const { test, expect } = require('./fixtures');

test('checkout: purchase two products end to end @smoke', async ({
  inventoryPage,
  cartPage,
  checkoutPage,
  header,
}) => {
  const products = ['Sauce Labs Backpack', 'Sauce Labs Bike Light'];

  await inventoryPage.goto();
  const addedPrices = [];
  for (const name of products) {
    addedPrices.push(await inventoryPage.getPrice(name));
    await inventoryPage.addToCart(name);
  }

  await header.openCart();
  await cartPage.checkout();
  await checkoutPage.fillInformation({ firstName: 'Asha', lastName: 'Rao', postalCode: '560001' });
  await expect(checkoutPage.page).toHaveURL(/checkout-step-two/);

  const expectedSubtotal = addedPrices.reduce((sum, p) => sum + p, 0);
  const { subtotal, tax, total } = await checkoutPage.getSummary();
  // toBeCloseTo(x, 2) compares to the cent and avoids floating-point noise.
  expect(subtotal).toBeCloseTo(expectedSubtotal, 2);
  expect(total).toBeCloseTo(subtotal + tax, 2);

  await checkoutPage.finishButton.click();
  await expect(checkoutPage.completeHeader).toHaveText('Thank you for your order!');
  await expect(header.cartBadge).toBeHidden();
});
