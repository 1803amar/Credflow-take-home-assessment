class Header {
  constructor(page) {
    this.page = page;
    this.cartBadge = page.getByTestId('shopping-cart-badge');
    this.cartLink = page.getByTestId('shopping-cart-link');
  }

  async openCart() {
    await this.cartLink.click();
  }
}

module.exports = { Header };
