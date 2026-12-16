const { test, expect } = require('./fixtures');

test.describe('product sorting', () => {
  test('name A to Z @regression', async ({ inventoryPage }) => {
    await inventoryPage.goto();
    await inventoryPage.sortBy('az');
    const names = await inventoryPage.getNames();
    expect(names).toEqual([...names].sort());
  });

  test('name Z to A @regression', async ({ inventoryPage }) => {
    await inventoryPage.goto();
    await inventoryPage.sortBy('za');
    const names = await inventoryPage.getNames();
    expect(names).toEqual([...names].sort().reverse());
  });

  test('price low to high @regression', async ({ inventoryPage }) => {
    await inventoryPage.goto();
    await inventoryPage.sortBy('lohi');
    const prices = await inventoryPage.getPrices();
    expect(prices).toEqual([...prices].sort((a, b) => a - b));
  });

  test('price high to low @regression', async ({ inventoryPage }) => {
    await inventoryPage.goto();
    await inventoryPage.sortBy('hilo');
    const prices = await inventoryPage.getPrices();
    expect(prices).toEqual([...prices].sort((a, b) => b - a));
  });
});