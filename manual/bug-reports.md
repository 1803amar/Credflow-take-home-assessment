# Bug reports

**Environment for all bugs (unless stated):** Chromium 160.0.8195.19 (Playwright 1.66.0), Linux, viewport 1280×720. Found on 2026-12-16.
Each bug was compared against `standard_user`, where the same steps work correctly. Steps start on the login page.

---

## BUG-01: problem_user sees the same image for every product
- **Account and environment:** problem_user · see above
- **Steps to reproduce:**
  1. Log in as problem_user.
  2. Look at the product images on the Products page.
- **Expected result:** each product shows its own image (as for standard_user).
- **Actual result:** all 6 products show the same image (a dog photo); only 1 unique image source on the page.
- **Severity:** Major · **Priority:** P2
- **Evidence:** `evidence/problem_user-inventory.png`

## BUG-02: problem_user cannot enter a last name at checkout, so checkout is blocked
- **Account and environment:** problem_user · see above
- **Steps to reproduce:**
  1. Log in as problem_user.
  2. Add "Sauce Labs Backpack" to the cart, open the cart, click Checkout.
  3. Type "Asha" in First Name, then "Rao" in Last Name, "560001" in Zip.
  4. Click Continue.
- **Expected result:** First Name = Asha, Last Name = Rao; the overview step opens.
- **Actual result:** typing in Last Name overwrites First Name (it becomes "Rao"); Last Name stays empty; "Error: Last Name is required" is shown and the user can't continue.
- **Severity:** Critical · **Priority:** P1
- **Evidence:** `evidence/problem_user-checkout-info.png` · automated in `tests/known-defect.spec.js` (`test.fail()`)

## BUG-03: problem_user sorting has no effect
- **Account and environment:** problem_user · see above
- **Steps to reproduce:**
  1. Log in as problem_user.
  2. Choose "Name (Z to A)" in the sort dropdown.
- **Expected result:** list starts with "Test.allTheThings() T-Shirt (Red)" and ends with "Sauce Labs Backpack".
- **Actual result:** list stays in A to Z order (Backpack first).
- **Severity:** Major · **Priority:** P2
- **Evidence:** `evidence/problem_user-sort-za.png`

## BUG-04: Add to cart and Remove don't work for some products (problem_user, error_user)
- **Account and environment:** problem_user and error_user · see above
- **Steps to reproduce:**
  1. Log in as problem_user (or error_user).
  2. Click "Add to cart" on each of the 6 products, top to bottom.
  3. Click "Remove" on any product that shows it.
- **Expected result:** every click changes the badge by one; final badge 6, then decreases on Remove.
- **Actual result:** Bolt T-Shirt, Fleece Jacket and Red T-Shirt are never added (badge stops at 3). Remove on the Products page does nothing (badge stays 3).
- **Severity:** Critical · **Priority:** P1
- **Evidence:** `evidence/error_user-add-remove.png`; recorded badge log:
  `Backpack add 0→1; Bike Light 1→2; Bolt T-Shirt 2→2; Fleece Jacket 2→2; Onesie 2→3; Red T-Shirt 3→3; Remove Backpack 3→3; Remove Bike Light 3→3; Remove Onesie 3→3`

## BUG-05: error_user sorting shows a "Sorting is broken!" alert and doesn't sort
- **Account and environment:** error_user · see above
- **Steps to reproduce:**
  1. Log in as error_user.
  2. Choose "Name (Z to A)".
- **Expected result:** products re-ordered Z to A, no error.
- **Actual result:** a browser alert says "Sorting is broken! This error has been reported to Backtrace."; list stays A to Z.
- **Severity:** Major · **Priority:** P2
- **Evidence:** console/dialog log: `DIALOG: Sorting is broken! This error has been reported to Backtrace.`

## BUG-06: error_user cannot finish the order (Finish button does nothing)
- **Account and environment:** error_user · see above
- **Steps to reproduce:**
  1. Log in as error_user, add "Sauce Labs Backpack", open cart, click Checkout.
  2. Fill First Name "Asha", Last Name "Rao", Zip "560001", click Continue.
  3. Click Finish.
- **Expected result:** "Thank you for your order!" page.
- **Actual result:** stays on the Overview page (`/checkout-step-two.html`); order is never placed.
- **Severity:** Critical · **Priority:** P1
- **Evidence:** `evidence/error_user-after-finish.png`

## BUG-07: error_user Last Name field ignores input but checkout continues anyway
- **Account and environment:** error_user · see above
- **Steps to reproduce:** as BUG-06 steps 1–2.
- **Expected result:** Last Name keeps "Rao"; if it were empty, "Error: Last Name is required".
- **Actual result:** Last Name stays empty, yet Continue moves to the Overview page: the order would go through without a last name (validation bypassed).
- **Severity:** Major · **Priority:** P2
- **Evidence:** `evidence/error_user-checkout-info.png`

## BUG-08: visual_user sees wrong prices that change on every login
- **Account and environment:** visual_user · see above
- **Steps to reproduce:**
  1. Log in as visual_user and note the Backpack price.
  2. Log out, log in again, note the price.
- **Expected result:** Backpack $29.99 (same as standard_user), stable.
- **Actual result:** prices differ from standard_user and change between logins (Backpack $37.31 in one session, $46.08 in another). The cart shows the same wrong price.
- **Severity:** Critical · **Priority:** P1
- **Evidence:** `evidence/visual_user-inventory.png`

## BUG-09: Item total shows floating-point noise ("$59.980000000000004")
- **Account and environment:** standard_user (also seen for other accounts) · see above
- **Steps to reproduce:**
  1. Log in as standard_user.
  2. Add "Sauce Labs Fleece Jacket" and "Sauce Labs Bike Light".
  3. Checkout, fill Asha / Rao / 560001, Continue.
- **Expected result:** "Item total: $59.98".
- **Actual result:** "Item total: $59.980000000000004".
- **Severity:** Minor · **Priority:** P3
- **Evidence:** `evidence/standard_user-item-total-precision.png`
