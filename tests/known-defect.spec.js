const { test, expect } = require('./fixtures');

// Logs in as problem_user, so the saved standard_user session must not be used.
test.use({ storageState: { cookies: [], origins: [] } });

// Known defect: manual/bug-reports.md -> BUG-02
// For problem_user, typing in the Last Name field writes into First Name,
// so checkout step one can never be completed.
test('known defect BUG-02: problem_user cannot enter last name at checkout @regression', async ({
  page,
  loginPage,
  inventoryPage,
  header,
  cartPage,
  checkoutPage,
}) => {
  test.fail(true, 'BUG-02: Last Name input writes into First Name for problem_user');

  await loginPage.goto();
  await loginPage.login('problem_user', process.env.SAUCE_PASSWORD);
  await inventoryPage.addToCart('Sauce Labs Backpack');
  await header.openCart();
  await cartPage.checkout();

  await checkoutPage.fillInformation({ firstName: 'Asha', lastName: 'Rao', postalCode: '560001' });

  // Correct behaviour: both names are kept and the user reaches the overview step.
  await expect(checkoutPage.firstName).toHaveValue('Asha');
  await expect(page).toHaveURL(/checkout-step-two/);
});
