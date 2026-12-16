const toNumber = (text) => Number(text.replace(/[^0-9.]/g, ''));

class CheckoutPage {
  constructor(page) {
    this.page = page;
    // Step one: your information
    this.firstName = page.getByTestId('firstName');
    this.lastName = page.getByTestId('lastName');
    this.postalCode = page.getByTestId('postalCode');
    this.continueButton = page.getByTestId('continue');
    this.error = page.getByTestId('error');
    // Step two: overview
    this.itemPrices = page.getByTestId('inventory-item-price');
    this.subtotalLabel = page.getByTestId('subtotal-label');
    this.taxLabel = page.getByTestId('tax-label');
    this.totalLabel = page.getByTestId('total-label');
    this.finishButton = page.getByTestId('finish');
    // Complete
    this.completeHeader = page.getByTestId('complete-header');
  }

  async fillInformation({ firstName, lastName, postalCode }) {
    await this.firstName.fill(firstName);
    await this.lastName.fill(lastName);
    await this.postalCode.fill(postalCode);
    await this.continueButton.click();
  }

  async getItemPrices() {
    return (await this.itemPrices.allTextContents()).map(toNumber);
  }

  async getSummary() {
    return {
      subtotal: toNumber(await this.subtotalLabel.textContent()),
      tax: toNumber(await this.taxLabel.textContent()),
      total: toNumber(await this.totalLabel.textContent()),
    };
  }
}

module.exports = { CheckoutPage };
