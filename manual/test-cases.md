# Test cases

Password for every account: the one shown on the login page (stored in `.env` as `SAUCE_PASSWORD`).
Standard prices: Backpack $29.99, Bike Light $9.99, Bolt T-Shirt $15.99, Fleece Jacket $49.99, Onesie $7.99, Red T-Shirt $15.99.

| ID | Title | Preconditions | Steps | Test data | Expected result | Priority | Type | Automate? |
|---|---|---|---|---|---|---|---|---|
| TC-01 | Login succeeds with valid credentials | On login page | 1. Enter username 2. Enter password 3. Click Login | standard_user / valid password | Products page shown (`/inventory.html`) | High | Positive | Automated |
| TC-02 | Login fails with wrong password | On login page | 1. Enter valid username 2. Enter wrong password 3. Click Login | standard_user / wrong123 | "Epic sadface: Username and password do not match any user in this service"; stays on login | High | Negative | Automated |
| TC-03 | Login fails with empty username and password | On login page | 1. Leave both fields empty 2. Click Login | – | "Epic sadface: Username is required" | Medium | Negative | Automated |
| TC-04 | Login fails with empty password | On login page | 1. Enter username 2. Leave password empty 3. Click Login | standard_user / – | "Epic sadface: Password is required" | Medium | Negative | Automated |
| TC-05 | Locked-out user is blocked | On login page | 1. Enter locked user 2. Enter valid password 3. Click Login | locked_out_user / valid password | "Epic sadface: Sorry, this user has been locked out."; stays on login | High | Negative | Automated |
| TC-06 | Protected page needs login | Logged out | 1. Open `/inventory.html` directly | – | Redirected to login with "You can only access '/inventory.html' when you are logged in." | High | Negative | Manual |
| TC-07 | Sort by Name (A to Z) | Logged in, Products page | 1. Choose "Name (A to Z)" | – | Names in ascending alphabetical order | Medium | Positive | Automated |
| TC-08 | Sort by Name (Z to A) | Logged in, Products page | 1. Choose "Name (Z to A)" | – | Names in descending order | Medium | Positive | Automated |
| TC-09 | Sort by Price (low to high) | Logged in, Products page | 1. Choose "Price (low to high)" | – | Prices ascending; equal prices ($15.99 ×2) both present | Medium | Boundary | Automated |
| TC-10 | Sort by Price (high to low) | Logged in, Products page | 1. Choose "Price (high to low)" | – | Prices descending | Medium | Positive | Automated |
| TC-11 | Add three products, remove one | Logged in, empty cart | 1. Add Backpack, Bike Light, Onesie 2. Open cart 3. Remove Bike Light | – | Badge 3 then 2; cart lists exactly the remaining items | High | Positive | Automated |
| TC-12 | Cart badge hidden when cart is empty | Logged in, 1 item in cart | 1. Remove the only item | – | Badge disappears (no "0") | Low | Boundary | Manual |
| TC-13 | Cart persists across navigation and reload | Logged in, 2 items in cart | 1. Open a product detail 2. Go back 3. Reload page | – | Badge and cart still show 2 items | Medium | Positive | Manual |
| TC-14 | Complete purchase with two products | Logged in, empty cart | 1. Add Backpack and Bike Light 2. Cart → Checkout 3. Fill Asha / Rao / 560001 → Continue 4. Check totals 5. Finish | Asha, Rao, 560001 | Item total = $39.98; Total = item total + tax; "Thank you for your order!"; cart empty | High | Positive | Automated |
| TC-15 | Checkout requires first name | On checkout step one | 1. Leave first name empty 2. Fill last name, postal code 3. Continue | – / Rao / 560001 | "Error: First Name is required" | High | Negative | Automated |
| TC-16 | Checkout requires last name | On checkout step one | 1. Leave last name empty 2. Continue | Asha / – / 560001 | "Error: Last Name is required" | High | Negative | Automated |
| TC-17 | Checkout requires postal code | On checkout step one | 1. Leave postal code empty 2. Continue | Asha / Rao / – | "Error: Postal Code is required" | High | Negative | Automated |
| TC-18 | Checkout fields accept long and special input | On checkout step one | 1. Enter 100-char first name, "O'Brien-Ünal" last name, postal "AB1 2CD" 2. Continue | as listed | Accepted; overview shown; no layout break | Low | Boundary | Manual |
| TC-19 | Cancel on overview returns without losing cart | On checkout step two, 2 items | 1. Click Cancel | – | Back on Products; cart still has 2 items | Medium | Positive | Manual |
| TC-20 | Logout ends the session | Logged in | 1. Open menu 2. Click Logout 3. Press browser Back | – | Login page shown; Back does not reopen Products | High | Positive | Manual |
| TC-21 | Reset App State clears cart | Logged in, 2 items in cart | 1. Open menu 2. Click Reset App State | – | Badge gone and cart empty; product buttons show "Add to cart" | Medium | Positive | Manual |

## Automate or keep manual
- **Automated (TC-01–05, 07–11, 14–17):** stable, high-value, repeatable checks with exact expected results; running them on every change is cheaper than doing them by hand.
- **Manual (TC-06, 12, 13, 18–21):** lower risk or mostly visual/session behaviour checked rarely; they are next in line for automation once the core suite is stable (see README).
