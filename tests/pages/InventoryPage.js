class InventoryPage {
  constructor(page) {
    this.page = page;
    this.sortDropdown = page.getByTestId('product-sort-container');
    this.itemNames = page.getByTestId('inventory-item-name');
    this.itemPrices = page.getByTestId('inventory-item-price');
  }

  async goto() {
    await this.page.goto('/inventory.html');
  }

  async sortBy(value) {
    await this.sortDropdown.selectOption(value);
  }

  async getNames() {
    return this.itemNames.allTextContents();
  }

  async getPrices() {
    const texts = await this.itemPrices.allTextContents();
    return texts.map((t) => Number(t.replace('$', '')));
  }

  item(name) {
    return this.page.getByTestId('inventory-item').filter({ hasText: name });
  }

  async addToCart(name) {
    await this.item(name).getByRole('button', { name: 'Add to cart' }).click();
  }

  async getPrice(name) {
    const text = await this.item(name).getByTestId('inventory-item-price').textContent();
    return Number(text.replace('$', ''));
  }
}

module.exports = { InventoryPage };
