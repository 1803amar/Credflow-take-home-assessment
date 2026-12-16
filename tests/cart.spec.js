const { test, expect } = require('./fixtures');

test('cart: add three products, remove one @regression', async ({ inventoryPage, cartPage, header }) => {
  const products = ['Sauce Labs Backpack', 'Sauce Labs Bike Light', 'Sauce Labs Onesie'];

  await inventoryPage.goto();
  for (const name of products) {
    await inventoryPage.addToCart(name);
  }
  await expect(header.cartBadge).toHaveText('3');

  await header.openCart();
  await expect(cartPage.itemNames).toHaveText(products);

  await cartPage.remove('Sauce Labs Bike Light');
  await expect(header.cartBadge).toHaveText('2');
  await expect(cartPage.itemNames).toHaveText(['Sauce Labs Backpack', 'Sauce Labs Onesie']);
});
